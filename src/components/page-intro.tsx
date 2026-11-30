import type { ReactNode } from "react";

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
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1 className="mt-2 max-w-3xl text-5xl leading-[0.95] text-navy sm:text-6xl">{title}</h1>
        {children ? <div className="mt-5 max-w-2xl text-lg leading-relaxed">{children}</div> : null}
      </div>
    </header>
  );
}
