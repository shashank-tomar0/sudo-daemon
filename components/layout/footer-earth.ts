// Adapted from Aditya Ojha's MIT-licensed footer-earth renderer and land map.
import polygons from "./footer-earth-land.json"

const MAP_W = 720
const MAP_H = 360
const TAU = 2 * Math.PI
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const PIXEL_SIZE = 2
const PALETTE = [
  [19, 54, 103],
  [35, 112, 190],
  [169, 220, 249],
  [246, 251, 255],
]

// Rasterise once on approach, keeping cloud and land detail in geographic
// coordinates so drawing a frame only needs to change the longitude offset.
function makeMap() {
  const surface = document.createElement("canvas")
  surface.width = MAP_W
  surface.height = MAP_H
  const ctx = surface.getContext("2d", { willReadFrequently: true })
  if (!ctx) return

  for (const polygon of polygons) {
    ctx.beginPath()
    for (const ring of polygon) {
      ring.forEach(([lon, lat], i) => {
        const x = (lon + 180) * MAP_W / 360
        const y = (90 - lat) * MAP_H / 180
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.closePath()
    }
    ctx.fill("evenodd")
  }

  const map = ctx.getImageData(0, 0, MAP_W, MAP_H).data
  for (let y = 0; y < MAP_H; y++) {
    const lat = (0.5 - y / MAP_H) * Math.PI
    for (let x = 0; x < MAP_W; x++) {
      const lon = (x / MAP_W - 0.5) * TAU
      const clouds = Math.sin(lon * 14 + Math.sin(lat * 17) * 1.7)
        + Math.sin(lat * 36 + lon * 5) * 0.65
        + Math.sin(lon * 31 - lat * 23) * 0.3
        + Math.sin(lon * 71 + lat * 53) * 0.16
      const i = (y * MAP_W + x) * 4
      const terrain = map[i + 3] ? 0.12 + Math.sin(lon * 24) * Math.sin(lat * 29) * 0.05 : 0
      map[i] = 255 * (terrain + Math.min(0.12, Math.max(0, clouds - 0.8) * 0.12))
      map[i + 1] = clouds > 1.5 ? 1 : 0
    }
  }
  return map
}

function project(width: number, height: number, map: Uint8ClampedArray) {
  const image = new ImageData(width, height)
  const radius = width * 0.68
  const centerY = height + Math.sqrt(radius ** 2 - (width / 2) ** 2)
  const points: {
    offset: number
    mapRow: number
    mapX: number
    light: number
    threshold: number
    edge: number
  }[] = []

  for (let row = 0; row < height; row++) {
    const y = (centerY - row) / radius
    for (let col = 0; col < width; col++) {
      const x = (col - width / 2) / radius
      if (x * x + y * y >= 1) continue
      const z = Math.sqrt(1 - x * x - y * y)
      const lat = Math.asin(y * 0.66 - z * 0.75)
      const lon = Math.atan2(x, y * 0.75 + z * 0.66)
      points.push({
        offset: (row * width + col) * 4,
        mapRow: Math.floor((0.5 - lat / Math.PI) * MAP_H) * MAP_W,
        mapX: (lon / TAU + 0.5) * MAP_W,
        light: Math.max(0, 0.22 + x * 0.4 + y * 0.06 + z * 0.4),
        threshold: (DITHER[(row % 4) * 4 + col % 4] + 0.5) / 16,
        edge: Math.min(1, z * 3.5),
      })
    }
  }

  return (elapsed: number) => {
    const shift = (0.1 + elapsed * 0.000018) * MAP_W / TAU
    for (const point of points) {
      const { offset, mapRow, mapX, light, threshold, edge } = point
      const i = (mapRow + Math.floor(mapX + shift) % MAP_W) * 4
      const brightness = light * 0.8 + map[i] / 255
      if (threshold > edge * Math.min(1, 0.48 + brightness * 0.75)) {
        image.data[offset + 3] = 0
        continue
      }
      const shade = Math.floor(brightness * 3 + threshold)
      const level = map[i + 1] && light > 0.58
        ? 3
        : map[i + 3] ? Math.min(2, shade + 1) : Math.min(1, shade)
      const color = PALETTE[level]
      image.data[offset] = color[0]
      image.data[offset + 1] = color[1]
      image.data[offset + 2] = color[2]
      image.data[offset + 3] = 255
    }
    return image
  }
}

function orbitPath(width: number, height: number, visibleWidth: number): Keyframe[] {
  const radius = width * 0.68
  const centerY = height + Math.sqrt(radius ** 2 - (width / 2) ** 2)
  return Array.from({ length: 97 }, (_, i) => {
    const angle = i / 96 * TAU - 0.8
    const depth = Math.cos(angle)
    const x = Math.sin(angle) * visibleWidth * 0.34
    const y = height * (0.27 + Math.sin(angle) * 0.09 - depth * 0.15)
    const horizon = centerY - Math.sqrt(radius ** 2 - x * x)
    return {
      transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${-18 + Math.sin(angle) * 14}deg) scale(${0.88 + depth * 0.12})`,
      opacity: depth >= 0 ? 1 : Math.max(0, Math.min(1, (horizon - y - 6) / 18)),
    }
  })
}

export function mountEarth(canvas: HTMLCanvasElement, satellite: SVGSVGElement, stage: HTMLElement) {
  const context = canvas.getContext("2d")
  if (!context || !window.ResizeObserver) return
  const map = makeMap()
  if (!map) return

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  let visible = false
  let timer: number | undefined
  let orbit: Animation | undefined
  let elapsed = 0
  let paint: ReturnType<typeof project> | undefined

  const update = () => {
    window.clearInterval(timer)
    if (!visible || document.hidden || reduced.matches) {
      orbit?.pause()
      return
    }
    orbit?.play()
    // The satellite runs on the compositor. The stippled map only needs 12 fps.
    timer = window.setInterval(() => {
      elapsed += 1000 / 12
      if (paint) context.putImageData(paint(elapsed), 0, 0)
    }, 1000 / 12)
  }

  const resize = new ResizeObserver(() => {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return
    const w = Math.round(width / PIXEL_SIZE)
    const h = Math.round(height / PIXEL_SIZE)
    if (!paint || w !== canvas.width || h !== canvas.height) {
      canvas.width = w
      canvas.height = h
      paint = project(w, h, map)
      context.putImageData(paint(elapsed), 0, 0)
      stage.setAttribute("data-rendered", "")
    }
    const time = orbit?.currentTime ?? 0
    orbit?.cancel()
    orbit = satellite.animate?.(orbitPath(width, height, stage.clientWidth), {
      duration: 32000,
      iterations: Infinity,
    })
    if (orbit) orbit.currentTime = time
    update()
  })

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  })

  const reset = () => {
    stage.style.removeProperty("--shift-x")
    stage.style.removeProperty("--shift-y")
    stage.style.removeProperty("--tilt")
  }
  const move = (event: PointerEvent) => {
    if (reduced.matches || event.pointerType !== "mouse") return
    const rect = stage.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    stage.style.setProperty("--shift-x", `${x * 16}px`)
    stage.style.setProperty("--shift-y", `${y * 8}px`)
    stage.style.setProperty("--tilt", `${x * 1.2}deg`)
  }
  resize.observe(stage)
  intersection.observe(stage)
  stage.addEventListener("pointermove", move, { passive: true })
  stage.addEventListener("pointerleave", reset)
  stage.addEventListener("pointercancel", reset)
  reduced.addEventListener("change", update)
  document.addEventListener("visibilitychange", update)

  return () => {
    orbit?.cancel()
    window.clearInterval(timer)
    resize.disconnect()
    intersection.disconnect()
    stage.removeEventListener("pointermove", move)
    stage.removeEventListener("pointerleave", reset)
    stage.removeEventListener("pointercancel", reset)
    reduced.removeEventListener("change", update)
    document.removeEventListener("visibilitychange", update)
  }
}
