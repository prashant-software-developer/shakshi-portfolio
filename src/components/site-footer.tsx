import Link from "next/link";
import { site } from "@/content/site";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-10 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {site.name}</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          <li>
            <Link href="/blog" className="hover:text-ink">
              Writing
            </Link>
          </li>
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
  );
}
