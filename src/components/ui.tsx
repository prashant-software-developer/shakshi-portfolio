import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1120px] px-5 sm:px-8 ${className}`}>{children}</div>
  );
}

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
    <p
      className={`flex items-center gap-2.5 text-xs uppercase tracking-[0.1em] text-muted ${className}`}
    >
      {dot && <span aria-hidden className="inline-block size-2 bg-brand" />}
      {children}
    </p>
  );
}

/** A section: small label on the left, content on the right (stacked on mobile). */
export function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="border-t border-line">
      <Container className="grid gap-8 py-16 sm:py-24 md:grid-cols-[200px_1fr] md:gap-12">
        <h2 id={`${id}-label`} className="text-xs uppercase tracking-[0.1em] text-muted md:pt-2">
          {label}
        </h2>
        <div>{children}</div>
      </Container>
    </section>
  );
}
