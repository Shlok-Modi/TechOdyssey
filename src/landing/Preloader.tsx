import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { mediaAssets, throneSrc } from "../config/mediaAssets"
import { preloadAll } from "./assets"

const BOOT = [
  "ODYSSEY OS // v26.0 COLD BOOT",
  "ARC CORE CALIBRATION",
  "LATVERIAN CIPHER HANDSHAKE",
  "MULTIVERSE FEEDS BUFFERING",
  "HUD OVERLAY SYNCHRONIZED",
]

type Props = {
  motion: boolean
  reduced: boolean
  /** Clips are in memory — safe to attach them to the scrubbed videos. */
  onAssets: () => void
  /** Exit animation finished — unlock the scroll journey. */
  onDone: () => void
}

export default function Preloader({ motion, reduced, onAssets, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const shown = useRef({ value: 0 })
  const [label, setLabel] = useState("INITIALIZING")
  const [lines, setLines] = useState(1)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    let alive = true
    const draw = () => {
      const v = shown.current.value
      if (counter.current) counter.current.textContent = String(Math.round(v * 100)).padStart(3, "0")
      if (ring.current) ring.current.style.strokeDashoffset = String(301.6 * (1 - v))
    }
    const started = performance.now()
    preloadAll(
      (progress, item) => {
        if (!alive) return
        setLabel(item)
        setLines(Math.min(BOOT.length, 1 + Math.floor(progress * BOOT.length)))
        gsap.to(shown.current, { value: progress, duration: reduced ? 0 : 0.6, ease: "power2.out", onUpdate: draw })
      },
      { motion },
    ).then(async () => {
      if (!alive) return
      onAssets()
      // let the scene compile shaders under the curtain, and let the count land on 100
      const minimum = reduced ? 200 : 1600
      const wait = Math.max(minimum - (performance.now() - started), 0) + (reduced ? 0 : 700)
      await new Promise((r) => setTimeout(r, wait))
      if (!alive) return
      gsap.to(shown.current, { value: 1, duration: 0.3, onUpdate: draw })
      setLines(BOOT.length)
      setLabel("ALL SYSTEMS NOMINAL")
      setComplete(true)
      const el = root.current
      if (!el) return onDone()
      if (reduced) {
        gsap.to(el, { opacity: 0, duration: 0.3, delay: 0.2, onComplete: onDone })
        return
      }
      gsap
        .timeline({ delay: 0.45, onComplete: onDone })
        .to(el.querySelectorAll(".lx-boot-core, .lx-boot-bg"), { scale: 0.85, opacity: 0, duration: 0.5, ease: "power3.in" })
        .to(el.querySelectorAll(".lx-shutter"), { yPercent: (i) => (i ? 100 : -100), duration: 0.9, ease: "expo.inOut" }, "-=0.15")
        .to(el, { autoAlpha: 0, duration: 0.2 }, "-=0.2")
    })
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={root} className="lx-preloader" role="status" aria-live="polite" aria-label="Loading Tech Odyssey 3.0">
      <div className="lx-shutter lx-shutter-top" />
      <div className="lx-shutter lx-shutter-bottom" />
      <video
        className="lx-boot-bg"
        src={throneSrc()}
        poster={mediaAssets.throne.poster}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="lx-boot-core">
        <div className="lx-boot-dial">
          <svg viewBox="0 0 110 110" aria-hidden="true">
            <circle cx="55" cy="55" r="52" className="lx-dial-track" />
            <circle cx="55" cy="55" r="48" ref={ring} className="lx-dial-progress" />
            <circle cx="55" cy="55" r="40" className="lx-dial-ticks" />
          </svg>
          <div className="lx-boot-readout">
            <span ref={counter}>000</span>
            <small>%</small>
          </div>
        </div>
        <div className="lx-boot-log">
          <p className="lx-boot-brand">UPVISION // TECH ODYSSEY 3.0</p>
          <ul>
            {BOOT.slice(0, lines).map((line, i) => (
              <li key={line}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {line}
                <em>{i < lines - 1 || complete ? "OK" : "··"}</em>
              </li>
            ))}
          </ul>
          <p className="lx-boot-item">{label}</p>
        </div>
      </div>
    </div>
  )
}
