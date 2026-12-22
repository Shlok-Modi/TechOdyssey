import { useEffect, useState, type FormEvent } from "react"
import { Link } from "react-router"
import { ArrowLeft, ArrowUpRight, Check, Copy, Send } from "lucide-react"
import "./arena-page.css"
import "./contact-page.css"
import { socialLinks } from "../app/data"
import { EVENT_DATE_LABEL } from "../config/event"

const CONTACT_EMAIL = "upvision@nitdelhi.ac.in"

const TOPICS = [
  "General enquiry",
  "Events & rules",
  "Registration",
  "Sponsorship & partnerships",
  "Speaker enquiry",
  "Other",
]

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [topic, setTopic] = useState(TOPICS[0])
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add("ap-root")
    window.scrollTo(0, 0)
    const prev = document.title
    document.title = "Contact · Tech Odyssey 3.0"
    return () => {
      document.documentElement.classList.remove("ap-root")
      document.title = prev
    }
  }, [])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = `Tech Odyssey 3.0 · ${topic} — ${name.trim()}`
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Topic: ${topic}`,
      "",
      message.trim(),
    ].join("\n")

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setSent(true)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="ap ct" style={{ "--rim": "#00ff66" } as React.CSSProperties}>
      <header className="ap-bar">
        <Link to="/" className="ap-brand" aria-label="Back to Tech Odyssey 3.0">
          <img src="/logo.png" alt="" width={40} height={40} />
          <span>UPVISION</span>
        </Link>
        <Link to="/" className="ap-back">
          <ArrowLeft size={15} aria-hidden="true" /> Home
        </Link>
      </header>

      <section className="ap-hero">
        <div className="ap-hero-fade" aria-hidden="true" />
        <div className="ap-hero-copy ct-hero-copy">
          <p className="ap-kicker">TECH ODYSSEY 3.0 · COMMS</p>
          <h1>Contact us</h1>
          <p className="ap-lead">
            Questions about arenas, registration, sponsorships, or campus logistics? Reach out to the UpVision
            organizing team at NIT Delhi.
          </p>
        </div>
      </section>

      <main className="ap-main">
        <div className="ap-grid">
          <article>
            <h2 className="ap-h">Send a transmission</h2>
            <p className="ap-note">
              Submitting this form opens your email client with a pre-filled draft to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="ct-email-link">
                {CONTACT_EMAIL}
              </a>
              .
            </p>

            <form className="ct-form" onSubmit={handleSubmit}>
              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ct-name">Name</label>
                  <input
                    id="ct-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (sent) setSent(false)
                    }}
                  />
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-email">Email</label>
                  <input
                    id="ct-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (sent) setSent(false)
                    }}
                  />
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="ct-topic">Topic</label>
                <select
                  id="ct-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => {
                    setTopic(e.target.value)
                    if (sent) setSent(false)
                  }}
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ct-field">
                <label htmlFor="ct-message">Message</label>
                <textarea
                  id="ct-message"
                  name="message"
                  required
                  placeholder="Tell us what you need help with..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (sent) setSent(false)
                  }}
                />
              </div>

              <div className="ct-actions">
                <button type="submit" className="ct-submit">
                  Open email draft <Send size={15} aria-hidden="true" />
                </button>
              </div>

              {sent && (
                <p className="ct-feedback" role="status">
                  <Check size={17} aria-hidden="true" />
                  <span>
                    Your email draft has been prepared for <strong>{CONTACT_EMAIL}</strong>. If your email app didn&rsquo;t
                    open, copy the address on the right and send us your message directly.
                  </span>
                </p>
              )}
            </form>
          </article>

          <aside className="ap-card" aria-label="Direct contact channels">
            <dl>
              <div>
                <dt>Email</dt>
                <dd className="ct-email-row">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="ct-email-link">
                    {CONTACT_EMAIL}
                  </a>
                  <button type="button" className="ct-copy" onClick={copyEmail}>
                    {copied ? (
                      <>
                        <Check size={12} aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" /> Copy
                      </>
                    )}
                  </button>
                </dd>
              </div>
              <div>
                <dt>Organized by</dt>
                <dd>UpVision · Technical Society</dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>National Institute of Technology Delhi</dd>
              </div>
              <div>
                <dt>Festival begins</dt>
                <dd>{EVENT_DATE_LABEL}</dd>
              </div>
              <div>
                <dt>Social channels</dt>
                <dd>
                  <div className="ct-socials">
                    {socialLinks.map(([label, href]) => (
                      <a key={label} href={href} target="_blank" rel="noreferrer">
                        {label} <ArrowUpRight size={13} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ))}
                  </div>
                </dd>
              </div>
            </dl>

            <a href={`mailto:${CONTACT_EMAIL}`} className="ap-cta">
              Email UpVision <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Link to="/faq" className="ap-cta ct-faq-cta">
              Browse FAQ
            </Link>
          </aside>
        </div>
      </main>
    </div>
  )
}
