import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/campaign";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = useRouterState({ select: (state) => state.location.pathname });

  // Escape closes the phone menu and puts focus back on its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-navy text-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)} aria-label="Jimmy Inman for Mayor, home">
          <img
            src="/photos/logo-header.jpg"
            alt="Jimmy Inman for Mayor"
            width={1316}
            height={1152}
            className="h-14 w-auto sm:h-16"
          />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = path.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`text-[0.95rem] font-semibold tracking-wide ${active ? "text-gold" : "text-cream hover:text-gold"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="ml-2 flex items-center gap-3">
            <Link to="/donate" className="btn btn-outline-light h-11 px-4 text-sm">
              Donate
            </Link>
            <Link to="/support" className="btn btn-primary h-11 px-4 text-sm">
              Volunteer
            </Link>
          </div>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <Link to="/support" className="btn btn-primary h-10 px-3 text-sm" onClick={() => setOpen(false)}>
            Volunteer
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-paper"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-gold/30 bg-navy-deep px-5 py-3 lg:hidden" aria-label="Mobile">
          {[{ to: "/", label: "Home" }, ...nav].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block py-3 text-base font-semibold text-paper"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-3 pb-2">
            <Link to="/support" className="btn btn-primary flex-1 text-sm" onClick={() => setOpen(false)}>
              Volunteer
            </Link>
            <Link to="/donate" className="btn btn-outline-light flex-1 text-sm" onClick={() => setOpen(false)}>
              Donate
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
