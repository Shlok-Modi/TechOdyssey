import { useRef, useState, type KeyboardEvent } from "react"
import { FESTIVAL_OVERVIEW, schedule } from "../config/schedule"

const total = schedule.reduce((n, d) => n + d.events.length, 0)

/** Six-day festival programme with an accessible day tab list. */
export default function Schedule() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const day = schedule[active]

  const selectDay = (i: number) => {
    setActive(i)
    if (matchMedia("(max-width: 900px)").matches) {
      tabs.current[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
    }
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    let next = active
    if (e.key in keys) next = (active + keys[e.key] + schedule.length) % schedule.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = schedule.length - 1
    else return
    e.preventDefault()
    selectDay(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="schedule" className="lx-schedule" aria-labelledby="lx-schedule-title">
      <div className="lx-schedule-head">
        <div>
          <p className="lx-label">THE PROGRAMME // TENTATIVE</p>
          <h2 id="lx-schedule-title">Six days in the multiverse</h2>
        </div>
        <div className="lx-schedule-intro">
          <p>{FESTIVAL_OVERVIEW}</p>
          <dl>
            <div><dt>Days</dt><dd>{String(schedule.length).padStart(2, "0")}</dd></div>
            <div><dt>Events</dt><dd>{total}</dd></div>
            <div><dt>Hackathons</dt><dd>02</dd></div>
          </dl>
        </div>
      </div>

      <div className="lx-schedule-body">
        <div className="lx-days" role="tablist" aria-label="Festival days" aria-orientation="vertical" onKeyDown={onKey}>
          {schedule.map((d, i) => (
            <button
              key={d.day}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`lx-day-tab-${d.day}`}
              aria-selected={i === active}
              aria-controls={`lx-day-panel-${d.day}`}
              tabIndex={i === active ? 0 : -1}
              className="lx-day"
              onClick={() => selectDay(i)}
            >
              <span>Day {String(d.day).padStart(2, "0")}</span>
              <b>{d.weekday}</b>
              <small>{d.events.length} {d.events.length === 1 ? "event" : "events"}</small>
            </button>
          ))}
        </div>

        <div
          key={day.day}
          id={`lx-day-panel-${day.day}`}
          role="tabpanel"
          aria-labelledby={`lx-day-tab-${day.day}`}
          className="lx-day-panel"
          data-lenis-prevent=""
        >
          <header>
            <p>Day {String(day.day).padStart(2, "0")} · {day.weekday}</p>
            <h3>{day.theme}</h3>
          </header>
          <ol>
            {day.events.map((event) => (
              <li key={event.name}>
                <p className="lx-ev-time">{event.time ?? "Timing TBA"}</p>
                <div>
                  <h4>
                    {event.name}
                    {event.tag && <span>{event.tag}</span>}
                  </h4>
                  <p>{event.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="lx-schedule-note">Timings are tentative and may change. Final details will be announced before the festival.</p>
    </section>
  )
}
