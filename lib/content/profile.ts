const handle = "shashank-tomar0"

export const profile = {
  name: "Shashank Tomar",
  handle,
  wordmark: "SHASHANK",
  title: "AI and Full-Stack Software Engineer",
  roles: ["AI Engineer", "Full-Stack Engineer", "Open Source Developer"],
  timezone: "Asia/Kolkata",
  avatar: "/avatar.jpg",
  avatarPhoto: "/portrait.jpg",
  email: "shashanktomar912@gmail.com",
  resumeUrl: "/cv.pdf",
  github: `https://github.com/${handle}`,
  linkedin: "https://www.linkedin.com/in/shashank-tomar1/",
} as const

export const bio: { text: string; strong?: string[] }[] = [
  {
    text: "I’m Shashank, a software engineer and computer science student. I build AI tools that run on your own devices.",
  },
  {
    text: "I built PRY to hide sensitive information in the browser and PhoneLM to run language and vision models offline on Android.",
    strong: ["PRY", "PhoneLM"],
  },
  {
    text: "At Technoledge India, I work on inference pipelines and APIs. I cut inference latency by 45% by improving how we serve models and search for similar vectors.",
    strong: ["Technoledge India", "45%"],
  },
]

export type SocialLink = {
  name: string
  href: string
  isExternal: boolean
  icon: "resume" | "mail" | "github" | "linkedin" | "code" | "send"
}

export const socialLinks: SocialLink[] = [
  { name: "Resume", href: profile.resumeUrl, isExternal: true, icon: "resume" },
  { name: "Contact", href: "/contact", isExternal: false, icon: "send" },
  { name: "GitHub", href: profile.github, isExternal: true, icon: "github" },
  { name: "LinkedIn", href: profile.linkedin, isExternal: true, icon: "linkedin" },
  { name: "LeetCode", href: "https://leetcode.com/u/shashank-tomar/", isExternal: true, icon: "code" },
  { name: "Email", href: `mailto:${profile.email}`, isExternal: true, icon: "mail" },
]
