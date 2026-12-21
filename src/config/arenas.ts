/**
 * Competition arenas (Act III), in festival order.
 * Source: "tentative timeline" document. `form` is a Google Form link; leave it
 * empty until registration opens and the card shows "Registration opens soon".
 */
export type Arena = {
  id: string
  name: string
  alias: string
  category: string
  /** When it happens, shown on the card */
  when: string
  team: string
  description: string
  form: string
  image: string
  rim: string
  /** Optional extra bullet points for the detail page (rules, eligibility, prizes…). Add when finalised. */
  details?: string[]
}

const D = "/media/doom"
const GREEN = "#00ff66"
const GOLD = "#d4af37"
const CYAN = "#00f0ff"

export const arenas: Arena[] = [
  {
    id: "icpc",
    name: "ICPC Coding Competition",
    alias: "THE ALGORITHM CITADEL",
    category: "Competitive programming",
    when: "Day 2 · 6:00 – 10:00 PM",
    team: "Team format TBA",
    description:
      "An ICPC-style contest that sharpens problem-solving, logical thinking, coding skill, and teamwork under the clock.",
    form: "",
    image: `${D}/cards/cover-icpc.webp`,
    rim: CYAN,
  },
  {
    id: "charades",
    name: "Tech Charades",
    alias: "THE SILENT CIPHER",
    category: "Fun",
    when: "Day 2 · 6:00 – 8:00 PM",
    team: "Team format TBA",
    description:
      "Act out or describe tech terms, programming languages, concepts, and gadgets without ever saying their names.",
    form: "",
    image: `${D}/cards/cover-charades.webp`,
    rim: GOLD,
  },
  {
    id: "pitch",
    name: "Brainstorm Bazaar: Mini Shark Tank",
    alias: "THE VENTURE INITIATIVE",
    category: "Startup pitch",
    when: "Day 3 · 6:00 – 9:30 PM",
    team: "2 members",
    description:
      "Fuse a random tech domain with a real-life problem, build a business idea around it, and pitch it to the sharks.",
    form: "https://forms.gle/ftt5BGWgahKbfGjK7",
    image: `${D}/cards/cover-pitch.webp`,
    rim: GREEN,
  },
  {
    id: "latent",
    name: "Tech Got Latent",
    alias: "THE 90-SECOND STAGE",
    category: "Performance",
    when: "Day 3 · 6:00 – 8:00 PM",
    team: "Solo",
    description:
      "Ninety seconds for a tech-themed act: poetry, stand-up, a roast of your branch, or parody. Score yourself first — match the judges’ average to win.",
    form: "",
    image: `${D}/cards/cover-latent.webp`,
    rim: GOLD,
  },
  {
    id: "stocks",
    name: "Stock Trading Simulation",
    alias: "THE LATVERIAN EXCHANGE",
    category: "Finance",
    when: "Day 4 · 9:30 AM – 2:30 PM",
    team: "Solo",
    description:
      "Trade virtual stocks with simulated money, read the market’s swings, and finish with the highest portfolio value.",
    form: "",
    image: `${D}/cards/cover-stocks.webp`,
    rim: CYAN,
  },
  {
    id: "hunt",
    name: "Treasure Hunt",
    alias: "THE CIPHER RUN",
    category: "Riddles & logic",
    when: "Day 4 · 2:00 – 6:00 PM",
    team: "3–4 members · First 25 teams",
    description:
      "A tech-themed hunt across campus: crack riddles, decode clues, and race through every checkpoint first.",
    form: "https://forms.gle/4hUpDbZqg9mBGUWq5",
    image: `${D}/cards/cover-hunt.webp`,
    rim: GOLD,
  },
  {
    id: "hackathon",
    name: "Inter-Branch Hackathon",
    alias: "THE GENESIS PROTOCOL",
    category: "Development",
    when: "Day 4 · from 10:00 PM · 12 hours",
    team: "4 members · At least 1 woman",
    description:
      "A 12-hour overnight build. Take the announced theme and ship a working solution for your branch before dawn.",
    form: "https://forms.gle/Zj785DGotSsTa8A19",
    image: `${D}/cards/cover-hackathon.webp`,
    rim: GREEN,
  },
  {
    id: "hackindia",
    name: "Hackathon with HackIndia",
    alias: "THE 24-HOUR FORGE",
    category: "Development",
    when: "Day 5 · 24 hours",
    team: "Team format TBA",
    description: "A 24-hour hackathon with HackIndia: build an innovative solution around the given theme.",
    form: "",
    image: `${D}/cards/cover-hackindia.webp`,
    rim: CYAN,
  },
  {
    id: "ctf",
    name: "CTF Challenge",
    alias: "THE VAULT BREACH",
    category: "Cybersecurity",
    when: "Day 5 · 1:30 – 3:30 PM",
    team: "Team format TBA",
    description:
      "Capture the Flag: solve cybersecurity challenges and grab the flags first. A beginner CTF workshop runs 10 AM – 12 PM.",
    form: "",
    image: `${D}/cards/cover-ctf.webp`,
    rim: GREEN,
  },
  {
    id: "courtroom",
    name: "Tech Courtroom: Guilty or Not?",
    alias: "THE TRIBUNAL",
    category: "Debate",
    when: "Day 5 · 3:30 – 5:00 PM",
    team: "Teams",
    description:
      "Two teams argue opposite sides of a tech question — does AI destroy creativity? Judges rule on logic, confidence, and presentation.",
    form: "",
    image: `${D}/cards/cover-courtroom.webp`,
    rim: GOLD,
  },
  {
    id: "memes",
    name: "Meme Machine",
    alias: "THE CHAOS PRESS",
    category: "Creative",
    when: "Day 5 · 5:00 – 7:00 PM",
    team: "Team format TBA",
    description:
      "Turn a tech situation into the funniest meme in the time limit using Canva or free AI tools. Judges and the crowd vote.",
    form: "",
    image: `${D}/cards/cover-memes.webp`,
    rim: CYAN,
  },
  {
    id: "phish",
    name: "Phish or Legit?",
    alias: "THE DECEPTION PROTOCOL",
    category: "Cybersecurity",
    when: "Day 5 · 7:00 – 9:00 PM",
    team: "Teams",
    description:
      "Emails, sites, messages, and login pages: spot the fakes, call out the red flags. Highest accuracy wins.",
    form: "",
    image: `${D}/cards/cover-phish.webp`,
    rim: GREEN,
  },
  {
    id: "esports",
    name: "Gaming (E-sports)",
    alias: "THE ARENA OF CHAMPIONS",
    category: "E-sports · to be confirmed",
    when: "Day 5 · timing TBA",
    team: "Format TBA",
    description: "A competitive e-sports tournament, subject to confirmation.",
    form: "",
    image: `${D}/cards/cover-esports.webp`,
    rim: GOLD,
  },
]
