import { useEffect, useRef } from "react"
import gsap from "gsap"

const LABELS: Record<string, string> = { view: "VIEW", drag: "DRAG", init: "INITIALIZE" }

/** Magnetic HUD cursor with contextual VIEW / DRAG / INITIALIZE states. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return
    document.documentElement.classList.add("lx-has-cursor")
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }
    const ringPos = { ...pos }
    let magnet: HTMLElement | null = null
    let state = ""

    const setState = (next: string) => {
      if (next === state) return
      state = next
      ring.current?.setAttribute("data-state", next)
      if (label.current) label.current.textContent = LABELS[next] ?? ""
    }

    const move = (event: PointerEvent) => {
      pos.x = event.clientX
      pos.y = event.clientY
      const target = event.target as HTMLElement | null
      const ctx = target?.closest<HTMLElement>("[data-cursor]")
      setState(ctx?.dataset.cursor ?? (target?.closest("a,button") ? "link" : ""))

      const m = target?.closest<HTMLElement>("[data-magnetic]") ?? null
      if (magnet && magnet !== m) gsap.to(magnet, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" })
      magnet = m
      if (magnet) {
        const r = magnet.getBoundingClientRect()
        const dx = event.clientX - (r.left + r.width / 2)
        const dy = event.clientY - (r.top + r.height / 2)
        gsap.to(magnet, { x: dx * 0.32, y: dy * 0.45, duration: 0.5, ease: "power3.out" })
      }
    }
    const leave = () => setState("hidden")
    const down = () => ring.current?.classList.add("is-down")
    const up = () => ring.current?.classList.remove("is-down")

    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18
      ringPos.y += (pos.y - ringPos.y) * 0.18
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
    }
    gsap.ticker.add(tick)
    addEventListener("pointermove", move, { passive: true })
    document.addEventListener("pointerleave", leave)
    addEventListener("pointerdown", down)
    addEventListener("pointerup", up)
    return () => {
      gsap.ticker.remove(tick)
      removeEventListener("pointermove", move)
      document.removeEventListener("pointerleave", leave)
      removeEventListener("pointerdown", down)
      removeEventListener("pointerup", up)
      document.documentElement.classList.remove("lx-has-cursor")
    }
  }, [])

  return (
    <div className="lx-cursor" aria-hidden="true">
      <div ref={ring} className="lx-cursor-ring">
        <span ref={label} />
      </div>
      <div ref={dot} className="lx-cursor-dot" />
    </div>
  )
}
