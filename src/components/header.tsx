"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { IconClose, IconMenu } from "./icons";

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-[15px] font-normal text-ink">
      <span
        aria-hidden
        className="grid size-6 place-items-center bg-brand text-[13px] font-medium leading-none text-white"
      >
        S
      </span>
      {site.name}
    </a>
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
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur transition-[border-color] ${
        scrolled || open ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex h-10 items-center bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Get in touch
          </a>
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
          <ul className="mx-auto flex max-w-[1120px] flex-col px-5 py-3 sm:px-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pb-3 pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center bg-brand text-sm font-medium text-white"
              >
                Get in touch
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
