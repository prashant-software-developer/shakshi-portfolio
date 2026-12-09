import Link from "next/link";
import { ArtPanel, postArtBySlug } from "@/components/art";
import { formatDate, readingMinutes, type Post } from "@/content/posts";
import { IconArrowRight } from "./icons";

export const postArt = postArtBySlug;

export function PostCard({ post, headingLevel = "h3" }: { post: Post; headingLevel?: "h2" | "h3" }) {
  const Art = postArt[post.art];
  const H = headingLevel;
  return (
    <article className="lift group relative flex w-full flex-col overflow-hidden rounded-[28px] border border-line bg-white hover:border-line-strong has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand has-[:focus-visible]:ring-offset-2">
      <ArtPanel className="aspect-[4/3]" innerClassName="zoom">
        <Art />
      </ArtPanel>
      <div className="flex flex-1 flex-col p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.12em] text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post)} min read
        </p>
        <H className="mt-3 text-[1.35rem] font-light leading-snug tracking-[-0.015em] text-ink">
          <Link href={`/blog/${post.slug}`} className="outline-none after:absolute after:inset-0">
            {post.title}
          </Link>
        </H>
        <p className="mt-3 text-[15px] leading-[1.65] text-muted">{post.description}</p>
        <p className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] text-brand">
          Read the post <IconArrowRight className="nudge" />
        </p>
      </div>
    </article>
  );
}
