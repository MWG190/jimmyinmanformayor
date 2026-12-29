import { useRef, type ReactNode } from "react";
import { Countdown } from "@/components/countdown";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useSectionReveal } from "@/lib/scroll-motion";

export function SiteShell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useSectionReveal(mainRef);
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <SiteHeader />
      <Countdown />
      <main id="main" ref={mainRef}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
