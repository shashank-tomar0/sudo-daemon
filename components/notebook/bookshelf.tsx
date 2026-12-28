"use client"

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { ArrowUpRight } from "lucide-react"

import { books } from "@/lib/content/books"
import styles from "./bookshelf.module.css"

function CoverArt({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 120 72" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={5 + i * 5}
          y={11}
          width="50"
          height="50"
          rx={index % 3 === 1 ? 25 : 2}
          transform={`rotate(${(i - 5) * (index + 1) * 2} ${30 + i * 5} 36)`}
        />
      ))}
    </svg>
  )
}

export function Bookshelf() {
  const [open, setOpen] = useState<number | null>(0)
  const shelf = useRef<HTMLDivElement>(null)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const interacted = useRef(false)
  const hovered = useRef<number | null>(null)
  const book = open === null ? null : books[open]

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (interacted.current && event.key === "Escape") setOpen(null)
    }
    function outside(event: PointerEvent) {
      if (interacted.current && event.target instanceof Node && !shelf.current?.contains(event.target)) setOpen(null)
    }
    document.addEventListener("keydown", dismiss)
    document.addEventListener("pointerdown", outside)
    return () => {
      document.removeEventListener("keydown", dismiss)
      document.removeEventListener("pointerdown", outside)
    }
  }, [])

  useEffect(() => {
    // With motion disabled there is no transitionend to bring the cover into view.
    if (open === null || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const button = buttons.current[open]
    if (button) reveal(button)
  }, [open])

  function onKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % books.length; break
      case "ArrowLeft": next = (index + books.length - 1) % books.length; break
      case "Home": next = 0; break
      case "End": next = books.length - 1; break
      default: return
    }
    event.preventDefault()
    buttons.current[next]?.focus()
  }

  function reveal(button: HTMLButtonElement) {
    const row = button.parentElement
    if (!row) return
    const left = button.offsetLeft - row.scrollLeft
    const right = left + button.offsetWidth
    if (left < 0 || right > row.clientWidth) {
      row.scrollBy({ left: left - (row.clientWidth - button.offsetWidth) / 2, behavior: "auto" })
    }
  }

  return (
    <div
      ref={shelf}
      role="group"
      aria-label="Bookshelf"
      className={styles.shelf}
      onFocus={() => { interacted.current = true }}
      onPointerDown={() => { interacted.current = true }}
      onPointerMove={() => { interacted.current = true }}
    >
      <div className={styles.row} data-lenis-prevent-horizontal>
        {books.map((item, index) => {
          const active = open === index
          return (
            <button
              key={item.href}
              ref={(node) => { buttons.current[index] = node }}
              type="button"
              className={styles.book}
              style={{
                "--paper": item.color,
                "--ink": item.ink,
                "--height": item.height,
                "--width": item.width,
              } as CSSProperties}
              aria-label={`${item.title} by ${item.author}`}
              aria-pressed={active}
              tabIndex={index === (open ?? 0) ? 0 : -1}
              onPointerMove={(event) => {
                // A cover collapsing under a stationary pointer must stay closed.
                if (event.pointerType !== "mouse" || active || event.buttons) return
                hovered.current = index
                setOpen(index)
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setOpen(index)
              }}
              onClick={(event) => {
                const preview = event.detail > 0 && hovered.current === index
                hovered.current = null
                setOpen(active && !preview ? null : index)
              }}
              onKeyDown={(event) => onKeyDown(event, index)}
              onTransitionEnd={(event) => {
                if (active && event.propertyName === "width") reveal(event.currentTarget)
              }}
            >
              <span aria-hidden className={styles.spine}>
                <span>{item.spine ?? item.title}</span>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              </span>
              <span aria-hidden className={styles.cover}>
                <span>{item.title}</span>
                <CoverArt index={index} />
                <span className={styles.author}>{item.author}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="flex min-h-12 items-center justify-center px-4 py-2 text-center text-sm">
        {book ? (
          <a
            href={book.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline"
          >
            {book.title}
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
          </a>
        ) : (
          <span className="text-muted-foreground">Bookshelf · Choose a book to see its cover</span>
        )}
      </div>
    </div>
  )
}
