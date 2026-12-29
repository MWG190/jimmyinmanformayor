import type { ReactNode } from "react";

/**
 * Inner-page header: the navy band with a gold rule and serif title, matching
 * the header of Jimmy's Record so every page reads as one site.
 */
export function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b-[3px] border-gold bg-navy text-paper">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        {kicker ? <p className="kicker text-gold-light">{kicker}</p> : null}
        <h1 className="mt-2 max-w-3xl font-serif text-5xl leading-[1.05] font-normal tracking-tight sm:text-6xl">{title}</h1>
        {children ? <div className="mt-5 max-w-2xl text-lg leading-relaxed text-cream">{children}</div> : null}
      </div>
    </header>
  );
}
