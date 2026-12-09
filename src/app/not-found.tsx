import Link from "next/link";
import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import { Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="main"
        className="wrap flex min-h-[70dvh] flex-col items-center justify-center py-24 text-center"
      >
        <Eyebrow dot className="justify-center">
          404
        </Eyebrow>
        <h1 className="mt-6 text-[2.75rem] font-light leading-[1.05] tracking-[-0.04em] text-ink sm:text-[3.5rem]">
          This page <span className="text-brand">doesn&apos;t exist.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[30rem] text-[18px] leading-[1.65] text-muted">
          The link may be old or mistyped. Try the home page or the writing.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-full bg-brand px-6 text-[15px] font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Back to home
          </Link>
          <Link
            href="/blog"
            className="inline-flex h-12 items-center rounded-full px-6 text-[15px] font-medium text-ink transition-colors hover:bg-panel"
          >
            Read the writing
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
