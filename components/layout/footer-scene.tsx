"use client"

import { useEffect, useRef, type ReactNode } from "react"

import styles from "./footer-scene.module.css"

type FooterSceneProps = {
  children: ReactNode
  topLink: ReactNode
}

export function FooterScene({ children, topLink }: FooterSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const earthRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const satelliteRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const scene = sceneRef.current
    const earth = earthRef.current
    const canvas = canvasRef.current
    const satellite = satelliteRef.current
    if (!scene || !earth || !canvas || !satellite || !window.IntersectionObserver) return

    // Text and links work before hydration. Only the globe and its map load on approach.
    let disposed = false
    let stop: (() => void) | undefined
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      preload.disconnect()
      void import("./footer-earth")
        .then(({ mountEarth }) => {
          if (!disposed) stop = mountEarth(canvas, satellite, earth)
        })
        .catch(() => {
          // The CSS horizon stays visible if the optional animation cannot load.
        })
    }, { rootMargin: "400px 0px" })
    preload.observe(earth)

    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute("data-visible", "")
        reveal.unobserve(entry.target)
      }
    })
    reveal.observe(scene)
    reveal.observe(earth)

    return () => {
      disposed = true
      preload.disconnect()
      reveal.disconnect()
      stop?.()
    }
  }, [])

  return (
    <div ref={sceneRef} className={styles.scene}>
      <div className={styles.stack}>{children}</div>
      <div ref={earthRef} className={styles.stage}>
        <div aria-hidden="true" className={styles.sky}>
          <svg ref={satelliteRef} className={styles.satellite} viewBox="0 0 64 48" fill="none">
            <g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
              <path d="M21 26h23" />
              <path d="m3 19 17-3 3 17-17 3zm38-6 17-3 3 17-17 3z" fill="#2370be" />
              <path d="m5 21 13-2 2 12-13 2zm38-6 13-2 2 12-13 2z" fill="#a9dcf9" />
              <path d="m10 20 2 12m2-13 2 12M6 25l13-2M7 29l13-2m27-13 2 12m2-13 2 12m-9-7 13-2m-12 6 13-2" stroke="#2370be" strokeWidth="1" />
              <path d="m24 19 10-2 7 7-2 13-11 2-6-7z" fill="#e6f2ff" />
              <path d="m24 19 7 7 10-2-7-7z" fill="#f6fbff" />
              <path d="m31 26 10-2-2 13-11 2z" fill="#a9dcf9" />
              <path d="m31 26-3 13m4-22 1-6" />
              <path d="m26 8 13-2c0 5-3 8-6 8s-6-2-7-6Z" fill="#f6fbff" />
              <path d="m33 9 3-6m-1 0h2" strokeLinecap="round" />
            </g>
          </svg>
          <canvas ref={canvasRef} />
        </div>
        {topLink}
      </div>
    </div>
  )
}
