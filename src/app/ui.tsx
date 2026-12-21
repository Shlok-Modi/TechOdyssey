import { ArrowUpRight, Crosshair } from "lucide-react"
import { Link } from "react-router"
import type { ReactNode, CSSProperties } from "react"

export function Mark({ small = false }: { small?: boolean }) {
  return (
    <svg
      width={small ? 28 : 37}
      height={small ? 30 : 40}
      viewBox="0 0 40 44"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 2 37 12v20L20 42 3 32V12L20 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="m20 8 11 7v14l-11 7-11-7V15l11-7Z"
        stroke="currentColor"
        strokeWidth=".6"
      />
      <path
        d="M12 16h16M20 16v16M13 23l7 9 7-9"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M20 2v6m0 28v6M3 12l6 3m22 14 6 3" stroke="currentColor" />
    </svg>
  )
}

export function Kicker({
  children,
  number,
}: {
  children: ReactNode
  number?: string
}) {
  return (
    <div className="kicker">
      <span className="status-pip" />
      {children}
      {number && <span className="kicker-number">[ {number} ]</span>}
    </div>
  )
}

export function PageIntro({
  label,
  title,
  accent,
  description,
}: {
  label: string
  title: string
  accent: string
  description: string
}) {
  return (
    <div className="page-intro container-wide" data-reveal>
      <Kicker>{label}</Kicker>
      <h1>
        {title}
        <br />
        <em>{accent}</em>
      </h1>
      <p>{description}</p>
      <span className="intro-coordinate">
        NIT DELHI / EARTH–026 <Crosshair size={15} />
      </span>
    </div>
  )
}

export function ButtonLink({
  to,
  children,
  secondary = false,
  className = "",
}: {
  to: string
  children: ReactNode
  secondary?: boolean
  className?: string
}) {
  return (
    <Link
      className={`action-button ${secondary ? "secondary" : ""} ${className}`}
      to={to}
    >
      <span>{children}</span>
      <ArrowUpRight size={16} />
    </Link>
  )
}

export function SectionHeading({
  label,
  title,
  accent,
  to,
  linkLabel,
}: {
  label: string
  title: string
  accent?: string
  to?: string
  linkLabel?: string
}) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        <Kicker>{label}</Kicker>
        <h2>
          {title} {accent && <em>{accent}</em>}
        </h2>
      </div>
      {to && (
        <Link className="inline-link" to={to}>
          {linkLabel || "Explore the dimension"}
          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  )
}

export function Transmission({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={`transmission-section ${compact ? "compact" : ""}`}
      data-reveal
    >
      <div className="transmission-ring" aria-hidden="true" />
      <div>
        <Kicker>YOUR NEXT CHAPTER STARTS HERE</Kicker>
        <h2>
          DON’T JUST WATCH
          <br />
          THE FUTURE. <em>BUILD IT.</em>
        </h2>
        <p>Find your people. Challenge your limits. Make your mark.</p>
        <ButtonLink to="/register">Join the convergence</ButtonLink>
      </div>
      <span className="transmission-code">
        TRANSMISSION 026 / OPEN TO THE EXTRAORDINARY
      </span>
    </section>
  )
}

export function AccentStyle(color: string): CSSProperties {
  return { "--accent": color } as CSSProperties
}
