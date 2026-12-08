import Image from "next/image";
import { Header } from "@/components/header";
import { IconArrowUpRight, IconMail } from "@/components/icons";
import { Container, Eyebrow, Section } from "@/components/ui";
import { experience, heroStats, projects, site, skills } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/shakshi-patel.jpg`,
  jobTitle: "Software Developer",
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "FynoLabs", url: site.links.fynolabs },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Shri Ramswaroop Memorial University" },
  knowsAbout: ["LLM evaluation", "Terminal-Bench", "React", "Next.js", "Node.js", "Python", "RAG"],
  sameAs: [site.links.linkedin, site.links.github],
};

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />

      <main id="main">
        {/* Hero */}
        <Container className="grid items-center gap-12 pb-20 pt-12 sm:pt-20 md:grid-cols-[1fr_300px] md:gap-16 lg:grid-cols-[1fr_360px] lg:pb-28">
          <div className="rise">
            <Eyebrow dot className="mb-6">
              Software developer · {site.location}
            </Eyebrow>
            <h1 className="text-[2.5rem] font-light leading-[1.04] tracking-[-0.035em] sm:text-[3.4rem]">
              I build software and help AI models <span className="text-brand">write it better.</span>
            </h1>
            <p className="mt-6 max-w-[32rem] text-[17px] leading-[1.7] text-muted">
              I&apos;m Shakshi, co-founder of FynoLabs. I write Terminal-Bench tasks that test AI
              agents, and build full-stack web apps with React, Next.js, Node and Python.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-11 items-center gap-2 bg-brand px-5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
              >
                <IconMail /> Email me
              </a>
              <a
                href="#work"
                className="text-xs uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
              >
                See my work
              </a>
            </div>
            <dl className="mt-12 grid max-w-[30rem] grid-cols-3 border-t border-line pt-6">
              {heroStats.map((s, i) => (
                <div key={s.label} className={i > 0 ? "border-l border-line pl-4 sm:pl-5" : "pr-4"}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-[26px] font-light leading-none tracking-[-0.02em] sm:text-[30px]">
                    {s.value}
                  </dd>
                  <dd className="mt-2 text-[13px] leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rise rise-2 mx-auto w-full max-w-[300px] md:max-w-none">
            <Image
              src="/shakshi-patel.jpg"
              alt="Portrait of Shakshi Patel"
              width={800}
              height={800}
              preload
              sizes="(min-width: 1024px) 360px, 300px"
              className="aspect-[4/5] h-auto w-full bg-panel object-cover object-top"
            />
          </div>
        </Container>

        <Section id="work" label="Selected work">
          <ul className="border-t border-line">
            {projects.map((p) => (
              <li
                key={p.name}
                className="grid gap-2 border-b border-line py-7 sm:grid-cols-[1fr_auto] sm:gap-x-10"
              >
                <h3 className="text-xl font-light tracking-[-0.015em] sm:text-2xl">{p.name}</h3>
                <p className="text-xs uppercase tracking-[0.1em] text-muted sm:order-none sm:pt-2 sm:text-right">
                  {p.kind}
                </p>
                <p className="max-w-[38rem] text-[15px] leading-relaxed text-ink-soft sm:col-span-2">
                  {p.body}
                </p>
                <p className="text-[13px] text-muted sm:col-span-2">{p.stack}</p>
              </li>
            ))}
          </ul>
          <a
            href={site.links.github}
            {...ext}
            className="mt-8 inline-flex items-center gap-1.5 text-sm text-brand hover:underline"
          >
            More on GitHub <IconArrowUpRight />
          </a>
        </Section>

        <Section id="experience" label="Experience">
          <ol className="border-t border-line">
            {experience.map((e) => (
              <li
                key={e.role}
                className="grid gap-2 border-b border-line py-7 sm:grid-cols-[1fr_auto] sm:gap-x-10"
              >
                <div>
                  <h3 className="text-xl font-light tracking-[-0.015em] sm:text-2xl">{e.role}</h3>
                  <p className="mt-1 text-[15px] text-muted">
                    {e.orgUrl ? (
                      <a href={e.orgUrl} {...ext} className="text-brand hover:underline">
                        {e.org}
                      </a>
                    ) : (
                      e.org
                    )}
                  </p>
                </div>
                <p className="text-xs uppercase tracking-[0.1em] text-muted sm:pt-2 sm:text-right">
                  {e.period}
                </p>
                <p className="mt-2 max-w-[38rem] text-[15px] leading-relaxed text-ink-soft sm:col-span-2">
                  {e.body}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" label="Skills">
          <dl className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group}>
                <dt className="text-[15px] text-ink">{g.group}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-muted">{g.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="about" label="About">
          <div className="max-w-[38rem] space-y-4 text-[17px] leading-[1.75] text-ink-soft">
            <p>
              I&apos;m a software developer from Lucknow with a foundation in web development and
              hands-on work in generative AI. AI evaluation is the detail work I enjoy most: a good
              task leaves a model nowhere to hide.
            </p>
            <p>
              I studied Computer Science at Shri Ramswaroop Memorial University (B.Tech, 2022–2026,
              CGPA 8.3), and I work remotely with teams anywhere.
            </p>
          </div>
        </Section>

        <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
          <Container className="py-20 sm:py-28">
            <h2
              id="contact-title"
              className="max-w-[40rem] text-[2.1rem] font-light leading-[1.1] tracking-[-0.025em] sm:text-[2.75rem]"
            >
              Have a role or a project in mind? <span className="text-brand">Let&apos;s talk.</span>
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-11 items-center gap-2 bg-brand px-5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
              >
                <IconMail /> {site.email}
              </a>
              <a
                href={site.links.linkedin}
                {...ext}
                className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-brand"
              >
                LinkedIn <IconArrowUpRight />
              </a>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-line">
        <Container className="flex flex-col gap-3 py-8 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}</p>
          <ul className="flex gap-6">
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
        </Container>
      </footer>
    </>
  );
}
