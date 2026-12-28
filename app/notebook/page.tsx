import type { Metadata } from "next"

import { HatchRule } from "@/components/layout/rules"
import { Bookshelf } from "@/components/notebook/bookshelf"
import { NoteIndex } from "@/components/notebook/note-index"
import { notes } from "@/lib/content/notebook"
import { siteUrl, socialPreviewImage } from "@/lib/content/site"

const description = "Shashank Tomar’s notes on browser privacy, offline AI, local memory and document processing."

export const metadata: Metadata = {
  title: "Notebook",
  description,
  alternates: { canonical: `${siteUrl}/notebook` },
  openGraph: {
    title: "Notebook | Shashank Tomar",
    description,
    url: `${siteUrl}/notebook`,
    images: [socialPreviewImage],
  },
  twitter: { card: "summary_large_image", title: "Notebook", description, images: [socialPreviewImage] },
}

export default function NotebookPage() {
  const previews = notes.map(({ slug, title, project, topics, summary }) => ({
    slug, title, project, topics, summary,
  }))

  return (
    <main>
      <NoteIndex items={previews} />
      <HatchRule />
      <Bookshelf />
    </main>
  )
}
