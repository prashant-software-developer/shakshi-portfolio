// Everything the site says lives here, so copy changes don't touch layout code.
// Public-safe: no AI-training client names or programme codenames. Only the
// public benchmarks (Terminal-Bench, PaperBench) are named.

export const site = {
  url: "https://shakshi.si",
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

// FynoLabs design concepts: made-up companies, shown at concepts.fynolabs.si. Pictures in public/concepts.
export const conceptSets = [
  { id: "move", name: "Made to move", count: 10, line: "AI and robotics companies. Every site has its own look, its own drawing and something you can try.", href: "https://concepts.fynolabs.si/move/" },
  { id: "arcade", name: "Press start", count: 20, line: "Twenty companies, twenty kinds of nineties game. Every one of these websites can be played.", href: "https://concepts.fynolabs.si/arcade/" },
  { id: "cyber", name: "On watch", count: 20, line: "Dark sites for cybersecurity agents, each with its own layout, drawing and a demo you can work.", href: "https://concepts.fynolabs.si/cyber/" },
  { id: "print", name: "In print", count: 20, line: "SaaS landing pages in two spot inks on paper, each with a figure you can work.", href: "https://concepts.fynolabs.si/print/" },
  { id: "halftone", name: "In halftone", count: 40, line: "One quiet system for forty data products, with a live chart and a drawing dithered in code.", href: "https://concepts.fynolabs.si/halftone/" },
  { id: "marble", name: "In marble", count: 4, line: "Bright painted classical scenes, a serif headline and the product dashboard on screen.", href: "https://concepts.fynolabs.si/marble/" },
  { id: "film", name: "On film", count: 20, line: "Dark glass landing pages, each built on one cinematic picture.", href: "https://concepts.fynolabs.si/film/" },
  { id: "3d", name: "In three dimensions", count: 20, line: "Every laptop, phone and object is modelled and lit for its page.", href: "https://concepts.fynolabs.si/" },
] as const;
// "154 landing pages ... in eight sets": both numbers come from the list above, so the sentence cannot fall behind it.
export const conceptTotal = conceptSets.reduce<number>((n, c) => n + c.count, 0);
export const conceptSetsWord = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"][conceptSets.length] ?? String(conceptSets.length);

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
