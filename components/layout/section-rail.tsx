"use client"

import { useEffect, useState } from "react"
import { sectionIds } from "@/lib/content/site"

const sections = [
  ["top", "Home"],
  [sectionIds.about, "About"],
  [sectionIds.connect, "Connect"],
  [sectionIds.experience, "Experience"],
  [sectionIds.activity, "GitHub activity"],
  [sectionIds.projects, "Projects"],
  [sectionIds.notebook, "Notebook"],
  [sectionIds.stack, "Skills"],
  [sectionIds.achievements, "Achievements"],
  [sectionIds.contact, "Contact"],
] as const

export function SectionRail() {
  const [active, setActive] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)")
    const anchors = sections.map(([id]) => document.getElementById(id))
    let frame = 0

    function update() {
      frame = 0
      let current = 0
      anchors.forEach((anchor, index) => {
        if (anchor && anchor.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = index
        }
      })
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? sections.length - 1 : current)
    }

    function schedule() {
      if (desktop.matches && !frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    schedule()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav
      aria-label="On this page"
      className="fixed top-1/2 left-0 z-30 hidden -translate-y-1/2 flex-col lg:flex [@media(max-height:420px)]:!hidden"
      onMouseLeave={() => setPreview(null)}
      onBlur={() => setPreview(null)}
    >
      {sections.map(([id, label], index) => {
        const distance = Math.abs((preview ?? active) - index)
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === index ? "location" : undefined}
            onMouseEnter={() => setPreview(index)}
            onFocus={() => setPreview(index)}
            className="group relative flex h-6 w-14 items-center text-foreground/30 hover:text-foreground focus-visible:text-foreground aria-current:text-foreground"
          >
            <span
              aria-hidden
              className="h-0.5 rounded-r-full bg-current transition-[width,color] duration-300 ease-out"
              style={{ width: [56, 44, 36][distance] ?? 28 }}
            />
            <span className="bg-foreground text-background pointer-events-none absolute left-full ml-2 rounded-md px-2 py-1 text-xs whitespace-nowrap opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {label}
            </span>
          </a>
        )
      })}
    </nav>
  )
}
