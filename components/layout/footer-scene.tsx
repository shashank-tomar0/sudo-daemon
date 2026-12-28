"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import styles from "./footer-scene.module.css";
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Mail } from "lucide-react"
import { profile } from "@/lib/content/profile"
import { GitHubIcon } from "@/components/icons/brand"

const footerConfig = {
  quote: "The soul becomes dyed with the color of its thoughts.",
  attribution: "Marcus Aurelius",
}


const FooterEarth = dynamic(
  () =>
    import("./footer-earth").then((mod) => mod.FooterEarth),
  { ssr: false },
);

const QUOTE_WORDS = (() => {
  const seen = new Map<string, number>();
  return footerConfig.quote.split(" ").map((word, delayStep) => {
    const count = (seen.get(word) ?? 0) + 1;
    seen.set(word, count);
    return {
      id: `${word}-${count}`,
      word,
      delayMs: delayStep * 75,
    };
  });
})();

export function FooterScene({ children }: { children: ReactNode }) {
  const stackRef = useRef<HTMLDivElement>(null);
  const earthStageRef = useRef<HTMLDivElement>(null);
  const earthParallaxRef = useRef<HTMLDivElement>(null);
  const [stackVisible, setStackVisible] = useState(false);
  const [earthVisible, setEarthVisible] = useState(false);
  const [earthMounted, setEarthMounted] = useState(false);

  useEffect(() => {
    const stackNode = stackRef.current;
    const earthNode = earthStageRef.current;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => {
        setStackVisible(true);
        setEarthVisible(true);
        setEarthMounted(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const observers: IntersectionObserver[] = [];

    if (stackNode) {
      const stackObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setStackVisible(true);
            stackObserver.disconnect();
          }
        },
        { rootMargin: "0px 0px -120px 0px", threshold: 0.5 },
      );
      stackObserver.observe(stackNode);
      observers.push(stackObserver);
    }

    if (earthNode) {
      const mountObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setEarthMounted(true);
            mountObserver.disconnect();
          }
        },
        { rootMargin: "400px 0px" },
      );
      mountObserver.observe(earthNode);
      observers.push(mountObserver);

      const revealObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setEarthVisible(true);
            revealObserver.disconnect();
          }
        },
        { rootMargin: "0px 0px -80px 0px", threshold: 0.1 },
      );
      revealObserver.observe(earthNode);
      observers.push(revealObserver);
    }

    return () => {
      for (const observer of observers) observer.disconnect();
    };
  }, []);

  const resetEarth = () => {
    const node = earthParallaxRef.current;
    if (!node) return;
    node.style.setProperty("--earth-x", "0px");
    node.style.setProperty("--earth-y", "0px");
    node.style.setProperty("--earth-r", "0deg");
  };

  return (
    <footer
      data-footer-reveal=""
      className="relative w-full overflow-hidden border-t bg-background"
    >
      <noscript>
        <style>{`[data-footer-reveal] [data-reveal] { opacity: 1 !important; transform: none !important; filter: none !important; }`}</style>
      </noscript>
      <div
        ref={stackRef}
        data-visible={stackVisible ? "true" : undefined}
        className={`${styles.stack} relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-14 sm:pt-20`}
      >
        <figure className="max-w-sm text-center">
          <blockquote className="text-balance quote-type text-2xl italic leading-snug text-foreground">
            <p>
              {QUOTE_WORDS.map((item) => (
                <Fragment key={item.id}>
                  {item.delayMs > 0 && " "}
                  <span
                    data-reveal=""
                    className={`${styles.word} inline-block`}
                    style={{ "--word-delay": `${item.delayMs}ms` } as CSSProperties}
                  >
                    {item.word}
                  </span>
                </Fragment>
              ))}
            </p>
          </blockquote>
          <figcaption
            data-reveal=""
            className={`${styles.item} mt-4 font-mono text-[10px] tracking-[0.12em] text-muted-foreground`}
            style={{ "--item-delay": "0ms" } as CSSProperties}
          >
            {footerConfig.attribution}
          </figcaption>
        </figure>

        <div
          data-reveal=""
          className={`${styles.item} mt-7 w-full max-w-[19rem]`}
          style={{ "--item-delay": "160ms" } as CSSProperties}
        >
          <a href={`mailto:${profile.email}`} className="group flex items-center justify-center gap-3 rounded-lg px-3 py-2 hover:bg-muted">
            <span className="relative">
              <Image src={profile.avatar} alt="" width={30} height={30} className="rounded-full" />
              <span className="absolute -right-0.5 bottom-0 size-2.5 rounded-full border-2 border-background bg-blue-500" />
            </span>
            <span className="text-sm leading-tight">
              <strong className="block font-medium">Have a project in mind?</strong>
              <span className="text-xs text-muted-foreground">Send me an email</span>
            </span>
            <Mail size={16} aria-hidden className="text-muted-foreground" />
          </a>
        </div>

        <div
          data-reveal=""
          className={`${styles.item} mt-5 flex flex-col items-center gap-1 sm:flex-row sm:gap-6`}
          style={{ "--item-delay": "320ms" } as CSSProperties}
        >
          <p className="text-center font-mono text-[10px] leading-relaxed tracking-[0.035em] text-muted-foreground">
            Made in India · © {new Date().getFullYear()} {profile.name}
          </p>
        </div>

        <div data-reveal="" className={`${styles.item} mt-4 flex gap-2`} style={{ "--item-delay": "480ms" } as CSSProperties}>
          <Link href="/notebook" className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-[13px] font-medium hover:bg-secondary">
            📚 Explore notebook <ArrowUpRight size={13} aria-hidden />
          </Link>
          <a href={profile.github} className="flex size-9 items-center justify-center rounded-full bg-muted" aria-label="GitHub">
            <GitHubIcon className="size-4" />
          </a>
        </div>
      </div>

      <div
        ref={earthStageRef}
        data-reveal=""
        data-visible={earthVisible ? "true" : undefined}
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const node = earthParallaxRef.current;
          if (!node) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
          const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
          node.style.setProperty("--earth-x", `${(horizontal * 16).toFixed(2)}px`);
          node.style.setProperty("--earth-y", `${(vertical * 8).toFixed(2)}px`);
          node.style.setProperty("--earth-r", `${(horizontal * 1.2).toFixed(2)}deg`);
        }}
        onPointerLeave={resetEarth}
        onPointerCancel={resetEarth}
        className={`${styles.earthStage} relative mt-2 h-48 select-none overflow-hidden sm:h-52`}
      >
        <div aria-hidden="true" className="relative left-1/2 h-full w-[calc(100%+24px)] min-w-180 -translate-x-1/2">
          <div
            ref={earthParallaxRef}
            className={`${styles.earthParallax} h-full origin-bottom`}
          >
            {earthMounted ? <FooterEarth /> : null}
          </div>
        </div>

        <div className="absolute inset-x-4 top-[58%] z-10 flex -translate-y-1/2 justify-center">
          {children}
        </div>
      </div>
    </footer>
  );
}
