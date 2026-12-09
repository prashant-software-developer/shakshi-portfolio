// Everything the site says lives here, so copy changes don't touch layout code.
// Public-safe: no AI-training client names or programme codenames. Only the
// public benchmarks (Terminal-Bench, PaperBench) are named.

export const site = {
  url: "https://shakshi.fynolabs.si",
  name: "Shakshi Patel",
  title: "Shakshi Patel · AI Engineer",
  description:
    "Shakshi Patel is an AI engineer and co-founder of FynoLabs. She builds LLM applications and agents, and writes the Terminal-Bench tasks that measure how well AI agents really work.",
  location: "Lucknow, India",
  email: "shakshipatel.work@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/shakshi-patel",
    github: "https://github.com/shakshipatel",
    fynolabs: "https://fynolabs.si",
  },
};

// Absolute paths so the header works from blog pages too.
export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/blog" },
  { label: "About", href: "/#about" },
];

export const stats = [
  { value: "100+", label: "Terminal-Bench tasks authored" },
  { value: "~90%", label: "accepted on review" },
  { value: "4", label: "AI and full-stack builds" },
  { value: "8.3", label: "CGPA, B.Tech CSE" },
];

export const capabilities = [
  {
    art: "llm",
    title: "LLM applications",
    body: "Assistants that answer from your own documents and cite them, instead of guessing. Ingestion, retrieval and the chat around it.",
    tools: "RAG · Gemini · LangChain · ChromaDB",
  },
  {
    art: "agents",
    title: "AI agents",
    body: "Agents that plan, call tools and hand work to each other, tested in sandboxes before anyone relies on them.",
    tools: "LangChain · Multi-agent systems · Python",
  },
  {
    art: "eval",
    title: "Evaluation and benchmarks",
    body: "Terminal-Bench tasks with automated tests and oracle solutions, and graded model output for reasoning, code and bug fixes.",
    tools: "Terminal-Bench · PaperBench · Rubrics",
  },
  {
    art: "stack",
    title: "Full-stack delivery",
    body: "The product around the model: Next.js front ends, Node and Python APIs, PostgreSQL, shipped on AWS with Docker.",
    tools: "Next.js · Node · PostgreSQL · AWS",
  },
] as const;

export const process = [
  {
    art: "frame",
    title: "Frame the task",
    body: "Pick a real problem an engineer would meet in a terminal. Write one instruction with exactly one reading of done.",
  },
  {
    art: "sandbox",
    title: "Set up the sandbox",
    body: "A container with the files, services and data the task needs, and nothing that gives the answer away.",
  },
  {
    art: "prove",
    title: "Prove it",
    body: "Tests check the outcome, not the steps. An oracle solution shows the task is solvable and the tests pass.",
  },
  {
    art: "run",
    title: "Run the agents",
    body: "LLM agents attempt it. If it is too easy, ambiguous or broken, it goes back for another pass.",
  },
] as const;

export const projects = [
  {
    art: "suite",
    kind: "AI evaluation",
    name: "Terminal-Bench task suite",
    summary:
      "About 110 tasks that test AI agents on real command-line work. About 100 were accepted on review.",
    built: [
      "Task instructions with one clear definition of done",
      "Automated test scripts and an oracle solution for every task",
      "Agent runs in sandboxed terminals to tune difficulty",
    ],
    stack: "Terminal-Bench · Python · Bash · Docker",
  },
  {
    art: "support",
    kind: "LLM application",
    name: "One Minute Support",
    summary:
      "An AI support agent that learns a business from its website and files, then answers customers in real time.",
    built: [
      "Web scraping and file ingestion into a searchable knowledge base",
      "Retrieval-augmented answers with Google Gemini",
      "Backend APIs and real-time chat",
    ],
    stack: "RAG · Gemini · Node.js · Web scraping",
  },
  {
    art: "music",
    kind: "Full stack",
    name: "TuneTalk",
    summary: "A Spotify-inspired music app with a clean, responsive player.",
    built: [
      "Typed React front end built from shadcn/ui components",
      "Node.js backend",
      "Spotify-style browsing and playback",
    ],
    stack: "React · TypeScript · Node.js · shadcn/ui",
  },
  {
    art: "board",
    kind: "Full stack",
    name: "Task Management App",
    summary: "Team boards with sign-in, roles and file uploads.",
    built: [
      "JWT sign-in and role-based access",
      "File uploads and a PostgreSQL database through Prisma",
      "Packaged with Docker",
    ],
    stack: "React · Express · PostgreSQL · Prisma · Docker",
  },
] as const;

export const experience: {
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  current: boolean;
  glyph: "team" | "terminal" | "code";
  tags: string[];
  points: string[];
}[] = [
  {
    role: "Co-founder",
    org: "FynoLabs",
    orgUrl: "https://fynolabs.si",
    period: "2026 – Present",
    current: true,
    glyph: "team",
    tags: ["Expert sourcing", "Partner delivery", "Product studio"],
    points: [
      "Run expert sourcing, screening and onboarding for our AI training work.",
      "Coordinate partner projects: contributor access, deadlines and quality checks.",
      "Build AI and SaaS products with the studio team.",
    ],
  },
  {
    role: "AI Trainer, Terminal-Bench",
    org: "AI evaluation contract · Remote",
    period: "May 2026 – Present",
    current: true,
    glyph: "terminal",
    tags: ["Terminal-Bench", "PaperBench", "Agent benchmarking", "Docker"],
    points: [
      "Authored about 110 Terminal-Bench tasks, each with an instruction, automated tests and an oracle solution. About 100 were accepted.",
      "Benchmarked LLM agents in sandboxed terminal environments.",
      "Reviewed research-paper reproduction work for PaperBench.",
    ],
  },
  {
    role: "Software Developer, LLM training",
    org: "AI evaluation contract · Remote",
    period: "Feb 2026 – May 2026",
    current: false,
    glyph: "code",
    tags: ["LLM evaluation", "Code generation", "Bug fixing", "Prompting"],
    points: [
      "Trained and evaluated LLMs on software-engineering scenarios.",
      "Wrote prompts for reasoning, code generation and bug fixing, then graded the output for correctness.",
      "Simulated real developer workflows so models were tested on real engineering work.",
    ],
  },
];

export const toolkit = [
  {
    group: "Models and frameworks",
    items: "LLMs, Google Gemini, LangChain, Hugging Face, prompt engineering",
  },
  { group: "Retrieval and agents", items: "RAG, ChromaDB, AI agents, multi-agent systems" },
  {
    group: "Evaluation",
    items: "Terminal-Bench, PaperBench, test scripts, oracle solutions, response grading",
  },
  {
    group: "Languages and back end",
    items: "Python, TypeScript, Node.js, Express, WebSockets, PostgreSQL, MongoDB, Prisma, Redis",
  },
  { group: "Front end", items: "React, Next.js, Redux, React Flow, shadcn/ui, Streamlit, Figma" },
  { group: "Cloud and tools", items: "AWS (EC2, S3), Docker, Git, CI/CD, Postman, Cursor" },
];
