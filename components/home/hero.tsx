import { Mail, FileText } from "lucide-react"

import { AvatarSwitch } from "@/components/home/avatar-switch"
import { RoleCycle } from "@/components/home/role-cycle"
import { contactButtonClass } from "@/lib/button-styles"
import { profile } from "@/lib/content/profile"

/**
 * The first viewport: portrait, name, what I do, and the two ways to
 * get in touch.
 */
export function Hero() {
  return (
    <header className="flex w-full items-start">
      <div className="py-2 pr-3 pl-6 sm:pr-4 sm:pl-6">
        <AvatarSwitch />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-0 pt-2 pr-2">
        <h1 className="name-type text-2xl font-normal text-foreground md:text-[27px] dark:text-neutral-50">
          {profile.name} <span aria-hidden className="inline-block text-base">✌️</span>
        </h1>

        <p className="flex min-h-6 items-center text-sm font-medium text-muted-foreground md:text-base dark:text-neutral-400">
          <RoleCycle roles={profile.roles} />
        </p>

        <div className="mt-2 mb-4 flex flex-wrap items-center gap-1 min-[370px]:gap-2 max-[369px]:[&>a]:px-1">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ui-feedback="tap"
            className={contactButtonClass}
          >
            <FileText
              className="size-3.5 shrink-0 text-yellow-400 dark:text-yellow-600"
              aria-hidden
            />
            Résumé
          </a>
          <a
            href={`mailto:${profile.email}`}
            data-ui-feedback="tap"
            className={contactButtonClass}
          >
            <Mail className="size-3.5 shrink-0" aria-hidden />
            Send an email
          </a>
        </div>
      </div>
    </header>
  )
}

export default Hero
