import Link from "next/link"
import { MoveRight } from "lucide-react"

import type { Note } from "@/lib/content/notebook"

export type NotePreview = Pick<Note, "title" | "slug" | "project" | "summary" | "topics">

export function NoteList({ items, compact = false }: { items: NotePreview[]; compact?: boolean }) {
  const Heading = compact ? "h3" : "h2"

  return (
    <ul className="divide-border divide-y">
      {items.map((note) => (
        <li key={note.slug}>
          <Link
            href={`/notebook/${note.slug}`}
            className="group hover:bg-muted focus-visible:ring-ring flex items-center gap-3 px-4 py-3 transition-colors focus-visible:ring-2 focus-visible:ring-inset"
          >
            <div className="min-w-0 flex-1">
              <div className="text-muted-foreground mb-1 flex flex-wrap items-center gap-x-2 font-mono text-xs">
                <span className="text-foreground">{note.project}</span>
                <span aria-hidden>·</span>
                <span>{(compact ? note.topics.slice(0, 1) : note.topics).join(" / ")}</span>
              </div>
              <Heading className="text-base leading-snug font-semibold tracking-tight text-pretty">
                {note.title}
              </Heading>
              {!compact && (
                <p className="text-muted-foreground mt-1 max-w-prose text-sm text-pretty">
                  {note.summary}
                </p>
              )}
            </div>
            <MoveRight
              aria-hidden
              className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}
