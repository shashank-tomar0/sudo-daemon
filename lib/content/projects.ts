import type { StaticImageData } from "next/image"
import pry from "@/public/projects/pry.png"
import phonelm from "@/public/projects/phonelm.png"
import { profile } from "./profile"

export type Project = {
  slug: string
  title: string
  subheading?: string
  description: string
  image?: StaticImageData
  /** Optional clip played on hover, with `image` as the poster frame. */
  video?: string
  links: { website?: string; github?: string }
  technologies: string[]
  status: "live" | "building"
}

/**
 * Order matters: the home page shows the first two, and the projects
 * page lists all of them.
 */
export const projects: Project[] = [
  {
    slug: "pry",
    title: "PRY",
    image: pry,
    subheading: "Private browsing tools",
    description: "Hides sensitive text and faces inside Chrome without sending data to a server. Installed by over 500 users.",
    links: {
      website: "https://chromewebstore.google.com/detail/aocmnoompdjlgbfjlimikkpoebooolog",
      github: `${profile.github}/pry`,
    },
    technologies: ["TypeScript", "WebGPU", "WebAssembly", "MediaPipe", "BERT"],
    status: "live",
  },
  {
    slug: "phonelm",
    title: "PhoneLM",
    image: phonelm,
    subheading: "Offline AI for Android",
    description: "Runs text and vision models with up to 3 billion parameters directly on Android, even in airplane mode.",
    links: { github: `${profile.github}/phone-llm` },
    technologies: ["Kotlin", "C++", "llama.cpp", "Vulkan", "GGUF"],
    status: "building",
  },
  {
    slug: "onemem",
    title: "oneMEM",
    subheading: "Local memory for AI agents",
    description: "Gives AI agents a shared, searchable memory on your computer using SQLite and local embeddings.",
    links: { website: "https://pypi.org/project/onemem/", github: `${profile.github}/onemem` },
    technologies: ["Python", "SQLite", "MCP", "Hugging Face"],
    status: "live",
  },
  {
    slug: "signal-sentinel",
    title: "signal-sentinel",
    subheading: "Website monitoring",
    description: "A command-line tool that watches websites and reports what changed between visits.",
    links: { website: "https://www.npmjs.com/package/signal-sentinel", github: `${profile.github}/signal-sentinel` },
    technologies: ["Node.js", "npm", "WebCMD"],
    status: "live",
  },
  {
    slug: "talentscout-ai",
    title: "TalentScout-AI",
    subheading: "Résumé screening",
    description: "Evaluates more than 25 résumés in under ten seconds using a 12-factor rubric.",
    links: { github: `${profile.github}/TalentScout-AI` },
    technologies: ["Python", "FastAPI", "Next.js"],
    status: "live",
  },
  {
    slug: "vless",
    title: "VLESS",
    subheading: "On-device redaction",
    description: "Replaces sensitive values with realistic stand-ins and checks redacted images with OCR before sharing.",
    links: { website: "https://vless.shashanktomar.dev", github: `${profile.github}/super-agent` },
    technologies: ["TypeScript", "Tesseract.js", "WebAssembly", "OCR"],
    status: "live",
  },
]
