import { useEffect, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronDown,
  Clock3,
  Code2,
  Crosshair,
  Download,
  Layers3,
  MapPin,
  Radio,
  ScanLine,
  Shield,
  Sparkles,
  Terminal,
  Users,
  X,
  Cloud,
} from "lucide-react"
import { missions, timeline, workshops } from "./data"
import { PortalEnvironment } from "./Layout"
import {
  AccentStyle,
  ButtonLink,
  Kicker,
  PageIntro,
  SectionHeading,
  Transmission,
} from "./ui"

function MissionDialog({
  mission,
  close,
}: {
  mission: typeof missions[number]
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      className="mission-dialog"
      style={AccentStyle(mission.color)}
      onCancel={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <button
        onClick={close}
        className="dialog-close"
        aria-label="Close mission briefing"
      >
        <X size={22} />
      </button>
      <div
        className="dialog-art"
        style={{
          backgroundImage: `url(/media/multiverse/${mission.image}.jpg)`,
        }}
      >
        <span>{mission.code} / CLASSIFIED MISSION</span>
      </div>
      <div className="dialog-body">
        <Kicker>{mission.alias}</Kicker>
        <h2>{mission.name}</h2>
        <p>{mission.description}</p>
        <div className="briefing-data">
          <span>
            <Users size={15} />
            {mission.team}
          </span>
          <span>
            <Clock3 size={15} />
            {mission.duration}
          </span>
        </div>
        <h3>MISSION OBJECTIVE</h3>
        <p>{mission.objective}</p>
        <div className="dialog-disclaimer">
          2026 dates and final rules will be confirmed by the organizing team.
        </div>
        <ButtonLink to={`/register?mission=${mission.id}`}>
          Access this mission
        </ButtonLink>
      </div>
    </dialog>
  )
}

export function MissionGrid({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<typeof missions[number] | null>(null)
  return (
    <>
      <div className="mission-grid">
        {missions.slice(0, limit).map((mission, i) => (
          <button
            className="mission-card"
            key={mission.id}
            style={AccentStyle(mission.color)}
            onClick={() => setSelected(mission)}
            data-reveal
          >
            <div className="mission-image">
              <img
                loading="lazy"
                src={`/media/multiverse/${mission.image}.jpg`}
                alt=""
              />
              <div className="mission-scan" />
              <span className="mission-id">
                {mission.code}
                <span>
                  <Crosshair size={13} /> LEVEL {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="mission-category">{mission.category}</span>
            </div>
            <div className="mission-copy">
              <span className="mono-label">{mission.alias}</span>
              <h3>
                {mission.name}
                <ArrowUpRight size={20} />
              </h3>
              <p>{mission.description.split(". ")[0]}.</p>
              <div className="mission-meta">
                <span>
                  <Users size={12} />
                  {mission.id === "hackathon"
                    ? "SQUAD OF 4"
                    : mission.id === "pitch"
                      ? "SQUAD OF 2"
                      : mission.id === "quiz" || mission.id === "design"
                        ? "SOLO / BRANCH"
                        : "SQUAD OF 3–4"}
                </span>
                <span>
                  VIEW BRIEFING <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      {selected && (
        <MissionDialog mission={selected} close={() => setSelected(null)} />
      )}
    </>
  )
}

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-topline">
          <span>
            <span className="status-pip" /> DIMENSIONAL GATEWAY: ACTIVE
          </span>
          <span>
            EDITION 026 <span className="hud-divider">/</span> NIT DELHI, INDIA
          </span>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-nebula" />
          <PortalEnvironment />
          <img
            className="hero-character"
            src="/media/multiverse/architect.jpg"
            alt=""
            fetchPriority="high"
          />
          <div className="hero-fog fog-one" />
          <div className="hero-fog fog-two" />
          <div className="hero-particles">
            {Array.from({ length: 18 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: `${(i * 37 + 11) % 100}%`,
                  top: `${(i * 29 + 7) % 100}%`,
                  animationDelay: `${i * -0.8}s`,
                }}
              />
            ))}
          </div>
          <span className="visual-coordinate">
            RIFT–026
            <br />
            <small>REALITY IS ONLY THE BEGINNING</small>
          </span>
          <div className="portal-annotation">
            <Crosshair size={19} />
            <span>
              UNIDENTIFIED POTENTIAL
              <br />
              <b>LIMITLESS.</b>
            </span>
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-edition">
            <span />
            THE TECHNICAL FESTIVAL. REIMAGINED.
            <span className="edition-pill">2026</span>
          </div>
          <h1>
            TECH
            <br />
            <span>
              ODYSSEY
              <span className="hero-star" aria-hidden="true">
                <svg width="1em" height="1em" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 0v32M0 16h32M5 5l22 22M5 27 27 5"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                </svg>
              </span>
            </span>
          </h1>
          <div className="hero-manifesto">
            <span className="manifesto-line" />
            <p>
              ONE UNIVERSE.
              <br />
              <strong>INFINITE POSSIBILITIES.</strong>
            </p>
          </div>
          <p className="hero-description">
            Where extraordinary minds converge.
            <br />
            Step beyond the known. Build what comes next.
          </p>
          <div className="hero-buttons">
            <ButtonLink to="/events">Enter the multiverse</ButtonLink>
            <Link className="hero-secondary" to="/about">
              Discover the story <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="hero-presenter">
            <span className="presenter-symbol">
              <ScanLine size={19} />
            </span>
            <span>
              AN INITIATIVE BY <b>UPVISION</b>
              <small>THE TECHNICAL CLUB OF NIT DELHI</small>
            </span>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#convergence" className="scroll-cue">
            <span className="scroll-mouse">
              <i />
            </span>
            <span>
              SCROLL TO DISCOVER<small>A NEW DIMENSION AWAITS</small>
            </span>
            <ArrowDown size={13} />
          </a>
          <div className="hero-chapter">
            <span>
              01 <i>/ 09</i>
            </span>
            <div>
              <b>THE CONVERGENCE</b>
              <small>YOUR ORIGIN STORY STARTS HERE</small>
            </div>
            <span className="chapter-rule" />
          </div>
          <span className="hero-corner">
            EXPLORE. CREATE. TRANSCEND. <Crosshair size={16} />
          </span>
        </div>
      </section>

      <div className="signal-strip">
        <span className="signal-label">
          <Radio size={14} /> INCOMING TRANSMISSION
        </span>
        <span>
          NOT JUST A FESTIVAL. <b>A COLLISION OF POSSIBILITIES.</b>
        </span>
        <span className="signal-right">
          THE MULTIVERSE IS CALLING <ArrowUpRight size={14} />
        </span>
      </div>
      <section id="convergence" className="container-wide convergence-section">
        <div className="convergence-story" data-reveal>
          <Kicker number="01">THE ORIGIN STORY</Kicker>
          <h2>
            SOME IDEAS
            <br />
            DON’T BELONG
            <br />
            TO <em>ONE UNIVERSE.</em>
          </h2>
          <p>
            They break boundaries. Challenge reality. Open doors that weren’t
            there before. Tech Odyssey is where those ideas find their people.
          </p>
          <Link to="/about" className="inline-link">
            Welcome to your next dimension <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="convergence-visual" data-reveal>
          <img
            loading="lazy"
            src="/media/multiverse/citadel.jpg"
            alt="An emerald-lit citadel, a visual metaphor for a new dimension of discovery"
          />
          <div className="visual-frame" />
          <span className="image-label">THE CONVERGENCE / NIT DELHI 2026</span>
          <span className="image-cross">+</span>
        </div>
        <div className="stat-line" data-reveal>
          {[
            ["06", "BRANCHES. ONE LEGACY."],
            ["05", "MISSIONS TO MAKE YOUR MARK."],
            ["04", "LABS TO LEVEL UP."],
            ["∞", "POSSIBILITIES TO EXPLORE."],
          ].map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="missions-section container-wide">
        <SectionHeading
          label="CHOOSE YOUR REALITY"
          title="EXTRAORDINARY"
          accent="IS A MISSION."
          to="/events"
          linkLabel="Explore all missions"
        />
        <MissionGrid limit={3} />
      </section>
      <section className="training-preview container-wide">
        <div data-reveal>
          <Kicker>UPGRADE YOUR CAPABILITIES</Kicker>
          <h2>
            GREAT MINDS
            <br />
            ARE <em>ENGINEERED.</em>
          </h2>
          <p>
            Hands-on training labs for the builders of tomorrow.
            <br />
            No superpowers required. Just curiosity.
          </p>
          <ButtonLink to="/workshops" secondary>
            Enter the training grounds
          </ButtonLink>
        </div>
        <div className="training-preview-list" data-reveal>
          {workshops.slice(0, 3).map((workshop) => (
            <Link
              key={workshop.id}
              to={`/workshops#${workshop.id}`}
              style={AccentStyle(workshop.color)}
            >
              <span>{workshop.number}</span>
              <div>
                <small>{workshop.tag}</small>
                <h3>{workshop.subtitle}</h3>
              </div>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </section>
      <section className="speakers-teaser container-wide" data-reveal>
        <div className="speaker-radar">
          <BrainCircuit size={55} />
          <span />
          <span />
        </div>
        <div>
          <Kicker>THE MINDS BEHIND THE POSSIBLE</Kicker>
          <h2>
            BIG IDEAS.
            <br />
            <em>BIGGER PERSPECTIVES.</em>
          </h2>
          <p>
            Discover the tracks, conversations, and mentors shaping your next
            breakthrough.
          </p>
        </div>
        <ButtonLink to="/speakers" secondary>
          Meet the minds
        </ButtonLink>
      </section>
      <section className="container-wide home-timeline">
        <SectionHeading
          label="EVERY MOMENT. A NEW POSSIBILITY."
          title="THE MISSION"
          accent="TIMELINE."
          to="/schedule"
          linkLabel="View the full timeline"
        />
        <div className="mini-timeline">
          {[
            [
              "01",
              "THE AWAKENING",
              "Opening transmission · Training labs · Quiz prelims",
            ],
            [
              "02",
              "THE EXPERIMENT",
              "12-hour hackathon · The Hidden Code · Design labs",
            ],
            [
              "03",
              "THE CONVERGENCE",
              "Final showdowns · Big ideas · One champion branch",
            ],
          ].map(([number, title, text]) => (
            <Link key={number} to={`/schedule?day=${number}`} data-reveal>
              <span>DAY {number}</span>
              <i />
              <h3>{title}</h3>
              <p>{text}</p>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
        <p className="subtle-note">
          2026 dates and final program will be announced by the organizing team.
        </p>
      </section>
      <section className="alliance-strip container-wide" data-reveal>
        <Kicker>BETTER WORLDS ARE BUILT TOGETHER</Kicker>
        <div>
          <span className="wordmark-upvision">
            <Crosshair size={26} />
            UPVISION<small>ORGANIZING TEAM</small>
          </span>
          <span className="wordmark-nit">
            NIT DELHI<small>OUR HOME UNIVERSE</small>
          </span>
          <Link className="alliance-invite" to="/sponsors">
            YOUR BRAND.
            <br />
            OUR NEXT CHAPTER.
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>
      <Transmission />
    </>
  )
}

export function About() {
  return (
    <>
      <PageIntro
        label="THE ORIGIN / EARTH–026"
        title="NOT ALL HEROES"
        accent="WEAR CAPES."
        description="Some write code. Some design systems. Some ask the question no one thought to ask. This is their universe."
      />
      <section className="about-feature container-wide">
        <img
          data-reveal
          src="/media/multiverse/citadel.jpg"
          alt="Light pouring into an immense emerald citadel"
        />
        <div data-reveal>
          <Kicker>THE TECH ODYSSEY INITIATIVE</Kicker>
          <h2>
            AN IDEA CAN
            <br />
            CHANGE <em>EVERYTHING.</em>
          </h2>
          <p>
            Tech Odyssey is NIT Delhi’s inter-branch technical festival, created
            by UpVision. It’s a meeting point for engineers, designers,
            thinkers, and the unapologetically curious.
          </p>
          <p>
            Across five competitive missions and four hands-on training tracks,
            six branches come together to build, experiment, and challenge
            what’s possible. Every point contributes to a shared legacy. Every
            idea can become your origin story.
          </p>
          <ButtonLink to="/events">Find your mission</ButtonLink>
        </div>
      </section>
      <section className="branch-roster container-wide">
        <SectionHeading
          label="SIX BRANCHES. ONE UNIVERSE."
          title="DIFFERENT ORIGINS."
          accent="SHARED AMBITION."
        />
        <div>
          {[
            ["01", "CSE 1 + AI & DS", "CODE / INTELLIGENCE"],
            ["02", "CSE 2", "SYSTEMS / LOGIC"],
            ["03", "ECE + VLSI", "SIGNALS / SILICON"],
            ["04", "Electrical Engineering", "ENERGY / CIRCUITS"],
            ["05", "Mech + AS + Civil", "STRUCTURES / MOTION"],
            ["06", "M.Tech + MCA", "RESEARCH / INNOVATION"],
          ].map(([id, title, label]) => (
            <article key={id} data-reveal>
              <span>DIVISION {id}</span>
              <h3>{title}</h3>
              <small>{label}</small>
              <Crosshair size={18} />
            </article>
          ))}
        </div>
      </section>
      <Transmission />
    </>
  )
}

export function Events() {
  const [filter, setFilter] = useState("All missions")
  const [selected, setSelected] = useState<typeof missions[number] | null>(null)
  const filtered = missions.filter(
    (mission) => filter === "All missions" || mission.category === filter,
  )
  return (
    <>
      <PageIntro
        label="CLASSIFIED / MISSION DIRECTORY"
        title="PICK YOUR BATTLE."
        accent="MAKE YOUR LEGACY."
        description="Five missions. Different realities. One championship. Find the challenge that brings out your extraordinary."
      />
      <section className="container-wide directory-section">
        <div className="filter-bar">
          <div role="group" aria-label="Filter missions">
            {[
              "All missions",
              "Development",
              "Intelligence",
              "Innovation",
              "Design",
            ].map((category) => (
              <button
                aria-pressed={filter === category}
                className={filter === category ? "active" : ""}
                key={category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span>
            {String(filtered.length).padStart(2, "0")} MISSIONS AVAILABLE
          </span>
        </div>
        <div className="mission-grid">
          {filtered.map((mission) => (
            <button
              key={mission.id}
              className="mission-card directory-card"
              style={AccentStyle(mission.color)}
              onClick={() => setSelected(mission)}
            >
              <div className="mission-image">
                <img src={`/media/multiverse/${mission.image}.jpg`} alt="" />
                <span className="mission-id">
                  {mission.code}
                  <Crosshair size={15} />
                </span>
                <span className="mission-category">{mission.category}</span>
              </div>
              <div className="mission-copy">
                <span className="mono-label">{mission.alias}</span>
                <h3>
                  {mission.name}
                  <ArrowUpRight size={20} />
                </h3>
                <p>{mission.description}</p>
                <div className="mission-meta">
                  <span>
                    {mission.points}{" "}
                    {mission.points === "Trophy" ? "POINTS" : "BRANCH POINTS"}
                  </span>
                  <span>
                    ACCESS BRIEFING <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
        <div className="mission-notice">
          <Shield size={22} />
          <div>
            <h3>YOUR BRANCH. YOUR LEGACY.</h3>
            <p>
              Points earned across missions contribute to your branch’s
              championship standing. Final 2026 rules and dates will be
              published by the organizing team.
            </p>
          </div>
          <Link to="/schedule">
            VIEW TIMELINE <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
      {selected && (
        <MissionDialog mission={selected} close={() => setSelected(null)} />
      )}
      <Transmission compact />
    </>
  )
}

export function Workshops() {
  const icons = {
    code: Code2,
    brain: BrainCircuit,
    cloud: Cloud,
    layers: Layers3,
  }
  return (
    <>
      <PageIntro
        label="THE TRAINING GROUNDS / SKILL AUGMENTATION"
        title="BUILD BEYOND"
        accent="YOUR LIMITS."
        description="Four hands-on training tracks. Real engineering. Powerful ideas. Equip yourself for the world you want to create."
      />
      <section className="container-wide workshop-directory">
        {workshops.map((workshop) => {
          const Icon = icons[(workshop.icon as keyof typeof icons)]
          return (
            <article
              key={workshop.id}
              id={workshop.id}
              className="workshop-panel"
              style={AccentStyle(workshop.color)}
              data-reveal
            >
              <div className="workshop-number">
                LAB {workshop.number}
                <span>LEVEL UP / 026</span>
              </div>
              <div className="workshop-hologram">
                <div />
                <Icon size={65} strokeWidth={0.8} />
                <span className="hologram-line" />
              </div>
              <div className="workshop-detail">
                <Kicker>{workshop.tag}</Kicker>
                <h2>{workshop.title}</h2>
                <h3>{workshop.subtitle}</h3>
                <p>{workshop.description}</p>
                <ul>
                  {workshop.topics.map((topic) => (
                    <li key={topic}>
                      <ArrowRight size={13} />
                      {topic}
                    </li>
                  ))}
                </ul>
                <div className="workshop-bottom">
                  <span>
                    <Radio size={12} />
                    2026 SESSION DETAILS TO BE ANNOUNCED
                  </span>
                  <a
                    href={`mailto:upvision@nitdelhi.ac.in?subject=${encodeURIComponent(`Tech Odyssey 2026 — ${workshop.subtitle} enquiry`)}`}
                  >
                    ASK THE ORGANIZERS <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </section>
      <Transmission />
    </>
  )
}

export function Speakers() {
  const [track, setTrack] = useState<string | null>(null)
  return (
    <>
      <PageIntro
        label="INCOMING TRANSMISSIONS / THE MENTORS"
        title="THE MINDS THAT"
        accent="MOVE WORLDS."
        description="Conversations at the edge of technology. Meet the disciplines and perspectives behind your next breakthrough."
      />
      <section className="container-wide speaker-directory">
        <div className="lineup-status">
          <Radio size={16} />
          <span>THE 2026 SPEAKER LINEUP IS BEING ASSEMBLED</span>
          <span>MORE SIGNALS INCOMING</span>
        </div>
        <div className="speaker-profiles">
          {[
            [
              "01",
              "THE ARCHITECTS",
              "SOFTWARE & SYSTEMS",
              Code2,
              "Full-stack architecture, distributed systems, and the engineering decisions behind products that scale.",
            ],
            [
              "02",
              "THE EXPLORERS",
              "AI & EMERGING TECHNOLOGY",
              BrainCircuit,
              "Intelligent agents, applied AI, and the responsible exploration of systems that learn.",
            ],
            [
              "03",
              "THE CREATORS",
              "DESIGN & INNOVATION",
              Sparkles,
              "Human-centered design, creative technology, and turning uncertain ideas into real-world impact.",
            ],
          ].map(([id, title, label, Icon, description]) => {
            const ProfileIcon = Icon as typeof Code2
            return (
              <button
                key={String(id)}
                className="speaker-profile"
                onClick={() => setTrack(String(title))}
                data-reveal
              >
                <div className="speaker-portrait">
                  <div className="portrait-grid" />
                  <ProfileIcon size={80} strokeWidth={0.7} />
                  <span className="speaker-coordinate">
                    TRANSMISSION {String(id)}
                    <Crosshair size={15} />
                  </span>
                  <span className="profile-status">
                    IDENTITY REVEAL INCOMING
                  </span>
                </div>
                <span className="mono-label">{String(label)}</span>
                <h2>
                  {String(title)}
                  <ArrowUpRight size={18} />
                </h2>
                <p>{String(description)}</p>
              </button>
            )
          })}
        </div>
        <div className="speaker-enquiry">
          <div>
            <Kicker>HAVE A PERSPECTIVE WORTH SHARING?</Kicker>
            <h2>
              YOUR IDEAS COULD
              <br />
              OPEN <em>ANOTHER DIMENSION.</em>
            </h2>
          </div>
          <a
            className="action-button secondary"
            href="mailto:upvision@nitdelhi.ac.in?subject=Tech%20Odyssey%202026%20Speaker%20Enquiry"
          >
            Start a conversation <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      {track && <TrackDialog track={track} close={() => setTrack(null)} />}
      <Transmission compact />
    </>
  )
}

interface TrackDialogProps {
  track: string
  close: () => void
}

function TrackDialog({ track, close }: TrackDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])
  return (
    <dialog
      className="mission-dialog text-dialog"
      ref={ref}
      onCancel={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <button
        className="dialog-close"
        aria-label="Close track information"
        onClick={close}
      >
        <X size={22} />
      </button>
      <Kicker>MENTOR TRANSMISSION</Kicker>
      <h2>{track}</h2>
      <p>
        The 2026 speaker names, biographies, and session times will be announced
        by UpVision. This track explores the ideas and disciplines behind our
        training grounds.
      </p>
      <p>
        Want to contribute as a speaker or recommend a mentor? Reach the
        organizing team directly.
      </p>
      <a
        className="action-button"
        href={`mailto:upvision@nitdelhi.ac.in?subject=${encodeURIComponent(`Tech Odyssey 2026 — ${track}`)}`}
      >
        Contact the team <ArrowUpRight size={16} />
      </a>
    </dialog>
  )
}

export function Schedule() {
  const [params, setParams] = useSearchParams()
  const requestedDay = Number.parseInt(params.get("day") || "1", 10) || 1
  const initial = Math.max(0, Math.min(2, requestedDay - 1))
  const [day, setDay] = useState(initial)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [time, setTime] = useState("")
  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        }),
      )
    update()
    const interval = setInterval(update, 30000)
    return () => clearInterval(interval)
  }, [])
  useEffect(() => {
    setDay(initial)
  }, [initial])
  function download() {
    const text =
      "TECH ODYSSEY 2026 — PROVISIONAL MISSION BRIEF\nDates and final timings to be confirmed by UpVision.\nAll times shown in IST.\n\n" +
      timeline
        .map(
          (items, i) =>
            `DAY ${i + 1}\n` +
            items
              .map(
                (item) =>
                  `${item.time} — ${item.title} | ${item.venue}\n${item.note}`,
              )
              .join("\n\n"),
        )
        .join("\n\n")
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }))
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = "Tech-Odyssey-2026-Provisional-Program.txt"
    anchor.click()
    URL.revokeObjectURL(url)
  }
  return (
    <>
      <PageIntro
        label="OPERATIONS / THE MISSION TIMELINE"
        title="EVERY SECOND."
        accent="A NEW POSSIBILITY."
        description="From the first transmission to the final convergence. Plan your journey through the multiverse."
      />
      <section className="container-wide schedule-directory">
        <div className="schedule-console">
          <div>
            <span className="status-pip" />
            <span>2026 PROGRAM PREVIEW</span>
            <small>FINAL DATES TO BE ANNOUNCED</small>
          </div>
          <span>
            <Clock3 size={14} />
            {time} IST
          </span>
          <button onClick={download}>
            <Download size={14} />
            DOWNLOAD BRIEF
          </button>
        </div>
        <div className="day-tabs" role="tablist" aria-label="Festival day">
          {["THE AWAKENING", "THE EXPERIMENT", "THE CONVERGENCE"].map(
            (name, i) => (
              <button
                key={name}
                role="tab"
                id={`day-tab-${i}`}
                aria-selected={day === i}
                aria-controls="day-program"
                tabIndex={day === i ? 0 : -1}
                className={day === i ? "active" : ""}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    event.preventDefault()
                    const next =
                      (i + (event.key === "ArrowRight" ? 1 : -1) + 3) % 3
                    setDay(next)
                    setParams({ day: String(next + 1) }, { replace: true })
                    document.getElementById(`day-tab-${next}`)?.focus()
                  }
                }}
                onClick={() => {
                  setDay(i)
                  setExpanded(null)
                  setParams({ day: String(i + 1) }, { replace: true })
                }}
              >
                <span>DAY 0{i + 1}</span>
                <strong>{name}</strong>
                <ArrowUpRight size={17} />
              </button>
            ),
          )}
        </div>
        <div
          className="timeline-list"
          role="tabpanel"
          id="day-program"
          aria-labelledby={`day-tab-${day}`}
        >
          {timeline[day].map((item, i) => (
            <article
              key={`${day}-${item.title}`}
              className={expanded === item.title ? "expanded" : ""}
            >
              <span className="timeline-time">
                {item.time}
                <small>IST</small>
              </span>
              <span className="timeline-node" />
              <button
                aria-expanded={expanded === item.title}
                onClick={() =>
                  setExpanded(expanded === item.title ? null : item.title)
                }
              >
                <div>
                  <span className="mono-label">
                    {item.type} / {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2>{item.title}</h2>
                  <span className="timeline-venue">
                    <MapPin size={12} />
                    {item.venue}
                  </span>
                  {expanded === item.title && (
                    <p>
                      {item.note} Exact timing and venue are subject to
                      organizer confirmation.
                    </p>
                  )}
                </div>
                <ChevronDown size={18} />
              </button>
            </article>
          ))}
        </div>
        <div className="schedule-footnote">
          <Radio size={15} />
          <p>
            This is a provisional program based on the festival’s established
            format, not a live event feed. Final 2026 dates, venues, and session
            times will be confirmed by UpVision.
          </p>
        </div>
      </section>
      <Transmission compact />
    </>
  )
}

export function Sponsors() {
  return (
    <>
      <PageIntro
        label="THE ALLIANCE / BUILT TOGETHER"
        title="GREAT IDEAS NEED"
        accent="EXTRAORDINARY ALLIES."
        description="Stand with the next generation of engineers, creators, and world-changers. Help build the universe they imagine."
      />
      <section className="container-wide sponsor-directory">
        <div className="sponsor-tier" data-reveal>
          <span className="mono-label">THE ORGANIZING ALLIANCE</span>
          <div className="sponsor-organizers">
            <a
              href="https://upvisionnitdelhi.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Crosshair size={40} />
              <strong>UPVISION</strong>
              <span>THE TECHNICAL CLUB / ORGANIZER</span>
            </a>
            <a
              href="https://nitdelhi.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Shield size={40} />
              <strong>NIT DELHI</strong>
              <span>OUR HOME INSTITUTE</span>
            </a>
          </div>
        </div>
        <div className="legacy-ally" data-reveal>
          <div>
            <span className="mono-label">PREVIOUS EDITION ALLY</span>
            <h2>
              GeeksforGeeks<span>LEARN. PRACTICE. BUILD.</span>
            </h2>
          </div>
          <p>
            Celebrating the communities that have supported the festival. The
            2026 sponsor alliance will be announced separately.
          </p>
        </div>
        <div className="sponsor-invitation" data-reveal>
          <div className="sponsor-orbit">
            <Crosshair size={60} />
          </div>
          <Kicker>YOUR NEXT UNIVERSE OF OPPORTUNITY</Kicker>
          <h2>
            MORE THAN A LOGO.
            <br />
            <em>PART OF THE STORY.</em>
          </h2>
          <p>
            Connect with ambitious technical talent through meaningful campus
            experiences, hands-on challenges, and conversations that matter.
          </p>
          <div className="sponsor-benefits">
            <span>01 / TALENT & COMMUNITY</span>
            <span>02 / HANDS-ON ACTIVATIONS</span>
            <span>03 / BRAND EXPERIENCES</span>
          </div>
          <a
            className="action-button"
            href="mailto:upvision@nitdelhi.ac.in?subject=Tech%20Odyssey%202026%20Partnership%20Enquiry"
          >
            Become an ally <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </>
  )
}

export function Registration() {
  const [params] = useSearchParams()
  const [selected, setSelected] = useState(
    missions.find((mission) => mission.id === params.get("mission")) ||
      missions[0],
  )
  const [accepted, setAccepted] = useState(false)
  return (
    <>
      <section className="registration-page container-wide">
        <div className="registration-story" data-reveal>
          <Kicker>ACCESS PROTOCOL / EARTH–026</Kicker>
          <h1>
            YOUR ORIGIN
            <br />
            STORY{" "}
            <em>
              STARTS
              <br />
              HERE.
            </em>
          </h1>
          <p>
            The extraordinary isn’t somewhere out there.
            <br />
            It’s what you choose to do next.
          </p>
          <div className="registration-art">
            <img
              src="/media/multiverse/guardian.jpg"
              alt="An armored figure standing at the edge of a new dimension"
            />
            <div className="registration-art-overlay" />
            <span>ONE UNIVERSE. INFINITE POSSIBILITIES.</span>
          </div>
        </div>
        <div className="registration-console" data-reveal>
          <div className="console-header">
            <Terminal size={16} />
            <span>INITIATE ACCESS REQUEST</span>
            <span className="status-pip" />
          </div>
          <div className="console-body">
            <span className="mono-label">STEP 01 / CHOOSE YOUR MISSION</span>
            <h2>
              FIND YOUR
              <br />
              <em>EXTRAORDINARY.</em>
            </h2>
            <div
              className="registration-options"
              role="radiogroup"
              aria-label="Select your mission"
            >
              {missions.map((mission) => (
                <button
                  key={mission.id}
                  role="radio"
                  aria-checked={mission.id === selected.id}
                  className={mission.id === selected.id ? "selected" : ""}
                  onClick={() => {
                    setSelected(mission)
                    setAccepted(false)
                  }}
                >
                  <span className="radio-dot">
                    {mission.id === selected.id && <span />}
                  </span>
                  <div>
                    <small>
                      {mission.code} / {mission.category.toUpperCase()}
                    </small>
                    <span>{mission.name}</span>
                  </div>
                  {mission.id === selected.id ? (
                    <Check size={17} />
                  ) : (
                    <ArrowUpRight size={15} />
                  )}
                </button>
              ))}
            </div>
            <div className="access-summary">
              <span>
                <Users size={13} />
                {selected.team}
              </span>
              <span>
                <Clock3 size={13} />
                {selected.duration}
              </span>
            </div>
            <label className="access-consent">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(event) => setAccepted(event.target.checked)}
              />
              <span>
                I understand I’ll continue to the organizer’s official form.
                Registration availability and 2026 eligibility are confirmed by
                the organizing team.
              </span>
            </label>
            {accepted ? (
              <a
                className="action-button register-submit"
                href={selected.form}
                target="_blank"
                rel="noopener noreferrer"
              >
                Continue to official form <ArrowUpRight size={17} />
              </a>
            ) : (
              <button className="action-button register-submit" disabled>
                Continue to official form <ArrowUpRight size={17} />
              </button>
            )}
            <p className="registration-note">
              <Shield size={12} />
              No personal information is collected on this page. Existing
              festival registration destinations are preserved; please verify
              the current edition on the official form.
            </p>
          </div>
        </div>
      </section>
      <div className="registration-help container-wide">
        <span>NEED A HAND FINDING YOUR DIMENSION?</span>
        <a href="mailto:upvision@nitdelhi.ac.in">
          Talk to the organizing team <ArrowUpRight size={14} />
        </a>
      </div>
    </>
  )
}

export function NotFound() {
  return (
    <section className="lost-dimension container-wide">
      <PortalEnvironment />
      <div>
        <Kicker>REALITY NOT FOUND / ERROR 404</Kicker>
        <h1>
          WRONG
          <br />
          <em>DIMENSION.</em>
        </h1>
        <p>
          This coordinate doesn’t exist. Let’s get you back to your universe.
        </p>
        <ButtonLink to="/">Return to origin</ButtonLink>
      </div>
    </section>
  )
}
