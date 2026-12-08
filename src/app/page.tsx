import Image from "next/image";
import { capabilityArt, HeroArt, processArt, projectArt } from "@/components/art";
import { Header } from "@/components/header";
import { IconArrowUpRight, IconMail } from "@/components/icons";
import { Eyebrow, Section, SectionHead } from "@/components/ui";
import {
  capabilities,
  experience,
  process,
  projects,
  site,
  stats,
  toolkit,
} from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "AI Engineer",
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "FynoLabs", url: site.links.fynolabs },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Shri Ramswaroop Memorial University" },
  knowsAbout: [
    "Large language models",
    "Retrieval-augmented generation",
    "AI agents",
    "LLM evaluation",
    "Terminal-Bench",
    "Python",
    "TypeScript",
    "Next.js",
  ],
  sameAs: [site.links.linkedin, site.links.github],
};

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const pill =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-colors";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />

      <main id="main">
        {/* ── Hero ── */}
        <section id="top" aria-labelledby="hero-title" className="pb-24 pt-20 md:pb-32 md:pt-32">
          <div className="wrap">
            <div className="rise mx-auto max-w-[880px] text-center">
              <Eyebrow dot className="mb-7 justify-center">
                AI Engineer · {site.location}
              </Eyebrow>
              <h1
                id="hero-title"
                className="text-[2.75rem] font-light leading-[1.03] tracking-[-0.04em] text-ink sm:text-[3.75rem] lg:text-[4.5rem]"
              >
                I build AI systems, and the tests that{" "}
                <span className="text-brand">keep them honest.</span>
              </h1>
              <p className="mx-auto mt-8 max-w-[38rem] text-[18px] leading-[1.65] text-muted md:text-[19px]">
                I&apos;m Shakshi Patel, an AI engineer and co-founder of FynoLabs. I build LLM
                applications and agents, and I write the Terminal-Bench tasks that measure how well
                AI agents really work.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${site.email}`} className={`${pill} bg-brand text-white hover:bg-brand-dark`}>
                  <IconMail /> Email me
                </a>
                <a href="#work" className={`${pill} text-ink hover:bg-panel`}>
                  See my work
                </a>
              </div>
            </div>

            <div className="rise rise-2 mt-16 overflow-hidden rounded-[28px] bg-panel px-4 py-8 sm:px-10 md:mt-24 md:py-14">
              <HeroArt />
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-y-10 md:mt-16 md:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`px-2 text-center md:px-6 ${i > 0 ? "md:border-l md:border-line" : ""}`}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-[2.25rem] font-light leading-none tracking-[-0.03em] text-ink md:text-[2.75rem]">
                    {s.value}
                  </dd>
                  <dd className="mt-3 text-[14px] leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── What I do ── */}
        <Section id="focus" labelledBy="focus-title" className="border-t border-line">
          <SectionHead
            id="focus-title"
            eyebrow="What I do"
            lead="Applied AI,"
            accent="end to end."
            intro="From the first prompt to the product around it, and the evaluation that says whether it actually works."
          />
          <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
            {capabilities.map((c) => {
              const Art = capabilityArt[c.art];
              return (
                <li key={c.title} className="flex flex-col overflow-hidden rounded-[28px] bg-panel">
                  <div className="h-52 px-8 pt-8 md:h-60 md:px-10 md:pt-10">
                    <Art />
                  </div>
                  <div className="flex flex-1 flex-col p-8 md:p-10">
                    <h3 className="text-[1.6rem] font-light leading-tight tracking-[-0.02em] text-ink">
                      {c.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.65] text-ink-soft">{c.body}</p>
                    <p className="mt-6 text-[13px] text-muted">{c.tools}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* ── Selected work ── */}
        <Section id="work" labelledBy="work-title" className="border-t border-line">
          <SectionHead
            id="work-title"
            eyebrow="Selected work"
            lead="Things I've"
            accent="built."
            intro="An evaluation suite for AI agents, an AI support agent, and two full-stack apps, each built end to end."
          />
          <ul className="grid gap-5 md:gap-6">
            {projects.map((p, i) => {
              const Art = projectArt[p.art];
              return (
                <li
                  key={p.name}
                  className="grid overflow-hidden rounded-[28px] border border-line md:grid-cols-2"
                >
                  <div className={`bg-panel p-6 md:p-10 ${i % 2 ? "md:order-2" : ""}`}>
                    <div className="mx-auto aspect-[3/2] max-w-[480px]">
                      <Art />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <Eyebrow>{p.kind}</Eyebrow>
                    <h3 className="mt-4 text-[1.9rem] font-light leading-tight tracking-[-0.025em] text-ink">
                      {p.name}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.65] text-ink-soft">{p.summary}</p>
                    <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                      {p.built.map((b) => (
                        <li key={b} className="relative pl-5 text-[15px] leading-relaxed text-ink-soft">
                          <span aria-hidden className="absolute left-0 top-[0.62em] size-1.5 rounded-[1px] bg-brand" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-[13px] text-muted">{p.stack}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <a
            href={site.links.github}
            {...ext}
            className="mt-10 inline-flex items-center gap-1.5 text-[15px] text-brand hover:underline"
          >
            More on GitHub <IconArrowUpRight />
          </a>
        </Section>

        {/* ── Process ── */}
        <Section id="process" labelledBy="process-title" className="border-t border-line">
          <SectionHead
            id="process-title"
            eyebrow="How I evaluate"
            lead="A task an agent"
            accent="can't fake."
            intro="Every Terminal-Bench task I write goes through the same four steps before it ships."
          />
          <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((s, i) => {
              const Art = processArt[s.art];
              return (
                <li key={s.title}>
                  <div className="h-40 overflow-hidden rounded-[24px] bg-panel p-4">
                    <Art />
                  </div>
                  <p className="mt-7 text-xs uppercase tracking-[0.12em] text-brand">
                    Step {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-[1.35rem] font-light tracking-[-0.015em] text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-muted">{s.body}</p>
                </li>
              );
            })}
          </ol>
        </Section>

        {/* ── Experience ── */}
        <Section id="experience" labelledBy="experience-title" className="border-t border-line">
          <SectionHead
            id="experience-title"
            eyebrow="Experience"
            lead="Where I've"
            accent="worked."
            intro="AI evaluation and LLM training since early 2026, and co-founder at FynoLabs."
          />
          <ol className="border-t border-line">
            {experience.map((e) => (
              <li
                key={e.role}
                className="grid gap-4 border-b border-line py-10 md:grid-cols-[220px_1fr] md:gap-16 md:py-12"
              >
                <p className="text-xs uppercase tracking-[0.12em] text-muted md:pt-2">{e.period}</p>
                <div>
                  <h3 className="text-[1.6rem] font-light leading-tight tracking-[-0.02em] text-ink">{e.role}</h3>
                  <p className="mt-1.5 text-[15px] text-muted">
                    {e.orgUrl ? (
                      <a href={e.orgUrl} {...ext} className="text-brand hover:underline">
                        {e.org}
                      </a>
                    ) : (
                      e.org
                    )}
                  </p>
                  <ul className="mt-6 max-w-[40rem] space-y-2.5">
                    {e.points.map((pt) => (
                      <li key={pt} className="relative pl-5 text-[16px] leading-[1.65] text-ink-soft">
                        <span aria-hidden className="absolute left-0 top-[0.66em] size-1.5 rounded-[1px] bg-brand" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── Toolkit ── */}
        <Section id="toolkit" labelledBy="toolkit-title" className="border-t border-line">
          <SectionHead id="toolkit-title" eyebrow="Toolkit" lead="What I" accent="work with." />
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {toolkit.map((g) => (
              <div key={g.group} className="border-t border-line pt-6">
                <dt className="text-[16px] text-ink">{g.group}</dt>
                <dd className="mt-2 text-[15px] leading-[1.7] text-muted">{g.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ── About ── */}
        <Section id="about" labelledBy="about-title" className="border-t border-line">
          <div className="grid gap-12 md:grid-cols-[220px_1fr] md:gap-16">
            <div className="flex items-center gap-4 md:flex-col md:items-start">
              <Image
                src="/shakshi-patel.jpg"
                alt="Shakshi Patel"
                width={160}
                height={160}
                className="size-16 rounded-full bg-panel object-cover md:size-20"
              />
              <div>
                <p className="text-[16px] text-ink">{site.name}</p>
                <p className="text-[14px] text-muted">{site.location}</p>
              </div>
            </div>
            <div>
              <Eyebrow className="mb-5">About</Eyebrow>
              <h2
                id="about-title"
                className="text-[2.25rem] font-light leading-[1.08] tracking-[-0.03em] text-ink md:text-[3rem]"
              >
                Hi, I&apos;m <span className="text-brand">Shakshi.</span>
              </h2>
              <div className="mt-8 max-w-[40rem] space-y-5 text-[18px] leading-[1.7] text-ink-soft">
                <p>
                  I studied Computer Science at Shri Ramswaroop Memorial University in Lucknow. Since
                  early 2026 I&apos;ve worked in AI evaluation and LLM training, and I build with
                  Python, TypeScript and the LLM tooling around them.
                </p>
                <p>
                  Today I split my time between building AI products and running the expert side of
                  FynoLabs. The part I enjoy most is evaluation: a good task leaves a model nowhere to
                  hide.
                </p>
              </div>
              <dl className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-muted">Education</dt>
                  <dd className="mt-3 text-[16px] leading-[1.6] text-ink">
                    B.Tech, Computer Science
                    <span className="block text-muted">SRMU, Lucknow · 2022–2026 · CGPA 8.3</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-muted">Works</dt>
                  <dd className="mt-3 text-[16px] leading-[1.6] text-ink">
                    Remotely, with teams anywhere
                    <span className="block text-muted">India Standard Time (UTC+5:30)</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Section>

        {/* ── Contact ── */}
        <section id="contact" aria-labelledby="contact-title" className="pb-24 md:pb-32">
          <div className="wrap">
            <div className="rounded-[32px] bg-panel px-6 py-20 text-center md:px-16 md:py-28">
              <Eyebrow dot className="justify-center">
                Get in touch
              </Eyebrow>
              <h2
                id="contact-title"
                className="mx-auto mt-6 max-w-[40rem] text-[2.25rem] font-light leading-[1.08] tracking-[-0.03em] text-ink md:text-[3rem]"
              >
                Building something with LLMs? <span className="text-brand">Let&apos;s talk.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-[32rem] text-[17px] leading-[1.65] text-muted">
                AI engineering, evaluation work, or a question about FynoLabs.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${site.email}`} className={`${pill} bg-brand text-white hover:bg-brand-dark`}>
                  <IconMail /> Email me
                </a>
                <a href={site.links.linkedin} {...ext} className={`${pill} bg-white text-ink hover:bg-white/70`}>
                  LinkedIn <IconArrowUpRight />
                </a>
              </div>
              <p className="mt-6 text-[14px] text-muted">{site.email}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-4 py-10 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}</p>
          <ul className="flex gap-7">
            <li>
              <a href={site.links.linkedin} {...ext} className="hover:text-ink">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.links.github} {...ext} className="hover:text-ink">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.links.fynolabs} {...ext} className="hover:text-ink">
                FynoLabs
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
