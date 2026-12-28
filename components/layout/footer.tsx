import { ArrowUp, ArrowUpRight, Mail } from "lucide-react"

import { GitHubIcon } from "@/components/icons/brand"
import { FooterScene } from "@/components/layout/footer-scene"
import { HatchRule } from "@/components/layout/rules"
import { profile } from "@/lib/content/profile"
import styles from "./footer-scene.module.css"

const invitation = "What are you building?"

export function Footer() {
  return (
    <footer className="bg-background relative overflow-hidden">
      <HatchRule />
      <FooterScene
        topLink={
          <a href="#top" className={styles.topLink}>
            Back to top <ArrowUp size={14} aria-hidden />
          </a>
        }
      >
        <h2 className="text-center font-serif text-2xl leading-snug tracking-tight text-balance italic sm:text-[28px]">
          {invitation.split(" ").map((word, index) => (
            <span key={word}>
              {index > 0 && " "}
              <span className={styles.word} style={{ animationDelay: `${index * 75}ms` }}>
                {word}
              </span>
            </span>
          ))}
        </h2>
        <div className={styles.links}>
          <a href={`mailto:${profile.email}`}>
            <Mail size={15} aria-hidden />
            Email me
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon className="size-3.5" />
            GitHub
            <ArrowUpRight size={13} aria-hidden />
          </a>
        </div>
        <p className={styles.credit}>
          © {new Date().getFullYear()} {profile.name} · India
        </p>
      </FooterScene>
    </footer>
  )
}

export default Footer
