import { useEffect, useState } from "react";
import { election, PRIMARY } from "@/lib/campaign";

function daysUntil(now: number) {
  return Math.max(0, Math.floor((PRIMARY.getTime() - now) / 86_400_000));
}

/** A slim election bar: days to the primary plus early-voting dates. Scrolls away with the page. */
export function Countdown() {
  const [days, setDays] = useState(() => daysUntil(Date.now()));

  useEffect(() => {
    const tick = () => setDays(daysUntil(Date.now()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="bg-navy-deep text-cream" aria-label="Election dates">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2.5 text-sm sm:px-8">
        <p>
          <span className="font-display text-lg font-bold text-gold tabular-nums" suppressHydrationWarning>
            {days}
          </span>{" "}
          {days === 1 ? "day" : "days"} to the primary · <span className="font-semibold text-paper">Saturday, April 17</span>
        </p>
        <p className="text-cream/85">Early voting {election.earlyVoting.replace(", 2027", "")}</p>
      </div>
    </section>
  );
}
