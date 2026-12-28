import { profile } from "./profile"

export const siteUrl = "https://www.shashanktomar.dev"

export const socialPreviewTitle = `${profile.name} | ${profile.title}`
export const socialPreviewDescription =
  "Shashank Tomar builds on-device AI tools, browser extensions and backend services. Explore PRY, PhoneLM and his open source projects."
export const socialPreviewImage = {
  url: `${siteUrl}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: socialPreviewTitle,
}

export const navLinks = [
  { name: "Projects", href: "/projects" },
  { name: "Notebook", href: "/notebook" },
  { name: "Contact", href: "/contact" },
] as const

/** In-page anchors, kept in one place so the nav and the sections agree. */
export const sectionIds = {
  about: "about",
  connect: "connect",
  experience: "experience",
  projects: "projects",
  notebook: "notebook",
  stack: "stack",
  activity: "activity",
  achievements: "achievements",
  contact: "contact",
} as const

export const skillsVenn = {
  image: profile.avatarPhoto,
  skills: {
    top: "Backend Systems",
    left: "On-device AI",
    right: "Open Source",
    bottom: "Full-Stack\nDevelopment",
  },
}

export const footer = {
  text: "Portfolio of",
  developer: profile.name,
  href: profile.github,
  note: "India.",
}
