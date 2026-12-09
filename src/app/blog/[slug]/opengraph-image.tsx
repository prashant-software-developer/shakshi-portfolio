import { ImageResponse } from "next/og";
import { formatDate, getPost, posts } from "@/content/posts";
import { fonts } from "../../og-font";

export const alt = "Blog post by Shakshi Patel";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

const B = "#205ff3";

export default async function PostImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? "Writing";
  const date = post ? formatDate(post.date) : "";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        fontFamily: "Inter Tight",
        color: "#191c24",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
        <svg width="38" height="38" viewBox="0 0 32 32">
          <path
            d="M16 3.2 28.8 16 16 28.8 3.2 16Z"
            fill="none"
            stroke="#191c24"
            strokeWidth="2.25"
            strokeLinejoin="round"
          />
          <path d="M16 10.4 21.6 16 16 21.6 10.4 16Z" fill={B} />
        </svg>
        Shakshi Patel
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 19,
            letterSpacing: 2.4,
            color: "#6c717f",
            marginBottom: 24,
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 2, background: B }} />
          {`WRITING · ${date.toUpperCase()}`}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 62,
            fontWeight: 300,
            lineHeight: 1.08,
            letterSpacing: -2.2,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, color: "#6c717f" }}>
        <span>AI engineer · co-founder, FynoLabs</span>
        <span style={{ color: B }}>shakshi.fynolabs.si/blog</span>
      </div>
    </div>,
    { ...size, fonts },
  );
}
