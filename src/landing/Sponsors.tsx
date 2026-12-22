import { Link } from "react-router"
import { ArrowUpRight, Mail } from "lucide-react"

const SPONSOR_MAIL =
  "mailto:upvision@nitdelhi.ac.in?subject=Tech%20Odyssey%203.0%20%E2%80%94%20Sponsorship%20Enquiry"

/**
 * Sponsorship callout above the countdown.
 * When partners are finalized, replace the copy/CTA below with the "Our Sponsors" logo grid.
 */
export default function Sponsors() {
  return (
    <section id="sponsors" className="lx-sponsors" aria-labelledby="lx-sponsors-title">
      <div className="lx-sponsors-inner">
        <div className="lx-sponsors-copy">
          <p className="lx-label">PARTNERSHIPS // TECH ODYSSEY 3.0</p>
          <h2 id="lx-sponsors-title">Open for Sponsorship</h2>
          <p>
            Partner with UpVision at NIT Delhi — put your brand in front of builders, developers, and innovators across
            six days of competitions, hackathons, and flagship nights.
          </p>
        </div>

        <div className="lx-sponsors-actions">
          <Link to="/contact" className="lx-sponsors-cta" data-cursor="init">
            <span>Contact us</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <a href={SPONSOR_MAIL} className="lx-sponsors-mail">
            <Mail size={15} aria-hidden="true" />
            <span>upvision@nitdelhi.ac.in</span>
          </a>
        </div>
      </div>
    </section>
  )
}
