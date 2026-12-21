import { useEffect, useRef, useState } from "react"

const chapters = [
  { title: "The beginning", position: 0 },
  { title: "Feel the speed", position: 0.35 },
  { title: "Above it all", position: 0.6 },
  { title: "Your next chapter", position: 1 },
]

function Arrow({
  diagonal = false,
  className = "",
}: {
  diagonal?: boolean
  className?: string
}) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M5 19 19 5M5 5h14v14" : "M12 4v16m-6-6 6 6 6-6"}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function WebMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="33"
      height="38"
      viewBox="0 0 36 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 2v36M2 10l32 20M2 30 34 10M6 3l24 34M30 3 6 37M1 20h34"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="m18 9 9 5 2 6-2 6-9 5-9-5-2-6 2-6 9-5Zm0 6 4 2 1 3-1 3-4 2-4-2-1-3 1-3 4-2Z"
        stroke="currentColor"
      />
      <path
        d="m18 3 14 8 3 9-3 9-14 8L4 29l-3-9 3-9 14-8Z"
        stroke="currentColor"
      />
    </svg>
  )
}

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const progressLabel = useRef<HTMLSpanElement>(null)
  const [chapter, setChapter] = useState(0)
  const [ready, setReady] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)
  const [videoError, setVideoError] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const readyRef = useRef(false)

  function goTo(position: number) {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    window.scrollTo({
      top:
        position * (document.documentElement.scrollHeight - window.innerHeight),
      behavior: reduced ? "instant" : "smooth",
    })
  }

  function updateLoading() {
    const media = video.current
    if (!media || !Number.isFinite(media.duration) || !media.buffered.length)
      return
    setLoadProgress(
      Math.min(
        99,
        Math.round(
          (media.buffered.end(media.buffered.length - 1) / media.duration) *
            100,
        ),
      ),
    )
  }

  function finishLoading() {
    video.current?.pause()
    readyRef.current = true
    setLoadProgress(100)
    setReady(true)
  }

  useEffect(() => {
    const container = root.current
    const media = video.current
    if (!container || !media) return
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduced = motionQuery.matches
    let small = window.innerWidth < 768
    let target = 0
    let current = 0
    let frame = 0
    let active = -1
    const scenes = Array.from(
      container.querySelectorAll<HTMLElement>("[data-scene]"),
    )
    const onScroll = () => {
      target = Math.max(
        0,
        Math.min(
          1,
          window.scrollY /
            Math.max(
              1,
              document.documentElement.scrollHeight - window.innerHeight,
            ),
        ),
      )
    }
    const onResize = () => {
      small = window.innerWidth < 768
      onScroll()
    }
    const onMotion = () => {
      reduced = motionQuery.matches
    }
    onScroll()

    const animate = () => {
      current = reduced ? target : current + (target - current) * 0.08
      if (Math.abs(target - current) < 0.00005) current = target
      container.style.setProperty("--progress", String(current))
      container.style.setProperty(
        "--depth",
        String(reduced ? 0 : small ? 0.3 : 1),
      )
      container.dataset.scrolled = String(target > 0.015)
      const nextChapter =
        current < 0.235 ? 0 : current < 0.485 ? 1 : current < 0.755 ? 2 : 3
      if (nextChapter !== active) {
        active = nextChapter
        setChapter(active)
      }
      if (progressLabel.current)
        progressLabel.current.textContent = String(
          Math.round(current * 100),
        ).padStart(2, "0")

      const windows = [
        [0, 0.12, 0.24],
        [0.22, 0.35, 0.48],
        [0.47, 0.6, 0.75],
        [0.75, 0.9, 1.2],
      ]
      scenes.forEach((scene, i) => {
        const [start, middle, end] = windows[i]
        const opacity =
          i === 0
            ? 1 - Math.max(0, (current - middle) / (end - middle))
            : i === 3
              ? Math.min((current - start) / (middle - start), 1)
              : Math.min(
                  (current - start) / (middle - start),
                  (end - current) / (end - middle),
                  1,
                )
        const visible = Math.max(0, opacity)
        const offset = (1 - visible) * (current < middle ? 1 : -1)
        scene.style.opacity = String(visible)
        scene.style.visibility = visible > 0.01 ? "visible" : "hidden"
        scene.style.pointerEvents = visible > 0.5 ? "auto" : "none"
        scene.inert = visible < 0.5
        scene.style.transform = reduced
          ? "none"
          : i === 1
            ? `translate3d(${-offset * (small ? 35 : 100)}px, 0, 0) rotateY(${-offset * (small ? 5 : 20)}deg)`
            : `translate3d(0, ${offset * 40}px, ${
                i === 2 ? -Math.abs(offset) * 180 : 0
              }px)`
      })

      if (
        readyRef.current &&
        Number.isFinite(media.duration) &&
        !media.seeking
      ) {
        // Seek only after the previous frame is decoded; never start playback.
        const time = current * Math.max(0, media.duration - 0.04)
        if (Math.abs(media.currentTime - time) > 0.025) media.currentTime = time
      }
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    motionQuery.addEventListener("change", onMotion)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      motionQuery.removeEventListener("change", onMotion)
    }
  }, [])

  useEffect(() => {
    if (!showInfo) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowInfo(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [showInfo])

  return (
    <div ref={root} className="experience" data-scrolled="false">
      <a href="#journey" className="skip-link">
        Skip to the experience
      </a>
      <div
        className={`loading-screen ${ready || videoError ? "is-loaded" : ""}`}
        role="status"
        aria-live="polite"
      >
        <WebMark />
        <span className="eyebrow">A different perspective awaits</span>
        <div className="loading-number">
          {loadProgress}
          <span>%</span>
        </div>
        <div className="loading-track">
          <div style={{ width: `${loadProgress}%` }} />
        </div>
        <span className="loading-caption">Preparing your city</span>
      </div>

      <div className="top-progress" aria-hidden="true">
        <div />
      </div>
      <header className="navbar">
        <button
          className="brand"
          onClick={() => goTo(0)}
          aria-label="Webverse — back to the beginning"
        >
          <WebMark />
          <span>
            WEBVERSE<span className="brand-dot">.</span>
          </span>
        </button>
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-8 md:gap-10"
        >
          <button
            className={chapter < 2 ? "nav-link is-active" : "nav-link"}
            onClick={() => goTo(0.35)}
          >
            The Experience
          </button>
          <button
            className={chapter === 2 ? "nav-link is-active" : "nav-link"}
            onClick={() => goTo(0.6)}
          >
            The City
          </button>
          <button className="nav-journey" onClick={() => goTo(1)}>
            Your Journey <Arrow diagonal />
          </button>
        </nav>
      </header>

      <main id="journey" className="scroll-space">
        <div className="stage">
          <div className="video-world" aria-hidden="true">
            <video
              ref={video}
              muted
              playsInline
              preload="auto"
              poster="/media/city-poster.jpg"
              onLoadedMetadata={() => video.current?.pause()}
              onProgress={updateLoading}
              onCanPlay={finishLoading}
              onLoadedData={finishLoading}
              onError={() => {
                setVideoError(true)
                setReady(true)
              }}
            >
              <source src="/media/city-journey.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="cinematic-shade" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />
          <div className="parallax-layer light-streak" aria-hidden="true" />
          <div className="parallax-layer blue-glow" aria-hidden="true" />
          <div className="parallax-layer particles" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <svg
            className="parallax-layer web-lines"
            viewBox="0 0 600 600"
            fill="none"
            aria-hidden="true"
          >
            <path d="M600 0 0 540M600 0 130 600M600 0 350 600M600 0 570 600M600 0 0 300M600 0 0 90M465 26Q470 125 583 130M362 46Q359 246 569 256M229 69Q224 380 550 392M83 94Q91 526 537 526" />
          </svg>

          <div className="scene hero-scene" data-scene="0">
            <div className="eyebrow scene-kicker">
              <span className="red-dash" /> NOT ALL HEROES TAKE THE STREETS
            </div>
            <h1>
              SWING
              <br />
              INTO THE
              <br />
              <span className="red-text">
                CITY<span className="headline-period">.</span>
              </span>
            </h1>
            <p className="scene-description">
              A new perspective. An untold story.
              <br />
              The city is yours. Take the leap.
            </p>
            <button className="hero-explore group" onClick={() => goTo(0.35)}>
              <span className="circle-arrow">
                <Arrow />
              </span>
              <span>
                SCROLL TO EXPLORE<small>YOUR STORY STARTS HERE</small>
              </span>
            </button>
          </div>

          <div className="hero-side-note" aria-hidden="true">
            <span className="crosshair">+</span>
            <span>
              A LITTLE COURAGE.
              <br />A WHOLE NEW WORLD.
            </span>
            <span className="side-note-line" />
          </div>

          <section
            className="scene speed-scene"
            data-scene="1"
            aria-label="Feel the speed"
          >
            <div className="eyebrow scene-kicker">
              <span className="red-dash" /> CHAPTER 02 — LET GO
            </div>
            <h2>
              FEEL THE
              <br />
              <span className="red-text">SPEED.</span>
            </h2>
            <p className="scene-description">
              Leave the ordinary behind.
              <br />
              Find your rhythm between the rooftops.
              <br />
              Out here, the only limit is the sky.
            </p>
            <button className="text-link" onClick={() => goTo(0.6)}>
              A different point of view <Arrow diagonal />
            </button>
            <div className="speed-data">
              <span>
                NO LIMITS<small>JUST POSSIBILITIES</small>
              </span>
              <span>
                100%<small>IN THE MOMENT</small>
              </span>
            </div>
          </section>

          <section
            className="scene heights-scene"
            data-scene="2"
            aria-label="Above it all"
          >
            <div className="eyebrow scene-kicker">
              <span className="red-dash" /> CHAPTER 03 — FIND YOUR PERSPECTIVE
            </div>
            <h2>
              ABOVE
              <br />
              <span className="red-text">IT ALL.</span>
            </h2>
            <div className="glass-card">
              <div className="flex justify-between items-center">
                <span className="eyebrow">THE CITY NEVER STOPS</span>
                <Arrow diagonal />
              </div>
              <h3>Neither should your imagination.</h3>
              <p>
                A thousand streets. A million stories. Rise above the noise and
                discover a city that looks a little different from up here.
              </p>
              <div className="card-coordinate">
                <span className="status-dot" /> NEW YORK CITY{" "}
                <span>40.7128° N · 74.0060° W</span>
              </div>
            </div>
          </section>

          <section
            className="scene final-scene"
            data-scene="3"
            aria-label="Your next chapter"
          >
            <div className="eyebrow scene-kicker">
              <span className="red-dash" /> EVERY GREAT STORY STARTS WITH A LEAP
            </div>
            <h2>
              YOUR CITY.
              <br />
              YOUR <span className="red-text">STORY.</span>
            </h2>
            <p className="scene-description">
              You’ve seen a new perspective.
              <br />
              Now make the journey your own.
            </p>
            <button className="primary-button" onClick={() => goTo(0)}>
              Get Started <Arrow diagonal />
            </button>
            <p className="replay-caption">
              BACK TO THE BEGINNING. A NEW WAY TO SEE IT.
            </p>
            <footer className="scene-footer">
              <span>© {new Date().getFullYear()} WEBVERSE</span>
              <button onClick={() => setShowInfo(true)}>
                About this experience <Arrow diagonal />
              </button>
            </footer>
          </section>

          <div className="right-rail" aria-label="Chapter navigation">
            <span className="rail-label">THE JOURNEY</span>
            {chapters.map((item, i) => (
              <button
                key={item.title}
                className={chapter === i ? "rail-step active" : "rail-step"}
                onClick={() => goTo(item.position)}
                aria-label={`Chapter ${i + 1}: ${item.title}`}
                aria-current={chapter === i ? "step" : undefined}
              >
                <span>0{i + 1}</span>
                <i />
              </button>
            ))}
            <span className="rail-end">04</span>
          </div>

          <div className="bottom-hud">
            <div className="location">
              <span className="status-dot" />
              <span>
                NEW YORK CITY<small>40.7128° N &nbsp; 74.0060° W</small>
              </span>
            </div>
            <button
              className="preview-card"
              onClick={() =>
                goTo(chapter === 3 ? 0 : chapters[chapter + 1].position)
              }
              aria-label={
                chapter === 3
                  ? "Replay the journey"
                  : "Explore the next chapter"
              }
            >
              <div className="preview-image">
                <img src="/media/city-preview.jpg" alt="" />
                <Arrow diagonal />
              </div>
              <span>
                A DIFFERENT PERSPECTIVE
                <small>
                  {chapter === 3
                    ? "Take the leap again"
                    : "The world is waiting above"}
                </small>
              </span>
              <span className="preview-plus">+</span>
            </button>
          </div>
          <div className="chapter-bar">
            {chapters.map((item, i) => (
              <button
                key={item.title}
                className={
                  chapter === i ? "chapter-button active" : "chapter-button"
                }
                onClick={() => goTo(item.position)}
                aria-current={chapter === i ? "step" : undefined}
              >
                <span className="chapter-number">0{i + 1}</span>
                <span>{item.title}</span>
                <span className="chapter-line" />
              </button>
            ))}
            <span className="journey-percent">
              <span ref={progressLabel}>00</span>
              <small> / 100</small>
            </span>
          </div>
          <div className="bottom-credit">
            <span>AN IMMERSIVE WEB EXPERIENCE</span>
            <span>SCROLL TO MOVE. PAUSE TO FEEL.</span>
            <button onClick={() => setShowInfo(true)}>
              DESIGNED TO GO BEYOND <Arrow diagonal />
            </button>
          </div>
        </div>
      </main>

      {videoError && (
        <div className="video-error" role="alert">
          The film couldn’t load. You can still explore the story.
          <button
            onClick={() => {
              setVideoError(false)
              setReady(false)
              readyRef.current = false
              video.current?.load()
            }}
          >
            Retry film
          </button>
        </div>
      )}
      {showInfo && <InfoDialog onClose={() => setShowInfo(false)} />}
    </div>
  )
}

function InfoDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="info-dialog"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button
        className="dialog-close"
        onClick={onClose}
        aria-label="Close about dialog"
      >
        ×
      </button>
      <WebMark />
      <span className="eyebrow">WELCOME TO WEBVERSE</span>
      <h2>A NEW PERSPECTIVE.</h2>
      <p>
        A cinematic, scroll-driven journey through New York City. Scroll down to
        move forward, scroll up to rewind. The pace is always yours.
      </p>
      <p>
        This independent creative experience uses the supplied Spider-Man
        footage. It is not affiliated with Marvel, Sony, or Insomniac Games.
      </p>
      <button className="primary-button" onClick={onClose}>
        Back to the city <Arrow diagonal />
      </button>
    </dialog>
  )
}
