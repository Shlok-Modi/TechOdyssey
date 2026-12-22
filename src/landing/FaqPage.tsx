import { useEffect } from "react"
import { Link } from "react-router"
import { ArrowLeft } from "lucide-react"
import "./arena-page.css"
import "./faq-page.css"
import { arenas } from "../config/arenas"
import { EVENT_DATE_LABEL } from "../config/event"

type Q = { q: string; a: string }
type Group = { title: string; items: Q[] }

const TBA = "will be announced before the festival"

const groups: Group[] = [
  {
    title: "The festival",
    items: [
      { q: "What is Tech Odyssey 3.0?", a: "Tech Odyssey 3.0 is the annual tech fest of NIT Delhi, organised by UpVision. It brings together students, industry professionals and academicians for six days of technical and non-technical events, built to enhance learning, showcase talent and foster creativity." },
      { q: "When and where is it happening?", a: `The festival begins on ${EVENT_DATE_LABEL} and runs for six days at NIT Delhi. The day-wise programme is on the home page under Schedule.` },
      { q: "Are the timings final?", a: "Not yet. The programme is tentative and individual timings may change. Final details will be announced before the festival." },
    ],
  },
  {
    title: "Events & teams",
    items: [
      { q: "How many events are there?", a: `There are ${arenas.length} competitions (the arenas), spread across the six days — from competitive programming, hackathons and cybersecurity to debate, trading and fun events.` },
      { q: "Can I take part in more than one event?", a: "Yes, as long as the timings do not clash. Check the day and time on each event page before you register. Because timings are tentative, keep an eye on updates." },
      { q: "Do I need a team?", a: "It depends on the event. Some are solo (for example Tech Got Latent and Stock Trading), while others need a team — the Inter-Branch Hackathon takes teams of 4 with at least one woman, and the Treasure Hunt takes teams of 3–4 and is limited to the first 25 teams. Every event page lists its format; where it says TBA, the format will be announced." },
      { q: "What are the rules, eligibility and prizes?", a: `Detailed rules, eligibility, judging criteria and prizes ${TBA}. They will appear on each event page.` },
    ],
  },
  {
    title: "Registration",
    items: [
      { q: "How do I register?", a: "Registration is coming soon. Once it opens, each event page will show a Register button. Until then it reads \"Registration coming soon\"." },
      { q: "Is there a registration fee?", a: `Fee details, if any, ${TBA}.` },
      { q: "Can I change or cancel my registration?", a: "Cancellation and changes will be handled through the registration system once it opens. You will be told how at that point." },
    ],
  },
  {
    title: "Visiting",
    items: [
      { q: "I am from another college. Can I participate?", a: `Eligibility for outside participants ${TBA}. Please check the event page for the latest.` },
      { q: "Is accommodation available?", a: `Accommodation and travel information ${TBA}.` },
      { q: "How do I get updates or contact the team?", a: "Follow UpVision on the social links at the bottom of the home page, or reach out directly via our Contact page at /contact (upvision@nitdelhi.ac.in)." },
    ],
  },
]

export default function FaqPage() {
  useEffect(() => {
    document.documentElement.classList.add("ap-root")
    window.scrollTo(0, 0)
    const prev = document.title
    document.title = "FAQ · Tech Odyssey 3.0"
    return () => {
      document.documentElement.classList.remove("ap-root")
      document.title = prev
    }
  }, [])

  return (
    <div className="ap faq" style={{ "--rim": "#00ff66" } as React.CSSProperties}>
      <header className="ap-bar">
        <Link to="/" className="ap-brand" aria-label="Back to Tech Odyssey 3.0">
          <img src="/logo.png" alt="" width={40} height={40} />
          <span>UPVISION</span>
        </Link>
        <Link to="/" className="ap-back">
          <ArrowLeft size={15} aria-hidden="true" /> Home
        </Link>
      </header>

      <section className="ap-hero faq-hero">
        <div className="ap-hero-fade" aria-hidden="true" />
        <div className="ap-hero-copy">
          <p className="ap-kicker">TECH ODYSSEY 3.0 · HELP</p>
          <h1>Frequently asked questions</h1>
        </div>
      </section>

      <main className="ap-main faq-main">
        {groups.map((g) => (
          <section key={g.title} className="faq-group">
            <h2 className="ap-h">{g.title}</h2>
            {g.items.map((it) => (
              <details key={it.q} className="faq-item">
                <summary>{it.q}</summary>
                <p>{it.a}</p>
              </details>
            ))}
          </section>
        ))}
        <p className="ap-note faq-foot">
          Can&rsquo;t find your answer? Details are still being finalised; this page will be updated as they are. You can also{" "}
          <Link to="/contact" style={{ color: "var(--rim)", textUnderlineOffset: "4px" }}>contact the team</Link>.
        </p>
      </main>
    </div>
  )
}
