import type { ReactNode } from "react";

/** The header every inner page opens on. */
export function PageHero({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <header className="border-b border-line pb-16 pt-40 lg:pb-28 lg:pt-52">
      <div className="shell">
        <h1 className="max-w-[18ch] text-h1 text-balance">{title}</h1>
        {children ? (
          <div className="mt-6 max-w-xl text-body-lg text-fg-muted text-pretty">
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}
