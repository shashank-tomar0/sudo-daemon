"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { Menu, FolderOpen, NotebookText, Send } from "lucide-react"

import { ContributionCount } from "@/components/home/github-activity"
import { MusicToggle } from "@/components/common/music-toggle"
import { SoundToggle } from "@/components/common/sound-toggle"
import { ThemeToggle } from "@/components/common/theme-toggle"
import {
  CommandMenu,
  CommandTrigger,
  useCommandMenu,
} from "@/components/common/command-menu"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { navLinks } from "@/lib/content/site"
import { profile } from "@/lib/content/profile"
import styles from "./navbar.module.css"

const icons = { Projects: FolderOpen, Notebook: NotebookText, Contact: Send }

export function Navbar() {
  const pathname = usePathname()
  const header = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = header.current
    if (!node) return
    const update = () => {
      const solid = String(window.scrollY > 50 || pathname !== "/")
      if (node.dataset.solid !== solid) node.dataset.solid = solid
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => {
      window.removeEventListener("scroll", update)
    }
  }, [pathname])
  const { open, setOpen } = useCommandMenu()

  return (
    <>
      <div
        ref={header}
        data-solid={pathname !== "/"}
        className="floating-nav pointer-events-none sticky top-3 z-50 mx-auto -mb-11 flex h-11 w-full max-w-[768px] items-center justify-between gap-1 px-4 sm:top-4 sm:px-6"
      >
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="mr-auto flex h-11 items-center md:mr-0 focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-[3px]"
        >
          <svg width="44" height="44" viewBox="0 0 44 44" className="rounded-xl bg-background shadow-sm" aria-hidden>
            <defs>
              <pattern id="monogram" width="3" height="3" patternUnits="userSpaceOnUse">
                <rect width="2.6" height="2.6" fill="currentColor" />
              </pattern>
            </defs>
            <path fill="url(#monogram)" className="text-blue-700! dark:text-sky-400!" d="M12 10h21v6H17v4h15v3h3v8h-3v3H10v-6h18v-4H13v-3h-3v-8h2z" />
          </svg>
          <span className="sr-only">{profile.name} home</span>
        </Link>

        <nav aria-label="Main" className="mr-auto ml-3 hidden items-center gap-1.5 md:flex">
          {navLinks.map(({ name, href }) => {
            const Icon = icons[name]
            const current = pathname === href || pathname.startsWith(href + "/")
            return (
              <Link
                key={href}
                href={href}
                aria-current={current ? "page" : undefined}
                className={styles.tab}
              >
                <span className={styles.face}>
                  {name}
                </span>
                <span className={styles.tile}><Icon aria-hidden size={17} /></span>
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <CommandTrigger
            onClick={() => setOpen(true)}
            className="tool-face w-8 justify-center rounded-lg p-0 [&_svg]:size-4 [&_span]:hidden [&_kbd]:hidden"
          />
          <ContributionCount />
          <div className="tool-face flex items-center rounded-lg">
            <MusicToggle />
            <SoundToggle className="hidden size-9 md:flex" />
            <ThemeToggle className="size-9" />
          </div>

          <div className="mobile-menu fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-6 md:hidden">
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-foreground text-background h-8 rounded-full px-3 text-xs shadow-md hover:bg-foreground hover:text-background"
                  aria-label="Open menu"
                >
                  <span>Menu</span> <Menu className="size-3.5" aria-hidden />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" sideOffset={8} className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/" className="h-11 w-full cursor-pointer">
                    Home
                  </Link>
                </DropdownMenuItem>
                <div className="flex items-center justify-between px-2 text-sm">Click sounds <SoundToggle className="size-10" /></div>
                {navLinks.map((link) => (
                  <DropdownMenuItem key={link.name} asChild>
                    <Link href={link.href} className="h-11 w-full cursor-pointer">
                      {link.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <CommandMenu open={open} onOpenChange={setOpen} />
    </>
  )
}

export default Navbar
