"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { IconClose, IconMenu } from "./icons";
import { Mark } from "./mark";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-[15px] font-normal text-ink">
      <Mark size={22} />
      {site.name}
    </Link>
  );
}

/** Which nav item matches the section currently on screen (home) or the route (blog). */
function useActive(pathname: string) {
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["work", "experience", "writing", "about"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length || !("IntersectionObserver" in window)) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: string | null = null;
        let max = 0;
        for (const [id, r] of visible) if (r > max) [best, max] = [id, r];
        setSection(best);
      },
      { rootMargin: "-72px 0px -45% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (pathname.startsWith("/blog")) return "/blog";
  if (pathname === "/" && section) return section === "writing" ? "/blog" : `/#${section}`;
  return null;
}

export function Header() {
  const pathname = usePathname();
  const active = useActive(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation (render-time reset), Escape, or when the screen grows to desktop.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-[border-color,background-color] duration-300 ${
          scrolled || open ? "border-line bg-white/85" : "border-transparent bg-white/60"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-2 text-xs uppercase tracking-[0.12em] transition-colors duration-200 hover:text-ink ${
                    isActive ? "text-ink" : "text-muted"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] rounded-full bg-brand transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              href="/#contact"
              className="press inline-flex h-9 items-center rounded-full bg-brand px-4 text-[13px] font-medium text-white hover:bg-brand-dark"
            >
              Get in touch
            </Link>
          </nav>

          <button
            type="button"
            className="press -mr-2 grid size-10 place-items-center rounded-full text-ink hover:bg-panel md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>

        {/* Mobile menu: floats over the page (no layout shift), always mounted so it can animate */}
        <div
          id="mobile-nav"
          inert={!open}
          className={`absolute inset-x-0 top-full grid bg-white shadow-[0_24px_40px_-28px_rgba(25,28,36,0.35)] transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <nav aria-label="Mobile" className="overflow-hidden">
            <ul className="wrap flex flex-col border-y border-line py-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.href ? "true" : undefined}
                    className={`block py-3 text-base ${active === item.href ? "text-brand" : "text-ink"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pb-3 pt-2">
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="press flex h-11 items-center justify-center rounded-full bg-brand text-sm font-medium text-white"
                >
                  Get in touch
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
