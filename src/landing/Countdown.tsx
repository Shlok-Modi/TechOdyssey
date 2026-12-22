import { useEffect, useRef, useState } from "react"
import { EVENT_DATE_LABEL, EVENT_START } from "../config/event"
import { mediaAssets, throneSrc } from "../config/mediaAssets"

function remaining() {
  const ms = Math.max(0, EVENT_START.getTime() - Date.now())
  const s = Math.floor(ms / 1000)
  return { ms, days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

const pad = (n: number) => String(n).padStart(2, "0")

/** Reverse countdown to festival kickoff over the Doom throne clip. */
export default function Countdown({ reduced }: { reduced: boolean }) {
  const [t, setT] = useState(remaining)
  const video = useRef<HTMLVideoElement>(null)
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const id = setInterval(() => setT(remaining()), 1000)
    return () => clearInterval(id)
  }, [])

  // Only decode the clip while the section is on screen.
  useEffect(() => {
    if (reduced || !section.current) return
    const observer = new IntersectionObserver(([entry]) => {
      const v = video.current
      if (!v) return
      if (entry.isIntersecting) v.play().catch(() => undefined)
      else v.pause()
    })
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [reduced])

  const units: [string, string][] = [
    [String(t.days).padStart(t.days > 99 ? 3 : 2, "0"), "Days"],
    [pad(t.hours), "Hours"],
    [pad(t.minutes), "Minutes"],
    [pad(t.seconds), "Seconds"],
  ]

  return (
    <section ref={section} id="countdown" className="lx-countdown" aria-labelledby="lx-countdown-title">
      <div className="lx-countdown-media" aria-hidden="true">
        {reduced ? (
          <img className="lx-countdown-poster" src={mediaAssets.throne.poster} alt="" />
        ) : (
          <video ref={video} src={throneSrc()} poster={mediaAssets.throne.poster} muted loop playsInline preload="metadata" aria-hidden="true" />
        )}
      </div>
      <div className="lx-countdown-head">
        <div>
          <p className="lx-label">T-MINUS // THE DOOMSDAY CLOCK</p>
          <h2 id="lx-countdown-title">Latveria opens its gates in</h2>
        </div>
        <p className="lx-countdown-date">
          Festival begins
          <b>{EVENT_DATE_LABEL}</b>
          NIT Delhi
        </p>
      </div>
      {t.ms > 0 ? (
        <dl className="lx-timer" aria-live="off">
          {units.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="lx-countdown-live">The Odyssey has begun</p>
      )}
      <p className="sr-only">
        {t.ms > 0 ? `${t.days} days, ${t.hours} hours and ${t.minutes} minutes until Tech Odyssey 3.0 begins on ${EVENT_DATE_LABEL}.` : "Tech Odyssey 3.0 is live."}
      </p>
    </section>
  )
}
