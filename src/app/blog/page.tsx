import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Header } from "@/components/header";
import { PostCard } from "@/components/post-card";
import { SiteFooter } from "@/components/site-footer";
import { Eyebrow } from "@/components/ui";
import { posts } from "@/content/posts";
import { site } from "@/content/site";

const description =
  "Notes by Shakshi Patel on building and testing AI: Terminal-Bench tasks, LLM evaluation, RAG and shipping LLM features.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: `${site.url}/blog`,
    title: `Writing · ${site.name}`,
    description,
  },
  twitter: { card: "summary_large_image", title: `Writing · ${site.name}`, description },
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `Writing · ${site.name}`,
  url: `${site.url}/blog`,
  description,
  author: { "@type": "Person", name: site.name, url: site.url },
  blogPost: posts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: `${site.url}/blog/${p.slug}`,
    datePublished: p.date,
  })),
};

export default function BlogIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <Header />
      <main id="main" className="pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="wrap">
          <div className="rise mx-auto max-w-[760px] text-center">
            <Eyebrow dot className="mb-7 justify-center">
              Writing
            </Eyebrow>
            <h1 className="text-[2.75rem] font-light leading-[1.05] tracking-[-0.04em] text-ink sm:text-[3.5rem]">
              Notes on building and <span className="text-brand">testing AI.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-[34rem] text-[18px] leading-[1.65] text-muted">
              What I&apos;ve learned from writing benchmark tasks, grading model output and shipping LLM
              features.
            </p>
          </div>

          <ul className="mt-16 grid gap-6 md:mt-20 md:gap-8 lg:grid-cols-3">
            {posts.map((p, i) => (
              <li key={p.slug} data-reveal style={{ "--d": `${i * 90}ms` } as CSSProperties} className="flex">
                <PostCard post={p} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
