import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-section lg:py-section-lg ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  intro,
}: {
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-h2 font-medium text-balance">{title}</h2>
      {intro ? (
        <p className="mt-5 text-body-lg text-fg-muted text-pretty">{intro}</p>
      ) : null}
    </div>
  );
}
