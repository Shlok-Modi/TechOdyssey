/**
 * Mutable, render-free journey state. GSAP ScrollTriggers (scrub 1.2)
 * tween the act values; the WebGL scene and HUD read them every frame.
 */
export const journey = {
  /** Act I prologue clip scrub 0 → 1 (precedes a1) */
  intro: 0,
  /** Act progress 0 → 1 */
  a1: 0,
  a2: 0,
  a3: 0,
  a4: 0,
  /** Raw Lenis velocity (px / frame) */
  velocity: 0,
  /** Smoothed, normalized |velocity| 0 → 1 */
  speed: 0,
}

export const clamp = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v))
export const smooth = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Overall journey 0 → 1 */
export const overall = () =>
  (journey.a1 + journey.a2 + journey.a3 + journey.a4) / 4
