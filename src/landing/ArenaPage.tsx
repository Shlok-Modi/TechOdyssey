import { useEffect } from "react"
import { Link, Navigate, useParams } from "react-router"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import "./arena-page.css"
import { arenas } from "../config/arenas"
import { EVENT_START } from "../config/event"
import { schedule } from "../config/schedule"

/** "Day 4 · 9:30 AM – 2:30 PM" → { day: 4, time: "9:30 AM – 2:30 PM" } */
function parseWhen(when: string) {
  const m = /^Day (\d+)\s*·\s*(.+)$/.exec(when)
  return m ? { day: Number(m[1]), time: m[2] } : { day: 0, time: when }
}

function dateOfDay(day: number) {
  if (!day) return ""
  const d = new Date(EVENT_START.getTime() + (day - 1) * 86_400_000)
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })
}

export default function ArenaPage() {
  const { id } = useParams()
  const i = arenas.findIndex((a) => a.id === id)

  useEffect(() => {
    document.documentElement.classList.add("ap-root")
    window.scrollTo(0, 0)
    return () => document.documentElement.classList.remove("ap-root")
  }, [id])

  useEffect(() => {
    if (i < 0) return
    const prev = document.title
    document.title = `${arenas[i].name} · Tech Odyssey 3.0`
    return () => void (document.title = prev)
  }, [i])

  if (i < 0) return <Navigate to="/" replace />

  const arena = arenas[i]
  const prev = arenas[(i + arenas.length - 1) % arenas.length]
  const next = arenas[(i + 1) % arenas.length]
  const { day, time } = parseWhen(arena.when)
  const dayInfo = schedule.find((d) => d.day === day)
  const facts: [string, string][] = [
    ["Date", day ? `${dateOfDay(day)}${dayInfo ? ` · ${dayInfo.weekday}` : ""}` : "To be announced"],
    ["Day", day ? `Day ${day}${dayInfo ? ` — ${dayInfo.theme}` : ""}` : "To be announced"],
    ["Time", time],
    ["Team", arena.team],
    ["Venue", "NIT Delhi"],
    ["Category", arena.category],
  ]

  return (
    <div className="ap" style={{ "--rim": arena.rim } as React.CSSProperties}>
      <header className="ap-bar">
        <Link to="/" className="ap-brand" aria-label="Back to Tech Odyssey 3.0">
          <img src="/logo.png" alt="" width={40} height={40} />
          <span>UPVISION</span>
        </Link>
        <Link to="/" className="ap-back">
          <ArrowLeft size={15} aria-hidden="true" /> All arenas
        </Link>
      </header>

      <section className="ap-hero">
        <div className="ap-hero-fade" aria-hidden="true" />
        <div className="ap-hero-copy">
          <p className="ap-kicker">
            ARENA {String(i + 1).padStart(2, "0")} / {String(arenas.length).padStart(2, "0")} · {arena.category}
          </p>
          <p className="ap-alias">{arena.alias}</p>
          <h1>{arena.name}</h1>
        </div>
      </section>

      <main className="ap-main">
        <div className="ap-grid">
          <article>
            <h2 className="ap-h">About this arena</h2>
            <p className="ap-lead">{arena.description}</p>

            {arena.details && arena.details.length > 0 ? (
              <>
                <h2 className="ap-h">Rules &amp; details</h2>
                <ul className="ap-list">
                  {arena.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h2 className="ap-h">Rules &amp; details</h2>
                <p className="ap-note">
                  Detailed rules, eligibility, judging criteria and prizes will be announced before the festival.
                  Timings are tentative and may change.
                </p>
              </>
            )}
          </article>

          <aside className="ap-card" aria-label="Event facts">
            <dl>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {arena.form ? (
              <a href={arena.form} target="_blank" rel="noreferrer" className="ap-cta">
                Register now <ArrowUpRight size={17} aria-hidden="true" />
                <span className="sr-only">(opens Google Form)</span>
              </a>
            ) : (
              <span className="ap-cta is-soon">Registration coming soon</span>
            )}
          </aside>
        </div>

        <nav className="ap-pager" aria-label="More arenas">
          <Link to={`/arenas/${prev.id}`}>
            <small>
              <ArrowLeft size={13} aria-hidden="true" /> Previous
            </small>
            <span>{prev.name}</span>
          </Link>
          <Link to={`/arenas/${next.id}`} className="is-next">
            <small>
              Next <ArrowRight size={13} aria-hidden="true" />
            </small>
            <span>{next.name}</span>
          </Link>
        </nav>
      </main>
    </div>
  )
}
