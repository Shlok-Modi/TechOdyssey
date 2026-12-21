import { imageSources, mediaAssets, mediaSrc } from "../config/mediaAssets"

/**
 * Scroll-scrubbed clips are fetched whole into memory (blob URLs) during the
 * preloader, so every scroll position can seek instantly without waiting on
 * network range requests. That is what keeps the clips locked to the scroll.
 */
const clips = {
  prologue: () => mediaSrc(mediaAssets.prologue),
  gauntlet: () => mediaSrc(mediaAssets.hero),
  rift: () => mediaSrc(mediaAssets.riftClash),
}
type Clip = keyof typeof clips
const urls: Partial<Record<Clip, string>> = {}

/** Blob URL once preloaded, otherwise the network URL. */
export function clipUrl(name: Clip) {
  return urls[name] ?? clips[name]()
}

const TIMEOUT = 30000

function loadClip(name: Clip) {
  if (urls[name]) return Promise.resolve()
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT)
  return fetch(clips[name](), { signal: controller.signal })
    .then((r) => (r.ok ? r.blob() : Promise.reject()))
    .then((blob) => {
      urls[name] = URL.createObjectURL(blob)
    })
    .catch(() => undefined)
    .finally(() => clearTimeout(timer))
}

function warmImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image()
    const timer = setTimeout(resolve, 12000)
    image.onload = image.onerror = () => {
      clearTimeout(timer)
      // decode off the main thread so the first scroll into a section never stutters
      image.decode?.().catch(() => undefined).finally(resolve) ?? resolve()
    }
    image.src = src
  })
}

/** Loads every asset the scroll journey needs, reporting progress 0 → 1. */
export async function preloadAll(onProgress: (progress: number, label: string) => void, { motion }: { motion: boolean }) {
  const jobs: { label: string; run: () => Promise<void> }[] = [
    { label: "TYPEFACES", run: () => document.fonts?.ready.then(() => undefined) ?? Promise.resolve() },
    ...imageSources().map((src) => ({ label: `SLIDE ${src.split("/").pop()}`, run: () => warmImage(src) })),
  ]
  if (motion) {
    jobs.push(
      { label: "PROLOGUE SEQUENCE", run: () => loadClip("prologue") },
      { label: "GAUNTLET SEQUENCE", run: () => loadClip("gauntlet") },
      { label: "RIFT SEQUENCE", run: () => loadClip("rift") },
    )
  }
  let complete = 0
  await Promise.all(
    jobs.map((job) =>
      job.run().then(() => {
        complete += 1
        onProgress(complete / jobs.length, job.label)
      }),
    ),
  )
}
