"use client"

import { useState } from "react"
import { Search } from "lucide-react"

import { PageHeader } from "@/components/layout/page-header"
import { NoteList, type NotePreview } from "@/components/notebook/note-list"

export function NoteIndex({ items }: { items: NotePreview[] }) {
  const [query, setQuery] = useState("")
  const words = query.toLowerCase().trim().split(/\s+/)
  const matches = items.filter(({ project, title, topics, summary }) => {
    const text = [project, title, ...topics, summary].join(" ").toLowerCase()
    return words.every((word) => text.includes(word))
  })

  return (
    <>
      <PageHeader
        eyebrow="Notebook"
        title="Notes from building my projects"
        action={
          <label className="border-input focus-within:ring-ring/50 flex h-9 w-44 min-w-0 items-center gap-2 rounded-lg border px-2.5 focus-within:ring-[3px] sm:w-64">
            <Search className="text-muted-foreground size-4 shrink-0" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search notes…"
              aria-label="Search notes"
              className="placeholder:text-muted-foreground h-full min-w-0 flex-1 bg-transparent outline-none sm:text-sm"
            />
          </label>
        }
      />
      <p role="status" className={matches.length ? "sr-only" : "text-muted-foreground p-6 text-center text-sm"}>
        {matches.length
          ? `${matches.length} ${matches.length === 1 ? "note" : "notes"} found`
          : "No matching notes. Try a project name or topic."}
      </p>
      <NoteList items={matches} />
    </>
  )
}
