import { SideNote } from "@/components/layout/side-note"
import Link from "next/link"
import { MoveRight } from "lucide-react"

import { SectionHeading } from "@/components/layout/section-heading"
import { HatchRule, RuledRow } from "@/components/layout/rules"
import { Bookshelf } from "@/components/notebook/bookshelf"
import { NoteList } from "@/components/notebook/note-list"
import { Button } from "@/components/ui/button"
import { sectionIds } from "@/lib/content/site"
import { notes } from "@/lib/content/notebook"

export function NotebookSection() {
  return (
    <section className="relative" aria-labelledby={sectionIds.notebook}>
      <SideNote>Notes from<br />the workbench</SideNote>
      <SectionHeading id={sectionIds.notebook}>Notebook</SectionHeading>
      <NoteList items={notes.slice(0, 2)} compact />
      <HatchRule />
      <Bookshelf />
      <RuledRow>
        <Button size="sm" asChild>
          <Link href="/notebook">
            Open notebook
            <MoveRight aria-hidden />
          </Link>
        </Button>
      </RuledRow>
    </section>
  )
}
