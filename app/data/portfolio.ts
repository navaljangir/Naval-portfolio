export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string[];
  technologies: string[];
  github: string;
  demo: string | null;
  videoUrl: string | null;
  image: string;
}

export const personalInfo = {
  name: "Naval Kishor",
  title: "Full-Stack Software Engineer",
  tagline: "Software engineer who loves debugging and learning by building",
  email: "jangirnaval392003@gmail.com",
  phone: "+91-9697601000",
  location: "Bangalore, India",
  social: {
    github: "https://github.com/navaljangir",
    linkedin: "https://linkedin.com/in/nvl-kishor",
    leetcode: "https://leetcode.com/nvl_kishor",
  },
  about: `I'm Naval. I like understanding how things work, and the best way I've found is to build them and then find out where they break.

I joined Frontpage as an intern, was leading the frontend of a new product within the year, and now work on UPI payments at KreditBee. I pick up new languages and tools by using them on real problems.`,
};

export const skills = {
  backend: ["Go", "Node.js", "Express", "TypeScript", "SQL", "REST APIs"],
  frontend: [
    "React",
    "Next.js",
    "React Router 7 (SSR)",
    "React Query",
    "Zustand",
    "TailwindCSS",
    "Android (NFC)",
  ],
  databases: ["MySQL", "PostgreSQL", "Redis"],
  devops: ["AWS (EKS, SQS, SNS)", "Kubernetes", "Docker", "ProxySQL", "CI/CD", "Cron Jobs"],
  ai: ["RAG", "Embeddings", "OpenAI APIs", "AI Agents", "Model Context Protocol (MCP)"],
};

export const experience = [
  {
    company: "KreditBee",
    badge: null,
    website: "https://www.kreditbee.in",
    role: "Software Engineer, UPI Team (Full-Stack)",
    location: "Bangalore, India",
    period: "January 2026 - Present",
    sections: [
      {
        title: "UPI Payments",
        website: null,
        highlights: [
          "Built UPI Tap & Pay solo, end to end: an Android NFC client that reads the merchant's NFC tag, a Go backend and React web. Cut payment time from 6s to 2–3s and launched as an NPCI partner at Global Fintech Fest 2026.",
          "Raised UPI device-binding success from 51% to 78% across app and backend. Integrated Silent Mobile Verification, where a PSP session calls telecom-operator APIs over mobile data so the operator confirms the number with no user action (91% success), and replaced the SMS-path SIM picker with auto-selection of the registered SIM.",
          "Built a self-serve, rule-based cohort engine that drives risk decisions, rewards and nudges for 100K daily transacting users (20M transactions/month). Risk, rewards and marketing teams launch cohorts with no engineering work. Reached 1M users in 2 months.",
          "Built Mandate Interoperability across app and backend with our PSP: users port existing UPI AutoPay (recurring-payment) mandates from other apps into KreditBee, and out via callbacks. Currently in limited rollout.",
        ],
      },
      {
        title: "Debugging, Reliability & AI Tooling",
        website: null,
        highlights: [
          "Root-caused a silent failure hitting ~48K users, where a read from a lagging MySQL replica returned stale data right after a write to the primary. Proved it by rebuilding the topology locally (ProxySQL, primary and replica containers, injected network lag), then removed the redundant read.",
          "Built the UPI team's first debugging tooling, cutting triage from ~2 hours to 10 minutes for 10 engineers: CLIs that return raw production data (read-only SQL, Kubernetes state, logs) to engineers and AI agents, a secured production proxy, and a monitor that flags undocumented PSP API changes.",
          "Wrote test cases and integration and end-to-end tests across front end and back end, and built simulators for the NPCI common library (MPIN entry) and the PSP so full payment scenarios can be tested.",
          "Set up multi-emulator test environments and used Frida to patch hardware-support checks, so UPI Lite and biometric payment flows can be tested on emulators.",
          "Fixed incorrect transaction statuses and records in the database, resolved compliance issues, and documented the UPI system so more of the work can be automated.",
          "Built an AI agent orchestrator over our engineering docs: agents write, test and debug code, spawn sub-agents and record learnings for future runs.",
          "Fixed a Firebase App Instance ID token invalidation bug that failed every transaction for 600–700 users/day, and 300–400 daily registration failures on UPI Lite (on-device wallet).",
        ],
      },
      {
        title: "Mentorship",
        website: null,
        highlights: [
          "Mentored 3 interns, including one who shipped UPI Circle (delegated payments) end to end.",
        ],
      },
    ],
  },
  {
    company: "Frontpage",
    badge: "YC S21",
    website: "https://front.page",
    role: "Software Engineer (Jul 2025 - Jan 2026), Intern (Apr - Jul 2025)",
    location: "Bangalore, India",
    period: "April 2025 - January 2026",
    sections: [
      {
        title: "EQHQ – AI Stock-Research Product",
        website: "https://eqhq.ai",
        highlights: [
          "Led the frontend from an empty repo: chose the React Router 7 architecture and component structure, and built a responsive two-sidebar layout for desktop and mobile.",
          "Built RAG chat: the user's question plus the text they selected is matched by cosine similarity against annual-report and earnings-call chunks in PostgreSQL. The top 10–12 go to OpenAI with guardrails, and answers cite their sources.",
          "Designed tree-structured chat: editing any message forks a branch, so users can switch between answers.",
        ],
      },
      {
        title: "Platform & Backend Engineering",
        website: "https://front.page",
        highlights: [
          "Migrated the web app to React Router 7 server-side rendering with Zustand and React Query, cutting page loads from ~1s to 300–400ms (98+ Lighthouse).",
          "Built news and financial-metrics APIs from vendor data, PostgreSQL schemas, Kubernetes deployments and a full cluster migration.",
          "Added Amplitude analytics and session replay.",
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "cinestream",
    title: "CineStream",
    subtitle: "Curated Movie Platform",
    description:
      "A curated movie and series platform offering Mubi-style film discovery with related content. Features HLS adaptive streaming and secure video access.",
    longDescription: [
      "Created a curated movie and series platform offering Mubi-style film discovery with related content.",
      "Processed videos using FFmpeg and converted them to HLS for adaptive and reliable streaming.",
      "Built the full stack using React Router 7, Node.js, PostgreSQL, and Cloudflare R2 for CDN delivery.",
      "Implemented JWT authentication with time-limited signed URLs (R2 presigned URLs) for secure video access, preventing unauthorized streaming.",
    ],
    technologies: [
      "React Router 7",
      "Node.js",
      "FFmpeg",
      "HLS",
      "PostgreSQL",
      "Cloudflare R2",
    ],
    github: "https://github.com/navaljangir/CineCircle-web-app",
    demo: null,
    videoUrl: null, // Add YouTube video URL here when available
    image: "/images/cinestream.svg",
  },
  {
    id: "wallet-app",
    title: "Wallet App",
    subtitle: "Digital Payment Solution",
    description:
      "A comprehensive wallet application with simulated netbanking integration, CI/CD pipeline, and containerized deployment.",
    longDescription: [
      "Streamlined development workflow with Turborepo, enabling parallel execution of tasks for faster build times.",
      "Implemented a CI/CD pipeline to automate build testing and ensure deployment reliability.",
      "Replicated bank server functionality, allowing users to add money to wallets via simulated netbanking (HDFC and Axis), built using Express.js.",
      "Ensured portability and consistency by packaging the application into a Docker container.",
    ],
    technologies: [
      "React.js",
      "Express.js",
      "Next.js",
      "Prisma",
      "Docker",
      "NextAuth",
      "Turborepo",
      "Zod",
    ],
    github: "https://github.com/navaljangir/wallet-app",
    demo: null,
    videoUrl: null,
    image: "/images/wallet.svg",
  },
  {
    id: "web-scraper",
    title: "WebScraper & Notifications",
    subtitle: "Real-time News Aggregator",
    description:
      "A scalable web scraping application with real-time WebSocket notifications for Hacker News updates.",
    longDescription: [
      "Designed and implemented a scalable web scraping application using Puppeteer to extract and store data from Hacker News.",
      "Developed real-time notification features using WebSocket integration for instant updates set to every 2 minutes.",
      "Leveraged MySQL for structured data storage and Redis for efficient in-memory operations, ensuring high performance.",
    ],
    technologies: ["Puppeteer", "WebSockets", "Express.js", "Docker", "Redis", "MySQL"],
    github: "https://github.com/navaljangir/newsWebScrapAndNotification",
    demo: null,
    videoUrl: null,
    image: "/images/scraper.svg",
  },
  {
    id: "code-review-ai",
    title: "Code Review AI",
    subtitle: "AI-Powered Code Analysis",
    description:
      "An intelligent code review tool that leverages AI to analyze and provide feedback on code quality.",
    longDescription: [
      "Built an AI-powered code review tool using OpenAI APIs for intelligent code analysis.",
      "Provides automated feedback on code quality, best practices, and potential improvements.",
    ],
    technologies: ["TypeScript", "React", "OpenAI APIs", "Node.js"],
    github: "https://github.com/navaljangir/Code-Review-AI",
    demo: "https://code-review-ai-tau.vercel.app",
    videoUrl: null,
    image: "/images/code-review.svg",
  },
  {
    id: "crypto-weather",
    title: "Crypto Weather Nexus",
    subtitle: "Crypto & Weather Dashboard",
    description:
      "A unique dashboard combining cryptocurrency market data with weather information in a single interface.",
    longDescription: [
      "Built a dashboard combining real-time cryptocurrency prices with weather data.",
      "Implemented data visualization and responsive design for optimal user experience.",
    ],
    technologies: ["TypeScript", "React", "APIs", "TailwindCSS"],
    github: "https://github.com/navaljangir/Crypto-weather-nexus",
    demo: "https://crypto-weather-nexus-lemon.vercel.app",
    videoUrl: null,
    image: "/images/crypto.svg",
  },
];

export const education = {
  institution: "Vellore Institute of Technology",
  degree: "Bachelor of Technology",
  branch: "Computer Science and Engineering",
  gpa: "8.87",
  period: "2021 - 2025",
};
