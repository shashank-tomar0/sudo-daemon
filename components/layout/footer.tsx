import { ArrowUp } from "lucide-react"
import { FooterScene } from "./footer-scene"

export function Footer() {
  return (
    <FooterScene>
      <a
        href="#top"
        className="bg-background/75 flex items-center gap-2 rounded-full border border-white/30 px-4 py-2.5 font-mono text-[11px] tracking-wider shadow-sm backdrop-blur-sm transition-colors hover:bg-background"
      >
        Back to top <ArrowUp size={13} aria-hidden />
      </a>
    </FooterScene>
  )
}
