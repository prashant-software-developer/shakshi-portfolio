"use client";

import Link from "next/link";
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

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
        className={`sticky top-0 z-50 bg-white/80 backdrop-blur-xl transition-[border-color] ${
          scrolled || open ? "border-b border-line" : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="inline-flex h-9 items-center rounded-full bg-brand px-4 text-[13px] font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Get in touch
            </Link>
          </nav>

          <button
            type="button"
            className="-mr-2 grid size-10 place-items-center text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-white md:hidden">
            <ul className="wrap flex flex-col py-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-base text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pb-3 pt-2">
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center justify-center rounded-full bg-brand text-sm font-medium text-white"
                >
                  Get in touch
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
