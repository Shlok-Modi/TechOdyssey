import { useEffect, useRef, useState } from "react"
import { useLocation } from "react-router"
import gsap from "gsap"
import { mediaAssets, throneSrc } from "../config/mediaAssets"

/**
 * Doom throne veil shown between route changes. The first load is handled
 * by the landing Preloader, so this only plays on later navigations.
 */
export default function PageTransition() {
  const { pathname } = useLocation()
  const first = useRef(true)
  const veil = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setActive(true)
  }, [pathname])

  useEffect(() => {
    if (!active || !veil.current) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    const tl = gsap
      .timeline({ onComplete: () => setActive(false) })
      .fromTo(veil.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0 : 0.35 })
      .to(veil.current, { autoAlpha: 0, duration: reduced ? 0.2 : 0.6, delay: reduced ? 0.2 : 1.6 })
    return () => void tl.kill()
  }, [active])

  if (!active) return null
  return (
    <div ref={veil} className="lx-veil" role="status" aria-label="Loading">
      <video src={throneSrc()} poster={mediaAssets.throne.poster} autoPlay muted playsInline aria-hidden="true" />
      <p>ENTERING LATVERIA</p>
    </div>
  )
}
