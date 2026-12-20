export type Experience = {
  id: string
  company: string
  role: string
  location: string
  /** Rendered as "start - end"; omit `end` for an ongoing role. */
  period: { start: string; end?: string }
  logo?: string
  website?: string
  isCurrent?: boolean
}

export const experiences: Experience[] = [
  {
    id: "technoledge",
    company: "Technoledge India",
    logo: "/technoledge.png",
    website: "https://technoledgeindia.com/",
    role: "AI Engineer Intern",
    location: "Remote, India",
    period: { start: "Apr 2026" },
    isCurrent: true,
  },
]
