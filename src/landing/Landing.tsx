import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import "lenis/dist/lenis.css"
import "./landing.css"
import { arenas as ARENAS } from "../config/arenas"
import { EVENT_DATE_LABEL } from "../config/event"
import { mediaAssets } from "../config/mediaAssets"
import Countdown from "./Countdown"
import Preloader from "./Preloader"
import Schedule from "./Schedule"
import Sponsors from "./Sponsors"
import SideNav, { SocialIcons } from "./SideNav"
import { clipUrl } from "./assets"
import { clamp, journey, overall, smooth } from "./store"

gsap.registerPlugin(ScrollTrigger)
// Mobile URL-bar show/hide resizes the viewport; don't recalculate every trigger for it.
ScrollTrigger.config({ ignoreMobileResize: true })
function StaticBackdrop() {
  return (
    <div className="lx-static" aria-hidden="true">
      <img src={mediaAssets.fallback} alt="" />
    </div>
  )
}

/** Clip time (s) at which Doom stops Stormbreaker with his fingers (frame 83 @ 30fps). */
const CATCH = 83 / 30

const words = (text: string) =>
  text.split(" ").map((word, i) => (
    <span className="lx-kw" key={i}>
      <span>{word}</span>
    </span>
  ))

export default function Landing() {
  const reduced = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, [])
  // every clip is a plain <video> scrubbed by scroll; reduced motion gets stills
  const motion = !reduced
  const lite = useMemo(() => matchMedia("(max-width: 820px), (pointer: coarse)").matches, [])
  const [assets, setAssets] = useState(false)
  const [booted, setBooted] = useState(false)
  const lenis = useRef<Lenis | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const hud = {
    sync: useRef<HTMLSpanElement>(null),
    core: useRef<HTMLSpanElement>(null),
    temp: useRef<HTMLSpanElement>(null),
    bar: useRef<HTMLDivElement>(null),
    readout: useRef<HTMLDivElement>(null),
  }
  const prologue = useRef<HTMLDivElement>(null)
  const prologueVideo = useRef<HTMLVideoElement>(null)
  const gauntlet = useRef<HTMLDivElement>(null)
  const gauntletVideo = useRef<HTMLVideoElement>(null)
  const rift = useRef<HTMLDivElement>(null)
  const riftVideo = useRef<HTMLVideoElement>(null)

  // ---- Lenis inertial scroll, synced with GSAP's ticker -------------
  useEffect(() => {
    history.scrollRestoration = "manual"
    window.scrollTo(0, 0)
    document.documentElement.classList.add("lx-locked", "lx-root")
    if (reduced) return
    const instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1.3 })
    instance.stop()
    lenis.current = instance
    instance.on("scroll", (l: Lenis) => {
      journey.velocity = l.velocity
      ScrollTrigger.update()
    })
    const raf = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      gsap.ticker.lagSmoothing(500, 33)
      instance.destroy()
      lenis.current = null
    }
  }, [reduced])

  useEffect(
    () => () => {
      document.documentElement.classList.remove("lx-locked", "lx-root")
      Object.assign(journey, { intro: 0, a1: 0, a2: 0, a3: 0, a4: 0, velocity: 0, speed: 0 })
    },
    [],
  )

  useEffect(() => {
    if (!booted) return
    document.documentElement.classList.remove("lx-locked")
    lenis.current?.start()
    ScrollTrigger.refresh()
    if (reduced) return
    gsap
      .timeline()
      .from(".lx-hero-eyebrow", { opacity: 0, y: 14, duration: 0.9, ease: "power3.out" })
      .from(".lx-coord", { opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.5")
      // the title always ends up fully visible: a plain entrance animation, not tied to scroll position
      .from(".lx-char", { yPercent: 110, opacity: 0, stagger: 0.05, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" }, 0.1)
      .from(".lx-header, .lx-sidenav, .lx-socialrail", { opacity: 0, duration: 0.8 }, "<")
  }, [booted, reduced])

  // ---- Scroll choreography ------------------------------------------
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrub = reduced ? true : 1.2
      // Act I is split: the first INTRO share of its scroll scrubs the prologue clip,
      // the remainder (a1) plays the gauntlet shot into the rift.
      const INTRO = 0.64
      const act1 = document.querySelector<HTMLElement>("#act-1")!
      const introEnd = () => (act1.offsetHeight - innerHeight) * INTRO
      const a1Start = () => `top+=${introEnd()} top`
      gsap.fromTo(
        journey,
        { intro: 0 },
        { intro: 1, ease: "none", scrollTrigger: { trigger: act1, start: "top top", end: () => `+=${introEnd()}`, scrub: reduced ? true : 0.6, invalidateOnRefresh: true } },
      )
      ;(["a1", "a2", "a3", "a4"] as const).forEach((key, i) => {
        gsap.fromTo(
          journey,
          { [key]: 0 },
          {
            [key]: 1,
            ease: "none",
            scrollTrigger: { trigger: `#act-${i + 1}`, start: i === 0 ? a1Start : "top top",
              // keep the gauntlet shot moving while the two sticky sections trade places
              end: i === 0 ? "bottom top" : "bottom bottom", scrub, invalidateOnRefresh: true },
          },
        )
      })

      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = (id: string) => ({ trigger: id, start: "top top", end: "bottom bottom", scrub: 1.2 })

        gsap
          .timeline({ scrollTrigger: { trigger: act1, start: a1Start, end: "bottom bottom", scrub: 1.2, invalidateOnRefresh: true } })
          .to(".lx-coord", { opacity: 0, duration: 0.4 }, 0)
          .to(".lx-hero-inner", { yPercent: -8, opacity: 0, duration: 0.6, ease: "power2.inOut" }, 0.22)
          .to(".lx-act-1 .lx-sticky", { autoAlpha: 0, duration: 0.24 }, 0.76)

        gsap
          .timeline({ scrollTrigger: st("#act-2") })
          .from("#act-2 .lx-kw > span", { yPercent: 160, stagger: 0.035, duration: 0.25, ease: "power3.out" }, 0.04)
          .from("#act-2 .lx-label", { opacity: 0, duration: 0.1 }, 0.02)
          .from(".lx-rift-card", { opacity: 0, y: 70, stagger: 0.12, duration: 0.2 }, 0.3)
          .to("#act-2 .lx-rift-head, .lx-rift-cards", { opacity: 0, y: -40, duration: 0.1 }, 0.9)

        const distance = () => (track.current ? track.current.scrollWidth - innerWidth : 0)
        // Card centres are cached on refresh; each frame only does arithmetic and
        // transform writes (no layout reads), and skips cards that are off screen.
        let cards: { el: HTMLElement; center: number; on: boolean }[] = []
        const measureCards = () => {
          cards = [...(track.current?.querySelectorAll<HTMLElement>(".lx-arena") ?? [])].map((el) => ({
            el,
            center: el.offsetLeft + el.offsetWidth / 2,
            on: true,
          }))
        }
        const arc = () => {
          const x = Number(gsap.getProperty(track.current, "x")) || 0
          const w = innerWidth
          cards.forEach((card) => {
            const n = (card.center + x - w / 2) / w
            const on = Math.abs(n) < 1.1
            if (!on && !card.on) return
            card.on = on
            const k = w < 700 ? 0.22 : 1 // phones: a much flatter arc so neighbouring cards never overlap
            card.el.style.transform = `perspective(1400px) rotateY(${(-n * 26 * k).toFixed(2)}deg) translateZ(${(-Math.abs(n) * 160 * k).toFixed(1)}px) translateY(${(n * n * 40 * k).toFixed(1)}px)`
          })
        }
        gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          onUpdate: arc,
          scrollTrigger: {
            ...st("#act-3"),
            invalidateOnRefresh: true,
            onRefresh: () => {
              measureCards()
              arc()
            },
          },
        })
        gsap
          .timeline({ scrollTrigger: { trigger: "#act-3", start: "top 80%", end: "top top", scrub: 1.2 } })
          .from("#act-3 .lx-kw > span", { yPercent: 120, stagger: 0.05 })
          .from(".lx-arena", { opacity: 0, stagger: 0.06 }, 0)
          .from(".lx-arena img", { scale: 1.35, stagger: 0.06 }, 0)

        gsap
          .timeline({ scrollTrigger: st("#act-4") })
          // the section is long (the clip finishes here), so reveal early and hold
          .from("#act-4 .lx-kw > span", { yPercent: 120, stagger: 0.015, duration: 0.08 }, 0.02)
          .from("#act-4 .lx-label, .lx-summit-copy", { opacity: 0, duration: 0.06 }, 0.04)
          .from(".lx-cta-wrap", { opacity: 0, scale: 0.85, duration: 0.08 }, 0.1)
          .from(".lx-meta > div", { opacity: 0, y: 20, stagger: 0.015, duration: 0.06 }, 0.13)
          .to({}, { duration: 0.81 }, 0.19)
      })
    })
    return () => ctx.revert()
  }, [reduced, lite])

  // ---- HUD readouts (direct DOM writes, no React renders) -------------
  useEffect(() => {
    const last = { sync: -1, core: "", accent: "", fade: -1, videoOpacity: -1, rift: -1, gauntlet: -1, dim: -1, scrim: false }
    // Seek only when the frame actually changes and the previous seek has landed.
    // Slightly coarser step on mobile/lite devices halves hardware decoder pressure.
    const seekStep = lite ? 1 / 30 : 1 / 60
    const scrub = (video: HTMLVideoElement | null, target: number) => {
      if (!video || video.readyState < 1 || !video.duration || video.seeking) return
      const t = Math.min(Math.max(target, 0), video.duration - 1 / 30)
      if (Math.abs(video.currentTime - t) > seekStep) video.currentTime = t
    }
    // Scroll length of each act, so the clip plays at an even pace across them.
    const span = { a2: 1, a3: 1, a4: 1, coveredAt: Infinity, scheduleTop: Infinity, scheduleBottom: 0, headerH: 88 }
    const measure = () => {
      const len = (id: string) => Math.max(1, (document.querySelector<HTMLElement>(id)?.offsetHeight ?? 0) - innerHeight)
      span.a2 = len("#act-2")
      span.a3 = len("#act-3")
      span.a4 = len("#act-4")
      // past this point the opaque schedule/countdown cover the fixed clip layers
      const act4 = document.querySelector<HTMLElement>("#act-4")
      span.coveredAt = act4 ? act4.offsetTop + act4.offsetHeight : Infinity
      const sched = document.querySelector<HTMLElement>("#schedule")
      const spon = document.querySelector<HTMLElement>("#sponsors")
      span.scheduleTop = sched ? sched.offsetTop : Infinity
      span.scheduleBottom = spon ? spon.offsetTop + spon.offsetHeight : sched ? sched.offsetTop + sched.offsetHeight : 0
      span.headerH = headerRef.current?.offsetHeight ?? 88
    }
    measure()
    ScrollTrigger.addEventListener("refresh", measure)
    const schedEl = document.querySelector<HTMLElement>("#schedule")
    const ro = schedEl && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
    if (ro && schedEl) ro.observe(schedEl)
    const tick = () => {
      // Rift → summit backdrop: dissolves in from the gauntlet shot, then scrubs across
      // Acts II–IV (weighted by their scroll length).
      const clash = riftVideo.current
      const show = scrollY > span.coveredAt ? 0 : smooth(0.06, 0.2, journey.a2)
      if (rift.current && Math.abs(show - last.rift) > 0.004) {
        last.rift = show
        rift.current.style.opacity = String(show)
        rift.current.style.visibility = show <= 0 ? "hidden" : "visible"
      }
      // Gauntlet shot (end of Act I): sits under the prologue, dissolves into the rift clip.
      const gShow = journey.a1 > 0 ? 1 - smooth(0.02, 0.26, journey.a2) : 0
      if (gauntlet.current && Math.abs(gShow - last.gauntlet) > 0.004) {
        last.gauntlet = gShow
        gauntlet.current.style.opacity = String(gShow)
        gauntlet.current.style.visibility = gShow <= 0 || show >= 0.999 ? "hidden" : "visible"
      }
      const dim = Math.round((0.12 + 0.44 * smooth(0.82, 1, journey.a1)) * 100) / 100
      if (dim !== last.dim && gauntlet.current) {
        last.dim = dim
        gauntlet.current.style.setProperty("--dim", String(dim))
      }
      if (gShow > 0 && show < 0.999) {
        const g = gauntletVideo.current
        if (g?.duration) scrub(g, (0.8 * journey.a1 + 0.2 * clamp(journey.a2 / 0.26)) * g.duration)
      }
      if (clash && show > 0 && clash.duration) {
        const end = clash.duration - 0.05
        // Act II plays the fight so Doom stops Stormbreaker with two fingers exactly as
        // the arenas arrive; Acts III + IV play the rest of the scene at an even pace.
        const after = (journey.a3 * span.a3 + journey.a4 * span.a4) / (span.a3 + span.a4 || 1)
        const target = journey.a3 > 0 ? CATCH + after * (end - CATCH) : clamp(journey.a2 / 0.97) * CATCH
        scrub(clash, target)
      }
      const video = prologueVideo.current
      if (video && video.readyState >= 1 && video.duration) {
        const target = journey.intro * (video.duration - 0.04)
        // Native posters disappear after a seek. Reveal the video over the enhanced still instead.
        const videoOpacity = smooth(0, 0.08, target)
        if (videoOpacity !== last.videoOpacity) {
          last.videoOpacity = videoOpacity
          video.style.opacity = String(videoOpacity)
        }
        if (journey.a1 < 0.35) scrub(video, target)
      }
      const fade = Math.round((1 - smooth(0.1, 0.31, journey.a1)) * 100) / 100
      if (fade !== last.fade && prologue.current) {
        last.fade = fade
        prologue.current.style.opacity = String(fade)
        prologue.current.style.visibility = fade <= 0 ? "hidden" : "visible"
      }
      const sync = Math.round(overall() * 100)
      if (sync !== last.sync) {
        last.sync = sync
        if (hud.sync.current) hud.sync.current.textContent = String(sync).padStart(3, "0")
        if (hud.bar.current) hud.bar.current.style.transform = `scaleX(${sync / 100})`
      }
      const heat = smooth(0.12, 0.7, journey.a1)
      const accent = `${Math.round(240 + heat * 15)} ${Math.round(255 - heat * 153)}`
      if (accent !== last.accent) {
        last.accent = accent
        const root = document.documentElement.style
        root.setProperty("--lx-accent", `0 ${Math.round(240 + heat * 15)} ${Math.round(255 - heat * 153)}`)
        if (hud.temp.current) hud.temp.current.textContent = `${Math.round(6500 - heat * 4300)}K`
      }
      const core = journey.a4 > 0.3 ? "SOVEREIGN GOLD" : heat > 0.5 ? "DOOM EMERALD" : "STARK CYAN"
      if (core !== last.core && hud.core.current) {
        last.core = core
        hud.core.current.textContent = core
      }
      hud.readout.current?.classList.toggle("is-hidden", journey.a3 > 0.97)
      // Show the header shade only while scrollable schedule content passes underneath it.
      const scrim = scrollY >= span.scheduleTop - 4 && scrollY < span.scheduleBottom - span.headerH
      if (scrim !== last.scrim) {
        last.scrim = scrim
        headerRef.current?.classList.toggle("is-scrimmed", scrim)
      }
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ScrollTrigger.removeEventListener("refresh", measure)
      ro?.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const goTo = (id: string) => {
    if (lenis.current) lenis.current.scrollTo(id, { duration: 2.2 })
    else document.querySelector(id)?.scrollIntoView()
  }

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return // prevent touch taps/swipes from leaving cards stuck tilted
    if ((e.target as HTMLElement).closest("a")) return // keep the card still under the pointer so clicks land
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty("--rx", `${(0.5 - py) * 14}deg`)
    el.style.setProperty("--ry", `${(px - 0.5) * 18}deg`)
    el.style.setProperty("--mx", `${px * 100}%`)
    el.style.setProperty("--my", `${py * 100}%`)
  }
  const untilt = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget
    el.style.setProperty("--rx", "0deg")
    el.style.setProperty("--ry", "0deg")
  }

  return (
    <div className={`lx ${reduced ? "lx-reduced" : ""}`}>
      {reduced && <StaticBackdrop />}
      {/* Gauntlet shot: end of Act I into the rift */}
      {motion && (
        <div ref={gauntlet} className="lx-gauntlet" aria-hidden="true">
          <video ref={gauntletVideo} src={assets ? clipUrl("gauntlet") : undefined} muted playsInline preload="auto" />
        </div>
      )}
      {/* Doom vs Thor: scrubbed from the start of the rift to the end of the arenas */}
      <div ref={rift} className="lx-rift-clip" aria-hidden="true">
        {motion ? (
          <video ref={riftVideo} src={assets ? clipUrl("rift") : undefined} poster={mediaAssets.riftClash.poster} muted playsInline preload="auto" />
        ) : (
          <img src={mediaAssets.riftClash.poster} alt="" />
        )}
      </div>
      <div className="lx-grain" aria-hidden="true" />
      {!booted && <Preloader motion={motion} reduced={reduced} onAssets={() => setAssets(true)} onDone={() => setBooted(true)} />}

      {/* ---------- fixed HUD ---------- */}
      <header ref={headerRef} className="lx-header">
        <a href="#act-1" className="lx-brand" onClick={(e) => (e.preventDefault(), goTo("#act-1"))} aria-label="UpVision — back to top">
          <img className="lx-brand-mark" src="/logo.png" alt="" width={40} height={40} />
          <span>UPVISION</span>
        </a>
        <nav className="lx-header-actions" aria-label="Primary">
          <a href="#act-3" className="lx-header-cta" data-cursor="init" onClick={(e) => (e.preventDefault(), goTo("#act-3"))}>
            Register
          </a>
        </nav>
      </header>

      <main>
        {/* ACT I — Ignition */}
        <section id="act-1" className="lx-act lx-act-1" aria-labelledby="lx-title">
          <div className="lx-sticky">
            <div
              ref={prologue}
              className="lx-prologue"
              aria-hidden="true"
              style={motion ? { backgroundImage: `url("${mediaAssets.prologue.posterFirst}")` } : undefined}
            >
              <span className="lx-coord lx-coord-tl" style={{ position: "static" }} hidden aria-hidden="true" />
              {motion ? (
                <video
                  ref={prologueVideo}
                  src={assets ? clipUrl("prologue") : undefined}
                  poster={mediaAssets.prologue.posterFirst}
                  muted
                  playsInline
                  preload="auto"
                />
              ) : (
                <img src={mediaAssets.prologue.posterLast} alt="" />
              )}
            </div>
            <span className="lx-coord lx-coord-bl" aria-hidden="true">LATVERIA // SIGNAL 07</span>

            <div className="lx-hero-inner">
              <p className="lx-hero-eyebrow">
                <i aria-hidden="true" /> UPVISION PRESENTS <i aria-hidden="true" />
              </p>
              <h1 id="lx-title" className="lx-hero-title" aria-label="Tech Odyssey 3.0">
                {["TECH", "ODYSSEY", "3.0"].map((word) => (
                  <span key={word} className={`lx-title-word${word === "3.0" ? " lx-title-version" : ""}`} aria-hidden="true">
                    {word.split("").map((ch, i) => (
                      <span key={i} className="lx-char">
                        {ch}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>
            </div>
          </div>
        </section>

        {/* ACT II — The Doomsday Rift */}
        <section id="act-2" className="lx-act lx-act-2" aria-labelledby="lx-rift-title">
          <div className="lx-sticky">
            <div className="lx-rift-head">
              <p className="lx-label">ACT II // THE DOOMSDAY RIFT</p>
              <h2 id="lx-rift-title" className="lx-display">
                {words("Where genius")}
                <br />
                {words("meets sovereignty")}
              </h2>
            </div>
            <div className="lx-rift-cards">
              <article className="lx-rift-card is-stark">
                <p>PROTOCOL // STARK</p>
                <h3>Engineering as an act of will.</h3>
                <span>Prototype at midnight, iterate at dawn, and ship something that has never existed before.</span>
              </article>
              <article className="lx-rift-card is-doom">
                <p>DOCTRINE // LATVERIA</p>
                <h3>Mastery without compromise.</h3>
                <span>Precision, discipline, and the audacity to bend every system to a single, sovereign vision.</span>
              </article>
            </div>
          </div>
        </section>

        {/* ACT III — Arenas */}
        <section id="act-3" className="lx-act lx-act-3" aria-labelledby="lx-arena-title" data-cursor="drag">
          <div className="lx-sticky lx-arena-stage">
            <div className="lx-arena-head">
              <p className="lx-label">ACT III // SELECT YOUR ARENA</p>
              <h2 id="lx-arena-title" className="lx-display lx-display-sm">
                {words("Thirteen arenas. One multiverse.")}
              </h2>
            </div>
            <div ref={track} className="lx-track">
              {ARENAS.map((arena, i) => (
                <article
                  key={arena.id}
                  className="lx-arena"
                  data-cursor="view"
                  style={{ "--rim": arena.rim } as React.CSSProperties}
                >
                  <div className="lx-arena-tilt" onPointerMove={tilt} onPointerLeave={untilt}>
                    <img src={arena.image} alt="" loading="eager" decoding="async" />
                    <div className="lx-arena-sheen" aria-hidden="true" />
                    <Link to={`/arenas/${arena.id}`} className="lx-arena-cover" tabIndex={-1} aria-hidden="true" />
                    <header>
                      <span>{arena.category}</span>
                      <span>{String(i + 1).padStart(2, "0")} / {String(ARENAS.length).padStart(2, "0")}</span>
                    </header>
                    <div className="lx-arena-body">
                      <p className="lx-arena-alias">{arena.alias}</p>
                      <h3><Link to={`/arenas/${arena.id}`} className="lx-arena-title-link">{arena.name}</Link></h3>
                      <p className="lx-arena-desc">{arena.description}</p>
                      <dl>
                        <div>
                          <dt>Team</dt>
                          <dd>{arena.team}</dd>
                        </div>
                        <div>
                          <dt>When</dt>
                          <dd>{arena.when}</dd>
                        </div>
                      </dl>
                      <Link to={`/arenas/${arena.id}`} className="lx-arena-more">
                        View details <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                      {arena.form ? (
                        <a href={arena.form} target="_blank" rel="noreferrer" className="lx-arena-link">
                          Register <ArrowUpRight size={15} aria-hidden="true" />
                          <span className="sr-only">for {arena.name} (opens Google Form)</span>
                        </a>
                      ) : (
                        <span className="lx-arena-link is-soon">Registration coming soon</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="lx-drag-hint" aria-hidden="true">
              <i /> Keep scrolling to traverse the arenas
            </p>
          </div>
        </section>

        {/* ACT IV — The Summit */}
        <section id="act-4" className="lx-act lx-act-4" aria-labelledby="lx-summit-title">
          <div className="lx-sticky lx-summit">
            <div className="lx-summit-head">
              <p className="lx-label">ACT IV // THE SUMMIT</p>
              <h2 id="lx-summit-title" className="lx-display lx-display-sm">
                {words("The summit awaits")}
              </h2>
              <p className="lx-summit-copy">
                One festival. Every branch. A single question — whose engineering will reshape the multiverse?
              </p>
            </div>
            <div className="lx-summit-foot">
              <div className="lx-cta-wrap">
                <a href="#act-3" className="lx-cta" data-magnetic data-cursor="init" onClick={(e) => (e.preventDefault(), goTo("#act-3"))}>
                  <span className="lx-cta-glow" aria-hidden="true" />
                  <span className="lx-cta-text">Register for Tech Odyssey 3.0</span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              </div>
              <dl className="lx-meta">
                <div><dt>Edition</dt><dd>3.0 · 2027</dd></div>
                <div><dt>Begins</dt><dd>{EVENT_DATE_LABEL}</dd></div>
                <div><dt>Venue</dt><dd>NIT Delhi</dd></div>
                <div><dt>Arenas</dt><dd>{ARENAS.length} competitions</dd></div>
                <div><dt>Presented by</dt><dd>UpVision</dd></div>
              </dl>
            </div>
          </div>
        </section>
        <Schedule />
        <Sponsors />
        <Countdown reduced={reduced} />
      </main>

      <SideNav goTo={goTo} />
      <footer className="lx-legal">
        <p>© 2027 UpVision · NIT Delhi.</p>
        <div className="lx-legal-links">
          <Link to="/faq" className="lx-legal-faq">FAQ</Link>
          <Link to="/contact" className="lx-legal-faq">Contact</Link>
        </div>
        <SocialIcons className="lx-legal-social" />
      </footer>
    </div>
  )
}
