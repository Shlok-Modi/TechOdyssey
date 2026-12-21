import { useEffect, useState } from "react"
import { CalendarDays, Crown, Globe, Hourglass, House, Orbit, Swords, type LucideIcon } from "lucide-react"
import { socialLinks } from "../app/data"

const SECTIONS: [string, string, LucideIcon][] = [
  ["#act-1", "Home", House],
  ["#act-2", "Rift", Orbit],
  ["#act-3", "Arenas", Swords],
  ["#act-4", "Summit", Crown],
  ["#schedule", "Schedule", CalendarDays],
  ["#countdown", "Countdown", Hourglass],
]

const Instagram = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)
const LinkedIn = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.8-1.7-2.8-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" />
  </svg>
)
const SOCIAL_ICONS: Record<string, () => React.ReactElement> = {
  Instagram,
  LinkedIn,
  UpVision: () => <Globe size={20} strokeWidth={1.6} aria-hidden="true" />,
}

export function SocialIcons({ className }: { className: string }) {
  return (
    <ul className={className} aria-label="UpVision on social media">
      {socialLinks.map(([name, href]) => {
        const Icon = SOCIAL_ICONS[name] ?? SOCIAL_ICONS.UpVision
        return (
          <li key={name}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={`${name} (opens in a new tab)`} title={name}>
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/** Techfest-style slim rails: sections on the left, socials on the right, a bottom dock on phones. */
export default function SideNav({ goTo }: { goTo: (id: string) => void }) {
  const [active, setActive] = useState("#act-1")

  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.querySelector(id)).filter(Boolean) as Element[]
    // A section is current while it crosses the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-50% 0px -50% 0px" },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav className="lx-sidenav" aria-label="Festival sections">
        {SECTIONS.map(([id, label, Icon]) => (
          <a
            key={id}
            href={id}
            className="lx-sidenav-item"
            aria-current={active === id ? "location" : undefined}
            onClick={(e) => {
              e.preventDefault()
              goTo(id)
            }}
          >
            <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <SocialIcons className="lx-socialrail" />
    </>
  )
}
