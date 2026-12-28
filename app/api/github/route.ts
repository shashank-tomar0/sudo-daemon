import { NextResponse } from "next/server"

import { clientKey, isOwnSiteRequest, rateLimitHeaders } from "@/lib/api-guard"
import { profile } from "@/lib/content/profile"
import { rateLimit } from "@/lib/rate-limit/upstash"

const RATE_LIMIT = { name: "github", limit: 60, windowSeconds: 3600 }
const NO_STORE = { "Cache-Control": "private, no-store" }
const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"]

const query = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          weeks {
            contributionDays { date contributionCount contributionLevel }
          }
        }
      }
    }
  }
`

type GitHubDay = { date: string; contributionCount: number; contributionLevel: string }
type Day = { date: string; count: number; level: number }

// Both feeds cover the trailing year. Project only the fields the chart needs.
// A broken feed must never turn missing days into a fabricated zero or streak.
function calendar(input: unknown): Day[] | null {
  if (!Array.isArray(input) || !input.length || input.length > 371) return null
  const days: Day[] = []
  let previous = 0
  for (const day of input) {
    const { date, count, level } = day ?? {}
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null
    const stamp = Date.parse(date)
    if (!Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0, 10) !== date) return null
    if (previous && stamp - previous !== 86_400_000) return null
    if (!Number.isSafeInteger(count) || count < 0 || !Number.isInteger(level) || level < 0 || level > 4) return null
    days.push({ date, count, level })
    previous = stamp
  }
  return days
}

async function fromGitHub(login: string, token: string) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login } }),
    signal: AbortSignal.timeout(3500),
    cache: "no-store",
  })
  if (!response.ok) return null
  const result = await response.json()
  const weeks = result.data?.user?.contributionsCollection?.contributionCalendar?.weeks
  if (result.errors?.length || !Array.isArray(weeks)) return null
  return calendar(weeks.flatMap((week) =>
    week.contributionDays.map((day: GitHubDay) => ({
      date: day.date,
      count: day.contributionCount,
      level: levels.indexOf(day.contributionLevel),
    }))
  ))
}

async function fromPublicFeed(login: string) {
  // Send only the public handle to the fallback service.
  const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(login)}?y=last`
  const response = await fetch(url, {
    signal: AbortSignal.timeout(4500),
    next: { revalidate: 600 },
  })
  if (!response.ok) return null
  return calendar((await response.json()).contributions)
}

export async function GET(request: Request) {
  if (!isOwnSiteRequest(request)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403, headers: NO_STORE })
  }

  const limit = await rateLimit(RATE_LIMIT, clientKey(request))
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many requests. Try again later." },
      { status: 429, headers: rateLimitHeaders(limit) }
    )
  }

  const token = process.env.GITHUB_TOKEN
  const login = process.env.GITHUB_USERNAME || profile.handle
  let days = token ? await fromGitHub(login, token).catch(() => null) : null
  days ??= await fromPublicFeed(login).catch(() => null)
  if (!days) {
    return NextResponse.json({ error: "Activity unavailable." }, { status: 503, headers: NO_STORE })
  }

  const totalContributions = days.reduce((sum, day) => sum + day.count, 0)
  return NextResponse.json(
    { days, totalContributions },
    { headers: { "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=600" } }
  )
}
