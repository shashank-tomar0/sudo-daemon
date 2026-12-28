"use client"

import { useEffect, useState } from "react"
import { GitHubIcon } from "@/components/icons/brand"
import { profile } from "@/lib/content/profile"

export function ContributionCount() {
  const [count, setCount] = useState<number>()

  useEffect(() => {
    const controller = new AbortController()
    fetch("/api/github", { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (Number.isSafeInteger(data?.totalContributions)) setCount(data.totalContributions)
      })
      .catch(() => {
        // The profile link remains usable when the calendar is unavailable.
      })
    return () => controller.abort()
  }, [])

  const label = count === undefined ? "GitHub profile" : `${count.toLocaleString("en-US")} GitHub contributions in the past year`
  return (
    <a
      href={profile.github}
      aria-label={label}
      title={label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-11 items-center"
    >
      <span className="tool-face flex min-w-16 items-center justify-center gap-1.5 rounded-full px-2 font-mono text-[11px] tabular-nums">
        <GitHubIcon className="size-4" aria-hidden />
        {count === undefined ? "Git" : count.toLocaleString("en-US")}
      </span>
    </a>
  )
}
