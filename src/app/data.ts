export const missions = [
  {
    id: "hackathon",
    code: "M-001",
    name: "12-Hour Hackathon",
    alias: "THE GENESIS PROTOCOL",
    category: "Development",
    color: "#98e4a4",
    image: "architect",
    points: "200",
    team: "4 members · At least 1 woman",
    duration: "12 hours",
    description:
      "An idea is just a possibility. Build it into a new reality. Assemble your team, choose your challenge, and engineer a working solution before the clock runs out.",
    objective:
      "Build and demonstrate a working prototype for the announced problem statement. Your solution is evaluated for originality, technical execution, impact, and presentation.",
    form: "https://forms.gle/Zj785DGotSsTa8A19",
  },
  {
    id: "quiz",
    code: "M-002",
    name: "KBC Tech Quiz",
    alias: "THE KNOWLEDGE NEXUS",
    category: "Intelligence",
    color: "#87baf2",
    image: "throne",
    points: "Trophy",
    team: "Individual prelims · Branch finals",
    duration: "Multiple rounds",
    description:
      "Some battles are won before the first move. Navigate rapid-fire rounds, tactical lifelines, and a high-stakes showdown of technical intelligence.",
    objective:
      "Qualify through the individual preliminary round, then represent your branch in buzzer rounds and the grand finale. Accuracy, speed, and teamwork make the difference.",
    form: "https://forms.gle/sUSf7gcz1WCX4uVw9",
  },
  {
    id: "pitch",
    code: "M-003",
    name: "Mini Shark Tank",
    alias: "THE VENTURE INITIATIVE",
    category: "Innovation",
    color: "#d5b779",
    image: "citadel",
    points: "150",
    team: "2 members",
    duration: "5-minute pitch + Q&A",
    description:
      "Every world-changing invention begins with a wild idea. Pitch yours to the council, face your secret X-Factor, and turn possibility into conviction.",
    objective:
      "Prepare a 3–5 slide deck that addresses the assigned theme. Present a viable, original idea and answer the panel’s questions. A secret X-Factor can earn bonus points.",
    form: "https://forms.gle/ftt5BGWgahKbfGjK7",
  },
  {
    id: "design",
    code: "M-004",
    name: "Worst UI/UX",
    alias: "THE CHAOS DIMENSION",
    category: "Design",
    color: "#dd7f87",
    image: "rift",
    points: "150",
    team: "Individual · Open to all colleges",
    duration: "Online submission",
    description:
      "Break every rule. Then break the rules you just invented. Design an interface so spectacularly wrong that it becomes impossibly brilliant.",
    objective:
      "Create an intentionally chaotic interface in Figma, React, or Flutter, and submit a 20-second screen recording. Originality, humor, and purposeful design anti-patterns are key.",
    form: "https://forms.gle/8RzxL3CuFL5NVz9y6",
  },
  {
    id: "hunt",
    code: "M-005",
    name: "The Hidden Code",
    alias: "THE CIPHER RUN",
    category: "Intelligence",
    color: "#a9a0f3",
    image: "guardian",
    points: "150",
    team: "3–4 members · First 25 teams",
    duration: "Campus-wide mission",
    description:
      "The next coordinate is encrypted. Follow the trail through campus, decode the impossible, and unlock the truth hidden in plain sight.",
    objective:
      "Scan the QR clue, solve the location riddle, find the volunteer, and combine your technical answer with the volunteer’s suffix to unlock the next encrypted checkpoint.",
    form: "https://forms.gle/4hUpDbZqg9mBGUWq5",
  },
]

export const workshops = [
  {
    id: "fullstack",
    number: "01",
    tag: "SYSTEMS ENGINEERING",
    title: "Build a new reality.",
    subtitle: "Full-stack & system architecture",
    icon: "code",
    color: "#98e4a4",
    topics: [
      "Modern application architecture",
      "APIs, databases & real-time systems",
      "Deployment and scaling",
    ],
    description:
      "Go from a blank terminal to a connected, deployable product. A hands-on training lab in building software that stands up to the real world.",
  },
  {
    id: "ai",
    number: "02",
    tag: "ARTIFICIAL INTELLIGENCE",
    title: "Beyond human limits.",
    subtitle: "AI, LLMs & autonomous agents",
    icon: "brain",
    color: "#87baf2",
    topics: [
      "LLM integration & structured outputs",
      "Vector search and RAG workflows",
      "Multi-agent prototyping",
    ],
    description:
      "Engineer intelligent systems, not just prompts. Explore the building blocks of practical AI and turn an ambitious idea into a working prototype.",
  },
  {
    id: "cloud",
    number: "03",
    tag: "CLOUD & DEVOPS",
    title: "Scale the impossible.",
    subtitle: "Cloud infrastructure & containers",
    icon: "cloud",
    color: "#d5b779",
    topics: [
      "Docker and container workflows",
      "CI/CD automation pipelines",
      "Cloud deployment & observability",
    ],
    description:
      "Learn what happens after your code works on your machine. Build a reliable path from local development to production-ready infrastructure.",
  },
  {
    id: "designlab",
    number: "04",
    tag: "DESIGN ENGINEERING",
    title: "Give ideas a dimension.",
    subtitle: "UI/UX engineering & design systems",
    icon: "layers",
    color: "#c3a1ea",
    topics: [
      "Component systems & design tokens",
      "Interaction design and prototyping",
      "Figma-to-code workflows",
    ],
    description:
      "Bridge intuition and engineering. Create coherent interfaces, purposeful interactions, and systems that make great design repeatable.",
  },
]

export const timeline = [
  [
    {
      time: "10:00",
      title: "The opening transmission",
      type: "CEREMONY",
      venue: "Main Auditorium",
      note: "Welcome, championship briefing, and the first reveal.",
    },
    {
      time: "11:00",
      title: "Full-stack training lab",
      type: "WORKSHOP",
      venue: "Technology Lab",
      note: "Build the foundations of your next big idea.",
    },
    {
      time: "14:00",
      title: "KBC Tech Quiz · Prelims",
      type: "COMPETITION",
      venue: "Seminar Hall",
      note: "Individual qualifiers. Every answer counts.",
    },
    {
      time: "15:00",
      title: "AI & autonomous systems",
      type: "WORKSHOP",
      venue: "Technology Lab",
      note: "An introduction to intelligent engineering.",
    },
  ],
  [
    {
      time: "08:00",
      title: "The Genesis Protocol begins",
      type: "HACKATHON",
      venue: "Innovation Lab",
      note: "Twelve hours. One problem. Infinite possibilities.",
    },
    {
      time: "10:00",
      title: "Cloud & DevOps training",
      type: "WORKSHOP",
      venue: "Technology Lab",
      note: "Containers, pipelines, and resilient systems.",
    },
    {
      time: "13:00",
      title: "Design engineering lab",
      type: "WORKSHOP",
      venue: "Design Studio",
      note: "From concept to a working interaction.",
    },
    {
      time: "14:00",
      title: "The Hidden Code",
      type: "TREASURE HUNT",
      venue: "Across Campus",
      note: "Follow the signal. Unlock the next dimension.",
    },
    {
      time: "20:00",
      title: "Hackathon final deployment",
      type: "DEADLINE",
      venue: "Innovation Lab",
      note: "Ship your prototype and prepare for evaluation.",
    },
  ],
  [
    {
      time: "09:00",
      title: "Mini Shark Tank · Finals",
      type: "PITCHING",
      venue: "Conference Room",
      note: "Pitch the idea that could change everything.",
    },
    {
      time: "11:30",
      title: "KBC Tech Quiz · Grand Finale",
      type: "COMPETITION",
      venue: "Main Auditorium",
      note: "The final test of branch intelligence.",
    },
    {
      time: "17:30",
      title: "The final convergence",
      type: "VALEDICTORY",
      venue: "Main Auditorium",
      note: "Celebrate the builders. Crown the champion branch.",
    },
  ],
]

export const socialLinks = [
  ["Instagram", "https://www.instagram.com/upvision_nitdelhi/"],
  ["LinkedIn", "https://www.linkedin.com/company/upvision-nitd/"],
  ["UpVision", "https://upvisionnitdelhi.netlify.app/"],
]
