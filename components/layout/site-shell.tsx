import { PixelDissolve } from "@/components/ui/pixel-dissolve"
import { Container } from "@/components/layout/container"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

/**
 * The frame every page sits in: a full-bleed sticky nav, then the 768px
 * column marked by two full-height rails. The rails are what make the
 * column read as a physical sheet rather than a centred blob.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className="min-h-dvh">
      <a
        href="#main"
        className="focus:bg-background focus:ring-ring/50 sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:border focus:px-3 focus:py-2 focus:text-sm focus:ring-[3px]"
      >
        Skip to content
      </a>

      <Navbar />

      <div className="margin-dots" aria-hidden />
      <Container>
        <div className="relative">
          <div
            aria-hidden
            className="border-border pointer-events-none absolute top-0 bottom-0 z-20 hidden border-r md:left-0 md:block dark:opacity-60"
          />
          <div
            aria-hidden
            className="border-border pointer-events-none absolute top-0 bottom-0 z-20 hidden border-l md:right-0 md:block dark:opacity-60"
          />

          <div id="main" className="bg-background relative z-10 [&>:first-child:not(.portfolio-home)]:pt-20">
            {children}
            <Footer />
          </div>
        </div>
      </Container>

      <PixelDissolve />
      {/* Softens the bottom edge so content fades out rather than clipping. */}
      <div
        aria-hidden
        className="from-background pointer-events-none fixed inset-x-0 bottom-0 z-40 h-14 bg-linear-to-t to-transparent backdrop-blur-[5px] select-none [mask-image:linear-gradient(to_top,black_10%,transparent)] dark:[mask-image:linear-gradient(to_top,black_20%,transparent)]"
      />
    </div>
  )
}

export default SiteShell
