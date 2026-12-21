import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router"
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Volume2,
  VolumeX,
} from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Mark } from "./ui"
import { socialLinks } from "./data"

gsap.registerPlugin(ScrollTrigger)
const Portal = lazy(() => import("./Portal"))
const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Events", "/events"],
  ["Workshops", "/workshops"],
  ["Speakers", "/speakers"],
  ["Schedule", "/schedule"],
]

class PortalBoundary extends Component<{ children: ReactNode }, {
  failed: boolean
}> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function PortalEnvironment() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(true)
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    )
    if (host.current) observer.observe(host.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const test = document.createElement("canvas")
    const supported = Boolean(test.getContext("webgl2"))
    const update = () => setEnabled(supported && !motion.matches)
    update()
    motion.addEventListener("change", update)
    return () => motion.removeEventListener("change", update)
  }, [])
  return (
    <div
      ref={host}
      className="portal-environment"
      data-visible={visible}
      aria-hidden="true"
    >
      <div className="portal-halo" />
      <div className="portal-orbit orbit-one" />
      <div className="portal-orbit orbit-two" />
      <div className="portal-orbit orbit-three" />
      {enabled && (
        <div className="portal-canvas">
          <PortalBoundary>
            <Suspense fallback={null}>
              <Portal active={visible} />
            </Suspense>
          </PortalBoundary>
        </div>
      )}
      <span className="portal-cross cross-one">+</span>
      <span className="portal-cross cross-two">+</span>
    </div>
  )
}

function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let active = true
    let complete = 0
    const assets = ["architect", "citadel", "guardian"]
    assets.forEach((asset) => {
      const image = new Image()
      const finish = () => {
        complete++
        if (active) setProgress(Math.round((complete / assets.length) * 100))
      }
      image.onload = finish
      image.onerror = finish
      image.src = `/media/multiverse/${asset}.jpg`
    })
    const timeout = window.setTimeout(() => {
      if (active) setProgress(100)
    }, 4500)
    return () => {
      active = false
      clearTimeout(timeout)
    }
  }, [])
  return (
    <div
      className={`multiverse-loader ${progress === 100 ? "loaded" : ""}`}
      aria-hidden={progress === 100}
      role="status"
    >
      <Mark />
      <span>ESTABLISHING DIMENSIONAL LINK</span>
      <strong>
        {progress}
        <small>%</small>
      </strong>
      <div className="loader-track">
        <i style={{ width: `${progress}%` }} />
      </div>
      <span>TECH ODYSSEY / EARTH–026</span>
    </div>
  )
}

export default function Layout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [sound, setSound] = useState(false)
  const audio = useRef<AudioContext | null>(null)
  const gain = useRef<GainNode | null>(null)
  const page = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
    setMenuOpen(false)
    const title = location.pathname.split("/")[1]
    document.title = `${
      title ? title.charAt(0).toUpperCase() + title.slice(1) + " · " : ""
    }TECH ODYSSEY 2026 — Enter the Multiverse`
    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(".page-content", { opacity: 0, y: 12 }, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power2.out",
        })
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          if (
            location.hash &&
            element.id === decodeURIComponent(location.hash.slice(1))
          )
            return
          gsap.fromTo(element, { opacity: 0, y: 35 }, {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          })
        })
        if (page.current?.querySelector(".hero-visual"))
          gsap.to(".hero-visual", {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          })
      }, page)
      return () => ctx.revert()
    })
    return () => media.revert()
  }, [location.pathname])

  useEffect(() => {
    if (!location.hash) return
    const delay = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 700
    const timer = window.setTimeout(() => {
      document
        .getElementById(decodeURIComponent(location.hash.slice(1)))
        ?.scrollIntoView({ behavior: "instant" })
    }, delay)
    return () => clearTimeout(timer)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false)
        menu.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen])
  useEffect(
    () => () => {
      void audio.current?.close()
    },
    [],
  )

  async function toggleSound() {
    if (!audio.current) {
      const context = new AudioContext()
      const output = context.createGain()
      output.gain.value = 0
      output.connect(context.destination)
      for (const frequency of [55, 82.4, 110]) {
        const oscillator = context.createOscillator()
        oscillator.type = "sine"
        oscillator.frequency.value = frequency
        oscillator.connect(output)
        oscillator.start()
      }
      audio.current = context
      gain.current = output
    }
    await audio.current.resume()
    gain.current?.gain.setTargetAtTime(
      sound ? 0 : 0.018,
      audio.current.currentTime,
      0.7,
    )
    setSound(!sound)
  }

  return (
    <div className="multiverse-app" ref={page}>
      <LoadingScreen />
      <a className="skip-content" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <Link className="site-brand" to="/" aria-label="Tech Odyssey home">
          <Mark />
          <span>
            TECH ODYSSEY
            <small>
              NIT DELHI <b>×</b> UPVISION
            </small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, path]) => (
            <NavLink end={path === "/"} key={path} to={path}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="header-register" to="/register">
            GET ACCESS <ArrowUpRight size={14} />
          </Link>
          <button
            ref={menu}
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>
      <nav
        id="mobile-menu"
        className={`mobile-nav ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        inert={!menuOpen}
      >
        {nav
          .concat([
            ["Sponsors", "/sponsors"],
            ["Get access", "/register"],
          ])
          .map(([label, path]) => (
            <NavLink onClick={() => setMenuOpen(false)} key={path} to={path}>
              {label}
              <ArrowUpRight size={17} />
            </NavLink>
          ))}
      </nav>
      <main id="main" className="page-content" key={location.pathname}>
        <Outlet />
      </main>
      <div
        key={`transition-${location.pathname}`}
        className="route-transition"
        aria-hidden="true"
      />
      <footer className="site-footer">
        <div className="footer-top">
          <Link className="site-brand" to="/">
            <Mark />
            <span>
              TECH ODYSSEY<small>ONE UNIVERSE. INFINITE POSSIBILITIES.</small>
            </span>
          </Link>
          <span className="footer-location">
            <span className="status-pip" /> NIT DELHI, INDIA{" "}
            <small>28.8387° N / 77.1049° E</small>
          </span>
        </div>
        <div className="footer-middle">
          <p>
            An intersection of technology, imagination,
            <br />
            and the extraordinary. Made by UpVision.
          </p>
          <div>
            <Link to="/about">The story</Link>
            <Link to="/events">Missions</Link>
            <Link to="/workshops">Training</Link>
            <Link to="/sponsors">Our allies</Link>
            <a href="mailto:upvision@nitdelhi.ac.in">Contact</a>
          </div>
          <div>
            {socialLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 TECH ODYSSEY · UPVISION, NIT DELHI</span>
          <span>AN ORIGINAL UNIVERSE. AN EXTRAORDINARY EXPERIENCE.</span>
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            BACK TO ORIGIN <ArrowDown className="rotate-180" size={12} />
          </button>
        </div>
      </footer>
      <button
        className={`sound-toggle ${sound ? "on" : ""}`}
        onClick={() => void toggleSound()}
        aria-label={sound ? "Mute ambient sound" : "Enable ambient sound"}
        aria-pressed={sound}
      >
        {sound ? <Volume2 size={14} /> : <VolumeX size={14} />}
        <span>SOUND {sound ? "ON" : "OFF"}</span>
      </button>
    </div>
  )
}
