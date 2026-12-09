import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtPanel } from "@/components/art";
import { Header } from "@/components/header";
import { Mark } from "@/components/mark";
import { PostCard, postArt } from "@/components/post-card";
import { SiteFooter } from "@/components/site-footer";
import { formatDate, getPost, posts, readingMinutes, type Block } from "@/content/posts";
import { site } from "@/content/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${site.url}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: site.name, url: site.url }],
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [site.url],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2
                key={i}
                className="mt-14 text-[1.65rem] font-light leading-tight tracking-[-0.02em] text-ink"
              >
                {b.text}
              </h2>
            );
          case "p":
            return (
              <p key={i} className="mt-6 text-[18px] leading-[1.8] text-ink-soft">
                {b.text}
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="mt-6 space-y-3">
                {b.items.map((t) => (
                  <li key={t} className="relative pl-6 text-[18px] leading-[1.7] text-ink-soft">
                    <span
                      aria-hidden
                      className="absolute left-0.5 top-[0.68em] size-1.5 rounded-[1px] bg-brand"
                    />
                    {t}
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-6 space-y-3">
                {b.items.map((t, n) => (
                  <li key={t} className="relative pl-8 text-[18px] leading-[1.7] text-ink-soft">
                    <span aria-hidden className="absolute left-0 top-0 text-[15px] leading-[1.95] text-brand">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    {t}
                  </li>
                ))}
              </ol>
            );
          case "note":
            return (
              <p
                key={i}
                className="mt-12 rounded-[20px] bg-brand-soft px-7 py-6 text-[17px] leading-[1.7] text-ink"
              >
                {b.text}
              </p>
            );
        }
      })}
    </>
  );
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const Art = postArt[post.art];
  const others = posts.filter((p) => p.slug !== post.slug);
  const url = `${site.url}/blog/${post.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      url,
      mainEntityOfPage: url,
      image: `${url}/opengraph-image`,
      keywords: post.tags.join(", "),
      author: { "@type": "Person", name: site.name, url: site.url },
      publisher: { "@type": "Person", name: site.name, url: site.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Writing", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main" className="pb-24 pt-14 md:pb-32 md:pt-20">
        <article>
          <header className="wrap">
            <div className="rise mx-auto max-w-[680px]">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-ink"
              >
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 group-hover:-translate-x-[3px]"
                >
                  ←
                </span>
                All writing
              </Link>
              <p className="mt-10 text-xs uppercase tracking-[0.12em] text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post)} min read
              </p>
              <h1 className="mt-4 text-[2.4rem] font-light leading-[1.08] tracking-[-0.035em] text-ink md:text-[3.25rem]">
                {post.title}
              </h1>
              <p className="mt-6 text-[19px] leading-[1.65] text-muted">{post.description}</p>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Topics">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full bg-panel px-3 py-1 text-[13px] text-ink-soft">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <ArtPanel
              className="rise rise-2 mx-auto mt-12 aspect-[16/9] max-w-[960px] rounded-[28px] md:mt-16"
              inset="inset-6 md:inset-12"
            >
              <Art />
            </ArtPanel>
          </header>

          <div className="wrap">
            <div className="mx-auto mt-6 max-w-[680px] md:mt-10">
              <Body blocks={post.body} />

              <aside className="mt-16 flex items-start gap-4 border-t border-line pt-8">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line">
                  <Mark size={24} />
                </span>
                <div>
                  <p className="text-[16px] text-ink">{site.name}</p>
                  <p className="mt-1 text-[15px] leading-[1.6] text-muted">
                    AI engineer and co-founder of FynoLabs. I build LLM applications and write Terminal-Bench
                    tasks.{" "}
                    <Link href="/" className="text-brand hover:underline">
                      More about me
                    </Link>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </article>

        <section aria-labelledby="more-title" className="wrap mt-24 md:mt-32">
          <h2 id="more-title" className="text-[1.65rem] font-light tracking-[-0.02em] text-ink">
            More writing
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
            {others.map((p, i) => (
              <li key={p.slug} data-reveal style={{ "--d": `${i * 90}ms` } as CSSProperties} className="flex">
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
