import Link from "next/link"
import { Code2, FileText, Mail, Send } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand"
import { SectionHeading } from "@/components/layout/section-heading"
import { socialLinks, type SocialLink } from "@/lib/content/profile"
import { sectionIds } from "@/lib/content/site"

const icons: Record<
  SocialLink["icon"],
  React.ComponentType<{ className?: string }>
> = {
  resume: FileText,
  send: Send,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  code: Code2,
  mail: Mail,
}

export function Connect() {
  return (
    <section aria-labelledby={sectionIds.connect}>
      <SectionHeading id={sectionIds.connect}>Connect</SectionHeading>

      <ul className="grid grid-cols-2 min-[370px]:grid-cols-3 gap-2 px-6 py-5 md:grid-cols-6">
        {socialLinks.map((item) => {
          const Icon = icons[item.icon]

          return (
            <li key={item.name} className="flex min-w-0">
              {item.isExternal ? (
                <a
                  href={item.href}
                  data-ui-feedback="tap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tool-face flex w-full items-center justify-center gap-1.5 rounded-lg px-1 text-xs font-medium"
                >
                  <Icon className="size-3.5 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </a>
              ) : (
                <Link
                  href={item.href}
                  data-ui-feedback="tap"
                  className="tool-face flex w-full items-center justify-center gap-1.5 rounded-lg px-1 text-xs font-medium"
                >
                  <Icon className="size-3.5 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Connect
