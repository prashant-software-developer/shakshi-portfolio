import Link from "next/link";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1120px] flex-col justify-center px-5 sm:px-8">
      <p className="flex items-center gap-2.5 text-xs uppercase tracking-[0.1em] text-muted">
        <span aria-hidden className="inline-block size-2 bg-brand" />
        404
      </p>
      <h1 className="mt-5 text-[2.6rem] font-light leading-[1.05] tracking-[-0.035em] sm:text-[3.4rem]">
        This page <span className="text-brand">doesn&apos;t exist.</span>
      </h1>
      <p className="mt-5 max-w-md text-muted">
        The link may be old or mistyped. Everything about {site.name} is on the home page.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 w-fit items-center bg-brand px-5 text-sm font-medium text-white hover:bg-brand-dark"
      >
        Back to home
      </Link>
    </main>
  );
}
