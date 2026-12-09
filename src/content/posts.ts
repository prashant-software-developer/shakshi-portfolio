// Blog posts. Each post is a list of blocks so no Markdown tooling is needed.
// Public-safe: no client names or programme codenames; only public benchmarks.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  art: "checklist" | "cite" | "rubric";
  tags: string[];
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "writing-terminal-bench-tasks",
    title: "How I write a Terminal-Bench task an agent can't fake",
    description:
      "The four steps behind a good Terminal-Bench task: frame it with one clear definition of done, seal the sandbox, prove it with tests and an oracle, then run the agents.",
    date: "2026-12-09",
    art: "checklist",
    tags: ["Terminal-Bench", "AI evaluation", "AI agents", "Benchmarks"],
    body: [
      {
        type: "p",
        text: "Terminal-Bench is an open benchmark that measures how well AI agents handle real work in a terminal: fixing builds, recovering data, configuring services, writing scripts. Each task ships with an instruction, a containerised environment, automated tests and a reference solution, often called the oracle.",
      },
      {
        type: "p",
        text: "I've written about 110 of these tasks, and about 100 were accepted on review. The ones that came back taught me the most. Here are the four steps I follow now, and the checks I run before I submit anything.",
      },
      { type: "h2", text: "What a task is made of" },
      {
        type: "ul",
        items: [
          "An instruction: what the agent is asked to do, written the way a colleague would ask.",
          "An environment: a container with the files, tools and services the task needs.",
          "Tests: scripts that check whether the job was done.",
          "An oracle solution: a script that solves the task, which proves it can be solved.",
        ],
      },
      { type: "h2", text: "Step 1. Frame the task" },
      {
        type: "p",
        text: "The best tasks are things an engineer actually runs into. A log that stopped rotating. A service that starts but rejects every request. A CSV export with a broken encoding. Real problems come with real constraints, and constraints are what separate an agent that understands the system from one that pattern-matches on the prompt.",
      },
      {
        type: "p",
        text: 'Then I give "done" exactly one reading. Ambiguity is the fastest way to get a task sent back: if two careful engineers could read the instruction and build different things, the tests will fail one of them unfairly. I name the exact output file, the format and anything that must not change, then reread the instruction as if I were trying to misunderstand it on purpose.',
      },
      { type: "h2", text: "Step 2. Set up the sandbox" },
      {
        type: "p",
        text: "Agents are very good at finding things. A solution file left in the image, a revealing file name or a comment in a config file can turn a hard task into a search problem. I build the environment from scratch with only what the task needs, pin versions so it behaves the same way every time, and avoid depending on the internet where I can.",
      },
      { type: "h2", text: "Step 3. Prove it" },
      {
        type: "p",
        text: "Tests should check the state of the world after the agent is finished: the file exists with the right contents, the service answers correctly, the old data is still there. They should not care which commands were used to get there. An agent that finds a cleaner route than mine deserves to pass.",
      },
      {
        type: "ul",
        items: [
          "Check behaviour, not exact strings, unless the format is part of the task.",
          "Cover the edge case the instruction mentions, and one it implies.",
          "Make sure the tests fail on the untouched environment. A test that passes before any work is done tests nothing.",
        ],
      },
      {
        type: "p",
        text: "Then the oracle solution runs in a clean container and must pass every test. If I can't write an oracle that passes reliably, the task is not ready. Writing it also shows me how long the task really is, and whether any step depends on luck.",
      },
      { type: "h2", text: "Step 4. Run the agents" },
      {
        type: "p",
        text: "Finally, I let LLM agents attempt the task several times. If every run succeeds, the task is too easy. If no run succeeds, I check whether it is hard or simply broken. The transcripts matter more than the score: an agent should fail because the problem is hard, not because the instruction was unclear or the tests were picky.",
      },
      { type: "h2", text: "My checklist before submitting" },
      {
        type: "ol",
        items: [
          "Could two careful engineers read the instruction differently?",
          "Do the tests fail before any work and pass after the oracle?",
          "Would a different, valid approach also pass?",
          "Is there anything in the environment that gives the answer away?",
          "Did at least one agent fail for a good reason?",
        ],
      },
      {
        type: "note",
        text: "The same habits apply to evaluating any AI feature: define success precisely, check outcomes, and look at why it fails, not only how often.",
      },
    ],
  },
  {
    slug: "rag-support-bot-that-cites-sources",
    title: "Building a support bot that answers from your own documents",
    description:
      'Lessons from building One Minute Support, a retrieval-augmented support agent: ingestion, chunking, grounded prompts, saying "I don\'t know" and testing before launch.',
    date: "2026-12-09",
    art: "cite",
    tags: ["RAG", "LLM applications", "Gemini", "Chatbots"],
    body: [
      {
        type: "p",
        text: "One Minute Support is an AI support agent I built. It learns a business from its website and files, then answers customer questions in real time with Google Gemini. It uses retrieval-augmented generation (RAG): instead of trusting what the model remembers, it looks up the relevant passages first and answers from those.",
      },
      {
        type: "p",
        text: "The model call is the easy part. Almost everything that makes a support bot trustworthy happens before and after it. These are the parts I would get right first.",
      },
      { type: "h2", text: "Ingestion is most of the work" },
      {
        type: "p",
        text: "Scraped web pages are full of navigation menus, footers, cookie banners and repeated sidebars. If they go into the knowledge base, they come back out in answers. I strip boilerplate, drop near-duplicate pages, and keep the page title and URL with every piece of text so the bot can say where an answer came from.",
      },
      { type: "h2", text: "Split by meaning, not by character count" },
      {
        type: "p",
        text: "Chunking decides what the model gets to see. Cutting text every few hundred characters splits answers in half. Splitting on headings and paragraphs, with a little overlap and the section title kept on each chunk, keeps a question and its answer together.",
      },
      { type: "h2", text: "Retrieve less, but better" },
      {
        type: "p",
        text: 'It is tempting to send the model as much context as possible. In practice a few well-chosen passages work better than many loosely related ones, because irrelevant text gives the model more ways to go wrong. Follow-up questions such as "what about returns?" need to be rewritten into a full question before searching, or retrieval will miss.',
      },
      { type: "h2", text: 'Ground the answer, and allow "I don\'t know"' },
      {
        type: "ul",
        items: [
          "Answer only from the retrieved passages.",
          "Point to the source page or file for each answer.",
          "If the passages don't cover the question, say so and offer a human.",
        ],
      },
      {
        type: "p",
        text: 'A support bot that confidently invents a refund policy is worse than no bot at all. Making "I don\'t know" an acceptable answer is the single most important line in the prompt.',
      },
      { type: "h2", text: "Make it feel instant" },
      {
        type: "p",
        text: "Customers judge a chat by how quickly it starts talking. Streaming the reply as it is generated, keeping only the recent turns of the conversation, and caching frequent questions all help the experience feel live.",
      },
      { type: "h2", text: "Test it like an evaluator before launch" },
      {
        type: "p",
        text: "Before a bot goes live I write a small set of real customer questions with the answer and source I expect. Then I check three things for each one:",
      },
      {
        type: "ol",
        items: [
          "Retrieval: did the right passage come back?",
          "Faithfulness: does the answer say only what the passage says?",
          "Refusal: for questions the documents don't cover, does it decline instead of guessing?",
        ],
      },
      {
        type: "note",
        text: "Twenty good test questions catch more problems than a hundred casual chats. Rerun them every time the documents or the prompt change.",
      },
    ],
  },
  {
    slug: "grading-llm-code-output",
    title: "What grading LLM code taught me about evaluation",
    description:
      "Lessons from training and evaluating LLMs on software-engineering work: run the code, grade reasoning and answers separately, write the rubric first, and watch for common failure patterns.",
    date: "2026-12-09",
    art: "rubric",
    tags: ["LLM evaluation", "Code generation", "Rubrics", "Prompting"],
    body: [
      {
        type: "p",
        text: "Before I started writing benchmark tasks, I spent months training and evaluating LLMs on software-engineering scenarios. I wrote prompts for reasoning, code generation and bug fixing, then graded what the model produced. A few lessons from that work now shape everything I evaluate.",
      },
      { type: "h2", text: "Run the code" },
      {
        type: "p",
        text: "Model-written code usually looks right. It is well formatted, well named and confidently explained. None of that means it works. The only reliable grade comes from running it against tests, including the edge cases the prompt mentioned.",
      },
      { type: "h2", text: "Grade the reasoning and the answer separately" },
      {
        type: "p",
        text: "A correct answer can rest on wrong reasoning, and a wrong answer can contain mostly sound steps. If they are graded as one score, both cases look the same. Scoring them separately tells you whether the model understood the problem or got lucky, which matters if you want it to work on the next problem too.",
      },
      { type: "h2", text: "Write the rubric before reading any output" },
      {
        type: "p",
        text: "Reading a response first makes it easy to grade what the model did instead of what the task needed. I write the rubric up front, with criteria a second reviewer could check the same way:",
      },
      {
        type: "ul",
        items: [
          "Does the code meet every stated requirement?",
          "Does it handle the edge case the prompt called out?",
          "Did it change only what it needed to change?",
          "Is the explanation accurate about what the code does?",
        ],
      },
      { type: "h2", text: "Bug-fix prompts need a reproducible failure" },
      {
        type: "p",
        text: '"Fix the bug" is not a task. A good bug-fixing prompt includes the failing behaviour, ideally a failing test, so success can be checked. Then the grade covers three things: the failing case now passes, nothing else broke, and the fix is the smallest reasonable change.',
      },
      { type: "h2", text: "Failure patterns I saw again and again" },
      {
        type: "ul",
        items: [
          "Calling functions or options that don't exist in the library being used.",
          "Rewriting large parts of a file when one line needed to change.",
          "Quietly dropping a constraint from the prompt, such as a required format.",
          "Saying the tests pass without any way of having run them.",
        ],
      },
      { type: "h2", text: "Make prompts look like real work" },
      {
        type: "p",
        text: "Clean, textbook prompts produce flattering results. Real developer work comes with half-finished code, unclear tickets and existing conventions to follow. Simulating those workflows gave a much more honest picture of what the model could actually do.",
      },
      {
        type: "note",
        text: "Every one of these lessons carried straight into writing Terminal-Bench tasks: precise success criteria, outcome-based tests and reading failures, not just counting them.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function readingMinutes(post: Post) {
  const words = post.body
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
