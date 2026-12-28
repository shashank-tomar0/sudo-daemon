"use client"

import { useRef, useState } from "react"
import { Music2, Pause, RefreshCw } from "lucide-react"

export function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const label = failed ? "Retry background music" : playing ? "Pause background music" : "Play background music"
  const Icon = failed ? RefreshCw : playing ? Pause : Music2

  async function toggle() {
    const track = audio.current
    if (!track) return
    if (!track.paused) {
      track.pause()
      return
    }
    if (track.error) track.load()
    track.volume = 0.35
    try {
      await track.play()
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true)
    }
  }

  return (
    <>
      <audio
        ref={audio}
        preload="none"
        loop
        src="/sounds/orbit.mp3"
        onPlaying={() => {
          setPlaying(true)
          setFailed(false)
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setFailed(true)
        }}
      />
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={toggle}
        className="focus-visible:ring-ring/50 flex size-9 items-center justify-center gap-0.5 rounded-full outline-none hover:bg-black/5 focus-visible:ring-[3px] sm:size-10 dark:hover:bg-white/10"
      >
        <Icon size={15} aria-hidden />
        {playing && (
          <span className="flex h-3 items-center gap-0.5" aria-hidden>
            {[0, 1, 2].map((bar) => (
              <span
                key={bar}
                className="h-2.5 w-0.5 rounded-full bg-current motion-safe:animate-[equalize_700ms_ease-in-out_infinite_alternate]"
                style={{ animationDelay: `-${bar * 230}ms` }}
              />
            ))}
          </span>
        )}
      </button>
      <span className="sr-only" role="status">{failed ? "Music unavailable. Tap to retry." : ""}</span>
    </>
  )
}
