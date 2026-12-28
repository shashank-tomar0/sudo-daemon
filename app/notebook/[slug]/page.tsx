import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, MoveRight } from "lucide-react"

import { Eyebrow } from "@/components/layout/section-heading"
import { HatchRule, RuledRow } from "@/components/layout/rules"
import { Button } from "@/components/ui/button"
import { notes } from "@/lib/content/notebook"
import { profile } from "@/lib/content/profile"
import { siteUrl, socialPreviewImage } from "@/lib/content/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }))
}

function getNote(slug: string) {
  return notes.find((note) => note.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, summary } = getNote((await params).slug)
  const url = `${siteUrl}/notebook/${slug}`
  return {
    title,
    description: summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      authors: [profile.name],
      title,
      description: summary,
      url,
      images: [socialPreviewImage],
    },
    twitter: { card: "summary_large_image", title, description: summary, images: [socialPreviewImage] },
  }
}

export default async function NotePage({ params }: Props) {
  const note = getNote((await params).slug)
  const next = notes[(notes.indexOf(note) + 1) % notes.length]

  return (
    <main>
      <HatchRule />
      <Eyebrow>Notebook / {note.project}</Eyebrow>
      <article>
        <header className="screen-line-bottom space-y-3 px-4 py-5 sm:px-8 sm:py-7">
          <div className="text-muted-foreground font-mono text-xs">{note.topics.join(" / ")}</div>
          <h1 className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
            {note.title}
          </h1>
          <p className="text-muted-foreground text-pretty sm:text-lg">{note.summary}</p>
        </header>
        <div className="space-y-6 px-4 py-6 sm:px-8 sm:py-8">
          {note.sections.map(({ title, paragraphs }) => (
            <section key={title} className="space-y-3">
              <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-7 text-pretty">{paragraph}</p>
              ))}
            </section>
          ))}
          <Button asChild variant="outline" size="sm">
            <a href={note.source} target="_blank" rel="noopener noreferrer">
              {note.project} on GitHub
              <ArrowUpRight aria-hidden />
            </a>
          </Button>
        </div>
      </article>
      <RuledRow className="flex-wrap justify-between">
        <Button asChild variant="ghost" size="sm">
          <Link href="/notebook"><ArrowLeft aria-hidden />All notes</Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href={`/notebook/${next.slug}`}>Next · {next.project}<MoveRight aria-hidden /></Link>
        </Button>
      </RuledRow>
    </main>
  )
}
