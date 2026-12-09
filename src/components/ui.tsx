import type { ReactNode } from "react";

export function Eyebrow({
  children,
  dot = false,
  className = "",
}: {
  children: ReactNode;
  dot?: boolean;
  className?: string;
}) {
  return (
    <p className={`flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] text-muted ${className}`}>
      {dot && <span aria-hidden className="inline-block size-2 rounded-[2px] bg-brand" />}
      {children}
    </p>
  );
}

/** Section heading: eyebrow, title with a blue accent, optional intro on the right. */
export function SectionHead({
  id,
  eyebrow,
  lead,
  accent,
  intro,
}: {
  id: string;
  eyebrow: string;
  lead: string;
  accent: string;
  intro?: string;
}) {
  return (
    <div data-reveal className="head-gap grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
      <div>
        <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
        <h2
          id={id}
          className="text-[2.25rem] font-light leading-[1.08] tracking-[-0.03em] text-ink md:text-[3rem]"
        >
          {lead} <span className="text-brand">{accent}</span>
        </h2>
      </div>
      {intro && <p className="max-w-[30rem] text-[17px] leading-[1.65] text-muted md:pb-2">{intro}</p>}
    </div>
  );
}

export function Section({
  id,
  labelledBy,
  children,
  className = "",
}: {
  id: string;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section-y ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}
