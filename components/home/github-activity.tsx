"use client"

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react"
import { ArrowUpRight, LoaderIcon } from "lucide-react"

import { SectionHeading } from "@/components/layout/section-heading"
import { profile } from "@/lib/content/profile"
import { sectionIds } from "@/lib/content/site"

import styles from "./github-activity.module.css"

type Day = { date: string; count: number; level: number }
type CalendarData = { days: Day[]; totalContributions: number }
type Tooltip = { label: string; left: number; top: number }

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
})
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" })

function Calendar({ days, totalContributions }: CalendarData) {
  const viewport = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(days.length - 1)
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)

  useLayoutEffect(() => {
    const el = viewport.current!
    const resize = new ResizeObserver(() => {
      el.scrollLeft = el.scrollWidth
      setTooltip(null)
    })
    resize.observe(el)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add(styles.visible)
        observer.disconnect()
      }
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      resize.disconnect()
    }
  }, [])

  const { cells, bestStreak, activeDays, weeks } = useMemo(() => {
    const offset = new Date(days[0].date).getUTCDay()
    const weeks = Math.ceil((days.length + offset) / 7)
    let activeDays = 0, streak = 0, bestStreak = 0

    const cells = days.map(({ date, count, level }, index) => {
      if (count) activeDays++
      streak = count ? streak + 1 : 0
      bestStreak = Math.max(streak, bestStreak)
      const day = new Date(date)
      const row = day.getUTCDay()
      const week = Math.floor((index + offset) / 7)
      const showMonth = !row && day.getUTCDate() <= 7 && week <= weeks - 3
      return {
        label: `${count} contribution${count === 1 ? "" : "s"} on ${dateFormat.format(day)}`,
        date, row, week, level,
        month: showMonth ? monthFormat.format(day) : undefined,
      }
    })
    return { cells, bestStreak, activeDays, weeks }
  }, [days])

  function inspect(cell: HTMLElement, focus = false) {
    if (cell.dataset.index === undefined) return
    const index = Number(cell.dataset.index)
    if (focus) setActive(index)
    const box = cell.getBoundingClientRect()
    const host = viewport.current!.getBoundingClientRect()
    if (box.right < host.left || box.left > host.right) {
      setTooltip(null)
      return
    }
    setTooltip({
      label: cells[index].label,
      left: box.left + box.width / 2 - host.left,
      top: box.top - host.top,
    })
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const jumps: Record<string, number> = {
      ArrowLeft: active - 7, ArrowRight: active + 7,
      ArrowUp: active - 1, ArrowDown: active + 1,
      Home: 0, End: days.length - 1,
    }
    if (event.key === "Escape") setTooltip(null)
    if (!Object.hasOwn(jumps, event.key)) return
    event.preventDefault()
    const next = Math.max(0, Math.min(days.length - 1, jumps[event.key]))
    const button = event.currentTarget.querySelector<HTMLButtonElement>(`[data-index="${next}"]`)
    button?.focus()
  }

  const buttons = useMemo(() => cells.map(({ date, row, week, level, label, month }, index) => (
    <button
      type="button"
      key={date}
      data-index={index}
      data-month={month}
      aria-label={label}
      tabIndex={index === active ? 0 : -1}
      className={styles.day}
      style={{ gridRow: row + 1, gridColumn: week + 1 }}
    >
      <span style={{ backgroundColor: `var(--contrib-${level})`, animationDelay: `${week * 8}ms` }} />
    </button>
  )), [active, cells])

  return (
    <div className={styles.calendar}>
      <div className={styles.map}>
        <div
          ref={viewport}
          className={`${styles.viewport} no-scrollbar`}
          role="group"
          aria-label="Daily contributions. Use arrow keys to explore, Home for the first date, End for the latest."
          onKeyDown={navigate}
          onFocus={(event) => inspect(event.target, true)}
          onBlur={() => setTooltip(null)}
          onPointerOver={(event) => inspect(event.target as HTMLElement)}
          onPointerLeave={(event) => { if (event.pointerType !== "touch") setTooltip(null) }}
          onClick={(event) => inspect(event.target as HTMLElement)}
          onScroll={() => {
            const el = viewport.current!
            if (el.contains(document.activeElement)) inspect(document.activeElement as HTMLElement)
            else setTooltip(null)
          }}
        >
          <div className={styles.grid} style={{ gridTemplateColumns: `repeat(${weeks}, minmax(var(--step), 1fr))` }}>
            {buttons}
          </div>
        </div>
        {tooltip && (
          <div role="tooltip" className={styles.tooltip} style={{
            left: `clamp(7rem, ${tooltip.left}px, 100% - 7rem)`,
            top: tooltip.top,
          }}>
            {tooltip.label}
          </div>
        )}
      </div>
      <div className={styles.summary}>
        <p><strong>{totalContributions.toLocaleString("en-US")}</strong> contributions in the last year</p>
        <div className={styles.legend} aria-hidden="true">
          Less
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} style={{ backgroundColor: `var(--contrib-${level})` }} />
          ))}
          More
        </div>
      </div>
      <p className={styles.stats}>{activeDays} active days · Longest streak {bestStreak} {bestStreak === 1 ? "day" : "days"}</p>
    </div>
  )
}

export function GitHubActivity() {
  const [calendar, setCalendar] = useState<CalendarData | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch("/api/github", { signal: controller.signal })
        if (!response.ok) throw new Error()
        const data = await response.json()
        if (!data.days?.length) throw new Error()
        setCalendar(data)
      } catch {
        if (!controller.signal.aborted) setFailed(true)
      }
    }
    void load()
    return () => controller.abort()
  }, [])

  return (
    <section aria-labelledby={sectionIds.activity}>
      <SectionHeading id={sectionIds.activity} action={
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.handle}>
          @{profile.handle} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      }>
        Activity
      </SectionHeading>
      {calendar ? <Calendar {...calendar} /> : failed ? (
        <p className="px-4 py-5 text-sm text-muted-foreground">
          The calendar is unavailable. <a className="underline" href={profile.github}>View activity on GitHub</a>
        </p>
      ) : (
        <div className="flex h-48 items-center justify-center">
          <LoaderIcon className="motion-safe:animate-spin" aria-label="Loading contributions" />
        </div>
      )}
    </section>
  )
}

export default GitHubActivity
