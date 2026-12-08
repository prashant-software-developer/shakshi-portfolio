// Everything the site says lives here, so copy changes don't touch layout code.
// Public-safe: no AI-training client names or programme codenames. Only the
// public benchmarks (Terminal-Bench, PaperBench) are named.

export const site = {
  url: "https://shakshi.fynolabs.si",
  name: "Shakshi Patel",
  title: "Shakshi Patel · Software developer and AI evaluation",
  description:
    "Shakshi Patel is a software developer and co-founder of FynoLabs. She writes Terminal-Bench tasks that test AI agents and builds full-stack web apps with React, Next.js, Node and Python.",
  location: "Lucknow, India",
  email: "shakshipatel.work@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/shakshi-patel",
    github: "https://github.com/shakshipatel",
    fynolabs: "https://fynolabs.si",
  },
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
];

export const heroStats = [
  { value: "100+", label: "Terminal-Bench tasks authored" },
  { value: "~90%", label: "accepted on review" },
  { value: "8.3", label: "CGPA, B.Tech CSE" },
];

export const projects = [
  {
    name: "One Minute Support",
    kind: "AI product",
    body: "An AI support agent that answers customers from your own documents. It scrapes and ingests files and web pages, retrieves the right passages and replies in real time with Google Gemini.",
    stack: "RAG · Gemini · Node.js · Web scraping",
  },
  {
    name: "TuneTalk",
    kind: "Full stack",
    body: "A Spotify-inspired music app for browsing, searching and playing music in a clean, responsive player.",
    stack: "React · TypeScript · Node.js · shadcn/ui",
  },
  {
    name: "Task Management App",
    kind: "Full stack",
    body: "Team boards with JWT sign-in, role-based access and file uploads, on PostgreSQL through Prisma, packaged with Docker.",
    stack: "React · Express · PostgreSQL · Prisma · Docker",
  },
];

export const experience = [
  {
    role: "Co-founder",
    org: "FynoLabs",
    orgUrl: "https://fynolabs.si",
    period: "2026 – Present",
    body: "FynoLabs is a product studio and AI training partner. I run expert sourcing and onboarding for our AI training work and build products with the studio team.",
  },
  {
    role: "AI Trainer, Terminal-Bench",
    org: "AI evaluation contract · Remote",
    period: "May 2026 – Present",
    body: "Authored about 110 Terminal-Bench tasks, each with an instruction, automated tests and an oracle solution; about 100 were accepted. Benchmarked LLM agents in sandboxed terminals and reviewed PaperBench work.",
  },
  {
    role: "Software Developer, LLM training",
    org: "AI evaluation contract · Remote",
    period: "Feb – May 2026",
    body: "Trained and evaluated LLMs on software-engineering scenarios: prompts for reasoning, code generation and bug fixing, then graded the output for correctness.",
  },
];

export const skills = [
  {
    group: "AI",
    items: "LLM evaluation, benchmark design, prompt engineering, RAG, AI agents, LangChain, Hugging Face, ChromaDB",
  },
  {
    group: "Front end",
    items: "React, Next.js, TypeScript, Redux, React Flow, shadcn/ui, Figma",
  },
  {
    group: "Back end",
    items: "Python, Node.js, Express, REST, WebSockets, PostgreSQL, MongoDB, Prisma, Redis",
  },
  {
    group: "Tools",
    items: "AWS (EC2, S3), Docker, Git, CI/CD, Postman, Cursor",
  },
];
