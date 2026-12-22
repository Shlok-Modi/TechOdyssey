/** Tentative festival programme (source: "tentative timeline" document). */
export type ScheduleEvent = {
  name: string
  time?: string
  description: string
  tag?: string
}

export type ScheduleDay = { day: number; weekday: string; theme: string; events: ScheduleEvent[] }

export const FESTIVAL_OVERVIEW =
  "Tech Odyssey 3.0 brings together students, industry professionals, and academicians to celebrate innovation, technology, and collaboration. Across six days, a mix of technical and non-technical events is designed to enhance learning, showcase talent, and foster creativity."

export const schedule: ScheduleDay[] = [
  {
    day: 1,
    weekday: "Wednesday",
    theme: "The Opening",
    events: [
      {
        name: "Inauguration Ceremony",
        time: "4:30 PM – 6:00 PM",
        description:
          "Opening of the fest with a welcome address by the Director, dignitaries, and faculty members, followed by the Lamp Lighting Ceremony.",
      },
      {
        name: "Guest Speaker Session",
        time: "6:00 PM – 8:00 PM",
        tag: "To be confirmed",
        description: "A talk by an eminent guest speaker on technology, innovation, and the future of tech.",
      },
    ],
  },
  {
    day: 2,
    weekday: "Thursday",
    theme: "Logic & Play",
    events: [
      {
        name: "ICPC-Based Coding Competition",
        time: "6:00 PM – 10:00 PM",
        description:
          "A competitive programming contest that sharpens problem-solving, logical thinking, coding skills, and teamwork.",
      },
      {
        name: "Tech Charades",
        time: "6:00 PM – 8:00 PM",
        description:
          "An interactive technical guessing game: act out or describe tech terms, concepts, programming languages, and gadgets without naming them.",
      },
    ],
  },
  {
    day: 3,
    weekday: "Friday",
    theme: "Pitch & Perform",
    events: [
      {
        name: "Brainstorm Bazaar: Mini Shark Tank",
        time: "6:00 PM – 9:30 PM",
        description:
          "A startup pitching event where teams build creative business ideas by combining random tech domains with real-life problem fields.",
      },
      {
        name: "Tech Got Latent",
        time: "6:00 PM – 8:00 PM",
        tag: "Mini event",
        description:
          "Perform any tech-themed act in 1 minute 30 seconds: poetry, stand-up, a roast of your own branch, storytelling, or parody. Score yourself from 1 to 10 first; match the judges’ average exactly to win.",
      },
    ],
  },
  {
    day: 4,
    weekday: "Saturday",
    theme: "Markets & Midnight",
    events: [
      {
        name: "Stock Trading Simulation",
        time: "9:30 AM – 2:30 PM",
        description:
          "Trade virtual stocks with simulated money while reading market trends and price swings. The highest portfolio value wins.",
      },
      {
        name: "Treasure Hunt",
        time: "2:00 PM – 6:00 PM",
        description: "A technology-themed campus treasure hunt combining riddles, logic, and exploration.",
      },
      {
        name: "Inter-Branch Hackathon",
        time: "Starts 10:00 PM",
        tag: "12 hours · overnight",
        description: "A 12-hour overnight hackathon where branches build innovative solutions around a given theme.",
      },
    ],
  },
  {
    day: 5,
    weekday: "Sunday",
    theme: "Build & Break",
    events: [
      {
        name: "Hackathon with HackIndia",
        tag: "24 hours",
        description: "A 24-hour hackathon where participants build innovative solutions around a given theme.",
      },
      {
        name: "CTF Workshop",
        time: "10:00 AM – 12:00 PM",
        description: "A Capture the Flag workshop for students and beginners curious to learn and explore cybersecurity.",
      },
      {
        name: "CTF-Based Game",
        time: "1:30 PM – 3:30 PM",
        description: "Put the workshop to the test: solve cybersecurity challenges and capture flags against the clock.",
      },
      {
        name: "Tech Courtroom: Guilty or Not?",
        time: "3:30 PM – 5:00 PM",
        description:
          "A debate where two teams argue opposite sides of a tech topic, such as whether AI is destroying creativity. After preparation, arguments, and rebuttals, judges decide on logic, confidence, and presentation.",
      },
      {
        name: "Meme Machine",
        time: "5:00 PM – 7:00 PM",
        description:
          "Turn a tech situation into the funniest meme within the time limit using Canva or free AI tools. Memes go up on the projector for judges and the audience to vote.",
      },
      {
        name: "Phish or Legit?",
        time: "7:00 PM – 9:00 PM",
        description:
          "Spot which emails, websites, messages, and login pages are genuine and which are phishing, calling out fake links, spelling errors, and misleading domains. Highest accuracy wins.",
      },
      {
        name: "Gaming (E-sports)",
        tag: "To be confirmed",
        description: "A competitive e-sports gaming tournament.",
      },
    ],
  },
  {
    day: 6,
    weekday: "Monday",
    theme: "The Crowning",
    events: [
      {
        name: "Prize Distribution & Closing Ceremony",
        description:
          "Felicitation of winners followed by closing remarks from faculty and coordinators. Ends with a special dinner.",
      },
      {
        name: "Mini Concert",
        description:
          "An electrifying live music session bringing the campus together to celebrate the grand finale of Tech Odyssey 3.0.",
      },
      {
        name: "DJ Night",
        description:
          "Close out the festival on the dance floor with high-energy beats, lights, and an unforgettable finale night.",
      },
    ],
  },
]
