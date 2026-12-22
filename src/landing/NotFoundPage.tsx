import { useEffect, useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import { ArrowLeft, Compass, Radio, Shuffle, Sparkles } from "lucide-react"
import { arenas } from "../config/arenas"
import "./not-found.css"

type RealityMode = "emerald" | "gold" | "crimson"

const MODE_META: Record<
  RealityMode,
  { label: string; primary: string; secondary: string; badge: string; headline: string }
> = {
  emerald: {
    label: "Latveria",
    primary: "#00ff66",
    secondary: "#d4af37",
    badge: "Incursion active",
    headline: "This timeline collapsed.",
  },
  gold: {
    label: "Citadel",
    primary: "#d4af37",
    secondary: "#00ff66",
    badge: "Anchor drifting",
    headline: "Signal lost in the citadel.",
  },
  crimson: {
    label: "Breach",
    primary: "#ff3b5c",
    secondary: "#d4af37",
    badge: "Critical breach",
    headline: "Doom closed this portal.",
  },
}

const SCRAMBLE_GLYPHS = ["4Ø4", "ERR", "Øx4", "NUL", "???"]

type Particle = {
  angle: number
  radius: number
  speed: number
  size: number
  depth: number
  twinkle: number
  useSecondary: boolean
}

type Spark = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  color: string
}

type Shockwave = {
  x: number
  y: number
  r: number
  maxR: number
  alpha: number
  color: string
}

export default function NotFoundPage() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false })
  const burstsRef = useRef<{ sparks: Spark[]; waves: Shockwave[] }>({ sparks: [], waves: [] })
  const glitchTimerRef = useRef<number | null>(null)
  const modeRef = useRef<RealityMode>("emerald")

  const [mode, setMode] = useState<RealityMode>("emerald")
  const [displayCode, setDisplayCode] = useState("404")
  const [bursting, setBursting] = useState(false)
  const [coords, setCoords] = useState({ x: 616, y: 404 })
  const [elapsed, setElapsed] = useState(0)
  const [pulses, setPulses] = useState(0)

  modeRef.current = mode
  const meta = MODE_META[mode]

  useEffect(() => {
    document.documentElement.classList.add("ap-root")
    window.scrollTo(0, 0)
    const prevTitle = document.title
    document.title = "404 · Reality Not Found · Tech Odyssey 3.0"
    return () => {
      document.documentElement.classList.remove("ap-root")
      document.title = prevTitle
    }
  }, [])

  // Elapsed timer in the void + cleanup for glitch interval
  useEffect(() => {
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000)
    return () => {
      window.clearInterval(id)
      if (glitchTimerRef.current !== null) window.clearInterval(glitchTimerRef.current)
    }
  }, [])

  // Interactive multiverse rift canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    const COUNT = Math.min(180, Math.max(85, Math.floor((w * h) / 9000)))
    const particles: Particle[] = Array.from({ length: COUNT }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.08 + Math.random() * 0.65,
      speed: (0.04 + Math.random() * 0.14) * (i % 3 === 0 ? -1 : 1),
      size: 0.8 + Math.random() * 2.2,
      depth: 0.4 + Math.random() * 1.1,
      twinkle: Math.random() * Math.PI * 2,
      useSecondary: i % 5 === 0,
    }))

    let raf = 0
    let last = performance.now()
    let time = 0

    const drawLightning = (cx: number, cy: number, color: string, alpha: number, angleBase: number) => {
      ctx.save()
      ctx.strokeStyle = color
      ctx.globalAlpha = alpha
      ctx.lineWidth = 1.25
      ctx.shadowColor = color
      ctx.shadowBlur = 12
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      let x = cx
      let y = cy
      const segs = 9
      const len = Math.max(w, h) * 0.42
      for (let i = 1; i <= segs; i++) {
        const t = i / segs
        const jitter = (Math.random() - 0.5) * 34 * t
        const a = angleBase + jitter * 0.008
        x = cx + Math.cos(a) * len * t + jitter
        y = cy + Math.sin(a) * len * t + jitter * 0.6
        ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.restore()
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      time += reduced ? 0 : dt

      const palette = MODE_META[modeRef.current]
      ctx.fillStyle = reduced ? "#040507" : "rgba(4, 5, 7, 0.28)"
      ctx.fillRect(0, 0, w, h)

      const px = (pointerRef.current.x - 0.5) * 56
      const py = (pointerRef.current.y - 0.5) * 42
      const cx = w * 0.5 + px * 0.65
      const cy = h * 0.48 + py * 0.65
      const baseR = Math.min(w, h) * 0.58

      // Subtle glowing rift rings
      ctx.save()
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath()
        const r = baseR * (0.28 + i * 0.2) + (reduced ? 0 : Math.sin(time * 0.8 + i) * 8)
        ctx.strokeStyle = i === 2 ? palette.secondary : palette.primary
        ctx.globalAlpha = 0.07 + (3 - i) * 0.025
        ctx.lineWidth = 1
        ctx.ellipse(
          cx + px * 0.1 * i,
          cy + py * 0.1 * i,
          r * 1.18,
          r * 0.72,
          time * 0.06 * (i % 2 === 0 ? -1 : 1),
          0,
          Math.PI * 2,
        )
        ctx.stroke()
      }
      ctx.restore()

      // Orbital rift particles
      for (const p of particles) {
        if (!reduced) {
          p.angle += p.speed * dt * (1.2 - p.radius * 0.5)
          p.twinkle += dt * 2.4
        }
        const rx = baseR * p.radius * 1.38
        const ry = baseR * p.radius * 0.9
        const x = cx + Math.cos(p.angle) * rx + px * (p.depth - 0.6)
        const y = cy + Math.sin(p.angle) * ry + py * (p.depth - 0.6)
        const a = 0.28 + 0.52 * Math.abs(Math.sin(p.twinkle))

        ctx.beginPath()
        ctx.fillStyle = p.useSecondary ? palette.secondary : palette.primary
        ctx.globalAlpha = a
        ctx.arc(x, y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Occasional dimensional fractures
      if (!reduced && Math.random() < 0.045) {
        drawLightning(cx, cy, palette.primary, 0.35 + Math.random() * 0.35, Math.random() * Math.PI * 2)
      }

      // Click shockwaves
      const { waves, sparks } = burstsRef.current
      for (let i = waves.length - 1; i >= 0; i--) {
        const wave = waves[i]
        wave.r += dt * 560
        wave.alpha = Math.max(0, 1 - wave.r / wave.maxR)
        if (wave.alpha <= 0) {
          waves.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.beginPath()
        ctx.arc(wave.x, wave.y, wave.r, 0, Math.PI * 2)
        ctx.strokeStyle = wave.color
        ctx.globalAlpha = wave.alpha * 0.75
        ctx.lineWidth = 2.2 * wave.alpha + 0.5
        ctx.shadowColor = wave.color
        ctx.shadowBlur = 18
        ctx.stroke()
        ctx.restore()
      }

      // Click sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i]
        sp.life += dt
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1)
          continue
        }
        sp.x += sp.vx * dt
        sp.y += sp.vy * dt
        sp.vx *= 0.96
        sp.vy *= 0.96
        const alpha = 1 - sp.life / sp.maxLife
        ctx.save()
        ctx.beginPath()
        ctx.fillStyle = sp.color
        ctx.globalAlpha = alpha
        ctx.shadowColor = sp.color
        ctx.shadowBlur = 8
        ctx.arc(sp.x, sp.y, sp.size * alpha + 0.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      if (!reduced) {
        raf = window.requestAnimationFrame(frame)
      }
    }

    raf = window.requestAnimationFrame(frame)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [])

  const triggerRiftPulse = (clientX: number, clientY: number) => {
    const palette = MODE_META[modeRef.current]
    setPulses((n) => n + 1)

    if (flashRef.current) {
      flashRef.current.style.setProperty("--fx", `${clientX}px`)
      flashRef.current.style.setProperty("--fy", `${clientY}px`)
      flashRef.current.classList.add("is-on")
      window.setTimeout(() => flashRef.current?.classList.remove("is-on"), 90)
    }

    burstsRef.current.waves.push({
      x: clientX,
      y: clientY,
      r: 8,
      maxR: Math.min(window.innerWidth, window.innerHeight) * 0.6,
      alpha: 1,
      color: palette.primary,
    })

    for (let i = 0; i < 28; i++) {
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.25
      const speed = 110 + Math.random() * 290
      burstsRef.current.sparks.push({
        x: clientX,
        y: clientY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.55,
        size: 1.5 + Math.random() * 2.8,
        color: i % 3 === 0 ? palette.secondary : palette.primary,
      })
    }
  }

  const triggerGlitchBurst = () => {
    if (glitchTimerRef.current !== null) window.clearInterval(glitchTimerRef.current)
    setBursting(true)
    const cx = window.innerWidth * 0.5
    const cy = window.innerHeight * 0.45
    triggerRiftPulse(cx, cy)

    let step = 0
    glitchTimerRef.current = window.setInterval(() => {
      step++
      if (step >= 6) {
        if (glitchTimerRef.current !== null) window.clearInterval(glitchTimerRef.current)
        glitchTimerRef.current = null
        setDisplayCode("404")
        setBursting(false)
      } else {
        setDisplayCode(SCRAMBLE_GLYPHS[step % SCRAMBLE_GLYPHS.length])
      }
    }, 55)
  }

  const jumpRandomArena = () => {
    const pick = arenas[Math.floor(Math.random() * arenas.length)]
    if (pick) navigate(`/arenas/${pick.id}`)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerRef.current.x = e.clientX / Math.max(1, window.innerWidth)
    pointerRef.current.y = e.clientY / Math.max(1, window.innerHeight)
    pointerRef.current.active = true
    setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) })
  }

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    triggerRiftPulse(e.clientX, e.clientY)
  }

  const formattedTime = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`

  return (
    <div className="nf" data-mode={mode} onPointerMove={handlePointerMove}>
      <canvas ref={canvasRef} className="nf-canvas" onClick={handleCanvasClick} aria-hidden="true" />
      <div className="nf-atmosphere" aria-hidden="true" />
      <div className="nf-scanlines" aria-hidden="true" />
      <div ref={flashRef} className="nf-flash" aria-hidden="true" />

      <span className="nf-reticle tl" aria-hidden="true" />
      <span className="nf-reticle tr" aria-hidden="true" />
      <span className="nf-reticle bl" aria-hidden="true" />
      <span className="nf-reticle br" aria-hidden="true" />

      <header className="nf-bar">
        <Link to="/" className="nf-brand" aria-label="Back to Tech Odyssey 3.0">
          <img src="/logo.png" alt="" width={40} height={40} />
          <span>UPVISION</span>
        </Link>
        <div className="nf-status-pill" role="status" aria-live="polite">
          <span className="nf-dot" aria-hidden="true" />
          {meta.badge}
        </div>
      </header>

      <main className="nf-stage">
        <div className="nf-core">
          <p className="nf-kicker">Earth-616 // Signal Severed</p>

          <button
            type="button"
            className={`nf-code-btn${bursting ? " is-burst" : ""}`}
            onClick={triggerGlitchBurst}
            aria-label="404 error — click to trigger reality glitch"
            title="Click to fracture the signal"
          >
            <span className="nf-portal-ring" aria-hidden="true" />
            <h1 className="nf-code" data-text={displayCode}>
              {displayCode}
            </h1>
          </button>

          <h2 className="nf-title">{meta.headline}</h2>

          <p className="nf-sub">
            You stepped outside the known multiverse. Click anywhere in the rift to send a pulse, hit the{" "}
            <strong>404</strong> to fracture it, or jump back before Doom seals the exit.
          </p>

          <div className="nf-path" title={pathname}>
            <Radio size={13} aria-hidden="true" />
            <span>MISSING:</span> {pathname}
          </div>

          <div className="nf-actions">
            <Link to="/" className="nf-btn is-primary">
              <ArrowLeft size={15} aria-hidden="true" /> Return to Origin
            </Link>
            <button type="button" className="nf-btn" onClick={jumpRandomArena}>
              <Shuffle size={15} aria-hidden="true" /> Random Arena
            </button>
            <Link to="/faq" className="nf-btn">
              <Compass size={15} aria-hidden="true" /> FAQ
            </Link>
          </div>

          <div className="nf-controls" role="group" aria-label="Reality distortion mode">
            <span className="nf-hint">
              <Sparkles size={11} aria-hidden="true" style={{ verticalAlign: "-1px", marginRight: "0.35rem" }} />
              Shift reality:
            </span>
            {(Object.keys(MODE_META) as RealityMode[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`nf-chip${mode === key ? " is-active" : ""}`}
                onClick={() => {
                  setMode(key)
                  triggerRiftPulse(window.innerWidth * 0.5, window.innerHeight * 0.48)
                }}
                aria-pressed={mode === key}
              >
                {MODE_META[key].label}
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="nf-telemetry">
        <div className="nf-telemetry-group">
          <span>
            POS <strong>{String(coords.x).padStart(4, "0")},{String(coords.y).padStart(4, "0")}</strong>
          </span>
          <span>
            VOID <strong>{formattedTime}</strong>
          </span>
          <span>
            PULSES <strong>{String(pulses).padStart(2, "0")}</strong>
          </span>
        </div>
        <div className="nf-links">
          <Link to="/contact">Report breach</Link>
          <span>TECH ODYSSEY 3.0</span>
        </div>
      </footer>
    </div>
  )
}
