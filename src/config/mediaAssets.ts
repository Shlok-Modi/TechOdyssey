/**
 * TECH ODYSSEY — MEDIA MANIFEST
 * ------------------------------------------------------------------
 * Every video, still, and slide used by the landing page is declared
 * here. Swap any `src` for a direct URL or a path inside /public.
 *
 * HOW TO PLUG IN YOUR ASSET LINK
 * 1. Recommended: download the clips/stills/slides from your Drive
 *    folder into `public/media/...` and reference them as
 *    "/media/your-file.mp4". Local files are fastest and always
 *    work as WebGL textures.
 * 2. Remote URLs must be *direct* file URLs (ending in .mp4/.webm/
 *    .jpg/.png/.webp) served with CORS headers
 *    (`Access-Control-Allow-Origin: *`) — e.g. Cloudinary, Vercel
 *    Blob, S3/CloudFront, Bunny CDN. Google Drive "share" links are
 *    HTML pages, and Drive does not send CORS headers, so WebGL will
 *    reject them as textures.
 * 3. Videos: prefer H.264 MP4, 1080p or lower, 4–12 Mbps, < 15 MB,
 *    with no audio track (they always play muted). Stills/slides:
 *    ≤ 2048px on the long edge, JPG/WebP.
 *
 * The preloader reads this manifest, so anything listed here is
 * fetched (and counted in the 0–100% boot sequence) before the scroll
 * journey unlocks.
 */

export type MediaKind = "video" | "image"

export type MediaItem = {
  id: string
  kind: MediaKind
  src: string
  /** Optional lighter file served to phones / narrow viewports. */
  srcMobile?: string
  /** Still frame shown before a video is ready and in reduced-motion mode. */
  poster?: string
  title: string
  caption: string
}

import { arenas } from "./arenas"

const D = "/media/doom"

export const mediaAssets = {
  /**
   * ACT I prologue — scroll-scrubbed opening clip (Doom's descent).
   * Encode with every frame as a keyframe (`-g 1`) so scrubbing is smooth.
   */
  prologue: {
    src: `${D}/doom-prologue.mp4?v=3`,
    srcMobile: `${D}/doom-prologue-mobile.mp4?v=3`,
    posterFirst: `${D}/doom-prologue-first.webp?v=3`,
    posterLast: `${D}/doom-prologue-last.jpg?v=3`,
  },

  /** ACT I → II — green gauntlet shot, scroll-scrubbed between prologue and rift. */
  hero: {
    src: `${D}/gauntlet.mp4?v=3`,
    srcMobile: `${D}/gauntlet-mobile.mp4?v=3`,
  },

  /** ACT II → IV — Doom vs Thor, scroll-scrubbed behind the rift, arenas, and summit. */
  riftClash: {
    src: `${D}/rift-clash.mp4`,
    srcMobile: `${D}/rift-clash-mobile.mp4?v=2`,
    poster: `${D}/rift-clash-poster.jpg`,
  },

  /**
   * Doom throne clip — loading screen, page-transition veil, and the
   * countdown section at the bottom of the landing page.
   */
  throne: {
    /** 1080p60 graded master (desktop) */
    src: `${D}/doom-throne.mp4?v=2`,
    /** 720p30 graded version for phones / narrow viewports */
    srcMobile: `${D}/doom-throne-mobile.mp4?v=2`,
    poster: `${D}/doom-throne-poster.jpg?v=2`,
  },

  /** Still used by the reduced-motion fallback. */
  fallback: `${D}/doom-mask.jpg`,
}

/** True on phones / narrow viewports — used only when the device asks to save data. */
export function isCompact() {
  return typeof matchMedia !== "undefined" && matchMedia("(max-width: 820px)").matches
}

/** True only when the browser signals Data Saver or a slow cellular link (2G/3G). */
function isConstrainedNetwork() {
  if (typeof navigator === "undefined") return false
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  if (!conn) return false
  return Boolean(conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g" || conn.effectiveType === "3g")
}

/**
 * Resolves the file to load for a manifest item.
 * Modern phones have 2x–3x high-DPI screens, so we serve the full graded master by default
 * and only fall back to the smaller mobile transcodes on Data Saver / slow networks.
 */
export function mediaSrc(item: { src: string; srcMobile?: string }) {
  return isCompact() && isConstrainedNetwork() && item.srcMobile ? item.srcMobile : item.src
}

/** Picks the throne clip resolution for the current viewport. */
export function throneSrc() {
  return mediaSrc(mediaAssets.throne)
}

/** Stills warmed (downloaded and decoded) by the preloader. */
export function imageSources(): string[] {
  return [
    ...new Set([
      ...arenas.map((a) => a.image),
      mediaAssets.throne.poster,
      mediaAssets.prologue.posterFirst,
      mediaAssets.riftClash.poster,
    ]),
  ]
}
