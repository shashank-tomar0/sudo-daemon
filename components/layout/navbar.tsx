"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, FolderOpen, NotebookText, Send } from "lucide-react"

import { Container } from "@/components/layout/container"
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
  const { open, setOpen } = useCommandMenu()

  return (
    <>
      {/* Full-bleed so full-width rules scrolling underneath stay hidden. */}
      <div className="bg-background/95 sticky top-0 isolate z-50 w-full pt-2 backdrop-blur-md">
        <Container>
          <div className="screen-line-top screen-line-bottom relative flex w-full items-center justify-between gap-1 px-1 py-1 sm:px-4">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className="flex h-11 items-center focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-[3px]"
            >
              <span className="font-pixel text-xl max-[355px]:text-base leading-none sm:text-2xl tracking-wide uppercase">
                {profile.wordmark}
              </span>
              <span className="sr-only">- home</span>
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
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
                      <Icon aria-hidden size={14} />
                      {name}
                    </span>
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-0.5 sm:gap-1">
              <CommandTrigger
                onClick={() => setOpen(true)}
                className="h-11 justify-center gap-1.5 border-0 bg-transparent px-2 max-md:w-10 max-md:px-0 max-md:[&_svg]:size-4"
              />
              <div className="bg-secondary flex rounded-full">
                <MusicToggle />
                <SoundToggle className="size-9 sm:size-10" />
                <ThemeToggle className="size-9 sm:size-10" />
              </div>

              <div className="md:hidden">
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-10 rounded-full"
                      aria-label="Open menu"
                    >
                      <Menu className="size-[18px]" aria-hidden />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" sideOffset={8} className="w-48">
                    <DropdownMenuItem asChild>
                      <Link href="/" className="h-11 w-full cursor-pointer">
                        Home
                      </Link>
                    </DropdownMenuItem>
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
        </Container>
      </div>

      <CommandMenu open={open} onOpenChange={setOpen} />
    </>
  )
}

export default Navbar
