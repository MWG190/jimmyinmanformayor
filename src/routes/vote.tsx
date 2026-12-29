import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarPlus, Check, MapPin, Share2 } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { pageTitle, PRIMARY } from "@/lib/campaign";
import { googleCalendarUrl, planEvents, VOTER_PORTAL, type VotePlanEvent } from "@/lib/vote-plan";

export const Route = createFileRoute("/vote")({
  head: () => ({
    meta: [
      { title: pageTitle("Make your plan to vote") },
      {
        name: "description",
        content:
          "Covington votes Saturday, April 17, 2027. Check your registration and polling place, pick when you’ll vote, and add the dates to your calendar.",
      },
    ],
  }),
  component: VotePage,
});

type When = "early" | "electionDay" | "mail";

const choices: { id: When; title: string; when: string; copy: string }[] = [
  {
    id: "early",
    title: "Vote early",
    when: "April 3–10",
    copy: "Skip the Saturday line. Early voting runs 8:30 AM to 6 PM at the parish registrar’s early voting sites. Closed Sunday, April 4.",
  },
  {
    id: "electionDay",
    title: "Vote on Election Day",
    when: "Saturday, April 17",
    copy: "Polls are open 7 AM to 8 PM at your assigned polling place. Bring a photo ID.",
  },
  {
    id: "mail",
    title: "Vote by mail",
    when: "Request by April 13",
    copy: "Louisiana lets some voters vote by mail, including voters 65 and older. Request your ballot from the registrar of voters through the state’s voter portal.",
  },
];

const timeline = [
  { date: "Mar 17", label: "Last day to register in person or by mail" },
  { date: "Mar 27", label: "Last day to register online with GeauxVote" },
  { date: "Apr 3–10", label: "Early voting, 8:30 AM to 6 PM (closed Sunday, April 4)" },
  { date: "Apr 13", label: "Last day to request a mail ballot" },
  { date: "Apr 17", label: "Election Day: the municipal primary, 7 AM to 8 PM", key: true },
  { date: "May 29", label: "General election, if a runoff is needed" },
];

function useCountdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, PRIMARY.getTime() - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  if (left === null) return null;
  return {
    days: Math.floor(left / 86_400_000),
    hours: Math.floor((left / 3_600_000) % 24),
    minutes: Math.floor((left / 60_000) % 60),
    seconds: Math.floor((left / 1000) % 60),
  };
}

function eventsFor(when: When): VotePlanEvent[] {
  if (when === "early") return [planEvents.early, planEvents.electionDay];
  return [planEvents.electionDay];
}

function VotePage() {
  const time = useCountdown();
  const [when, setWhen] = useState<When | null>(null);
  const [shared, setShared] = useState(false);

  async function share() {
    const data = {
      title: "Make your plan to vote",
      text: "Covington votes Saturday, April 17. Here are the dates and your polling place lookup.",
      url: "https://jimmyinmanformayor.com/vote",
    };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setShared(true);
      }
    } catch {
      /* The visitor closed the share sheet. */
    }
  }

  return (
    <SiteShell>
      <section className="border-b border-line bg-navy text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-16">
          <div>
            <p className="text-[0.8125rem] font-bold tracking-[0.12em] text-gold uppercase">Covington votes</p>
            <h1 className="mt-2 text-5xl leading-[0.95] font-extrabold uppercase italic sm:text-6xl">Make your plan to vote</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream">
              The mayor’s race is on the municipal primary ballot on Saturday, April 17, 2027. Three steps and you’re
              ready.
            </p>
          </div>
          <div aria-label="Time until Election Day" className="grid grid-cols-4 gap-2 text-center sm:gap-3">
            {(
              [
                ["days", time?.days],
                ["hours", time?.hours],
                ["min", time?.minutes],
                ["sec", time?.seconds],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="border border-gold/40 bg-navy-deep px-1 py-4 sm:py-5">
                <p className="font-display text-4xl font-bold text-gold tabular-nums sm:text-5xl" suppressHydrationWarning>
                  {value ?? "–"}
                </p>
                <p className="mt-1 text-xs font-semibold tracking-widest text-cream/80 uppercase">{label}</p>
              </div>
            ))}
            <p className="col-span-4 text-sm text-cream/80">until the polls open on April 17</p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <ol className="grid gap-10">
            <li className="grid gap-4 md:grid-cols-[3rem_1fr]">
              <Step n={1} />
              <div>
                <h2 className="text-3xl text-navy sm:text-4xl">Check your registration and polling place</h2>
                <p className="mt-2 max-w-2xl leading-relaxed">
                  The Louisiana Secretary of State’s voter portal shows whether you’re registered, where you vote and your
                  sample ballot. It takes about a minute. If you’re not registered yet, you can register online there
                  until March 27.
                </p>
                <a href={VOTER_PORTAL} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-5 gap-2">
                  <MapPin className="size-5" aria-hidden="true" /> Find my polling place
                </a>
                <p className="mt-2 text-sm text-muted">Opens the state’s official voter portal.</p>
              </div>
            </li>

            <li className="grid gap-4 md:grid-cols-[3rem_1fr]">
              <Step n={2} />
              <div>
                <h2 className="text-3xl text-navy sm:text-4xl">Pick when you’ll vote</h2>
                <div className="mt-5 grid gap-3 md:grid-cols-3" role="radiogroup" aria-label="When will you vote?">
                  {choices.map((choice) => {
                    const picked = when === choice.id;
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        role="radio"
                        aria-checked={picked}
                        onClick={() => setWhen(choice.id)}
                        className={`relative flex flex-col items-start border p-5 text-left transition-colors ${
                          picked ? "border-navy bg-navy text-paper" : "border-line bg-cream hover:border-navy"
                        }`}
                      >
                        {picked ? <Check className="absolute top-4 right-4 size-5 text-gold" aria-hidden="true" /> : null}
                        <span className={`block text-sm font-bold tracking-wider uppercase ${picked ? "text-gold" : "text-gold-deep"}`}>
                          {choice.when}
                        </span>
                        <span className={`mt-1 block font-display text-2xl font-bold ${picked ? "text-paper" : "text-navy"}`}>
                          {choice.title}
                        </span>
                        <span className={`mt-2 block text-sm leading-relaxed ${picked ? "text-cream" : ""}`}>{choice.copy}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </li>

            <li className="grid gap-4 md:grid-cols-[3rem_1fr]">
              <Step n={3} />
              <div>
                <h2 className="text-3xl text-navy sm:text-4xl">Put it on your calendar</h2>
                {when === null ? (
                  <p className="mt-2 leading-relaxed text-muted">Pick when you’ll vote above, and your calendar buttons show here.</p>
                ) : when === "mail" ? (
                  <div className="mt-3 max-w-2xl leading-relaxed">
                    <p>
                      Request your mail ballot through the{" "}
                      <a href={VOTER_PORTAL} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                        state’s voter portal
                      </a>{" "}
                      by Tuesday, April 13. Your ballot has to reach the registrar of voters by 4:30 PM on Friday, April 16.
                    </p>
                    <CalendarButtons events={[planEvents.electionDay]} label="Add Election Day as a reminder" />
                  </div>
                ) : (
                  <CalendarButtons
                    events={eventsFor(when)}
                    label={when === "early" ? "Add early voting and Election Day" : "Add Election Day"}
                  />
                )}
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-3xl text-navy sm:text-4xl">Dates to know</h2>
            <ol className="mt-5 border-l-2 border-gold">
              {timeline.map((item) => (
                <li key={item.date} className="relative pb-5 pl-6 last:pb-0">
                  <span
                    className={`absolute top-1.5 -left-[7px] size-3 rounded-full ${item.key ? "bg-navy ring-4 ring-gold/40" : "bg-gold"}`}
                    aria-hidden="true"
                  />
                  <p className={`font-display text-xl font-bold ${item.key ? "text-navy" : "text-gold-deep"}`}>{item.date}</p>
                  <p className={item.key ? "font-semibold text-navy" : ""}>{item.label}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted">
              Dates from the Louisiana Secretary of State’s 2027 elections calendar. The state can change them, so check
              the voter portal before you go.
            </p>
          </div>
          <div>
            <h2 className="text-3xl text-navy sm:text-4xl">Bring a neighbor</h2>
            <p className="mt-3 leading-relaxed">
              Local races can come down to a few hundred votes. Send this page to a friend, a neighbor or the folks in
              your family group chat.
            </p>
            <button type="button" onClick={share} className="btn btn-primary mt-5 gap-2">
              <Share2 className="size-5" aria-hidden="true" /> {shared ? "Link copied" : "Share this page"}
            </button>
            <div className="mt-10 border-t border-line pt-6">
              <h3 className="text-2xl text-navy">Want to do more?</h3>
              <ul className="mt-3 space-y-2 font-semibold text-navy">
                <li>
                  <Link to="/yard-signs" className="underline decoration-gold underline-offset-4">Ask for a yard sign</Link>
                </li>
                <li>
                  <Link to="/events" className="underline decoration-gold underline-offset-4">Come to an event</Link>
                </li>
                <li>
                  <Link to="/support" className="underline decoration-gold underline-offset-4">Volunteer with the campaign</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function Step({ n }: { n: number }) {
  return (
    <span
      className="flex size-12 items-center justify-center bg-gold font-display text-2xl font-bold text-navy"
      aria-hidden="true"
    >
      {n}
    </span>
  );
}

function CalendarButtons({ events, label }: { events: VotePlanEvent[]; label: string }) {
  return (
    <div className="mt-4">
      <a
        href={events.length > 1 ? "/calendar/covington-vote-early-2027.ics" : "/calendar/covington-election-day-2027.ics"}
        className="btn btn-navy gap-2"
      >
        <CalendarPlus className="size-5" aria-hidden="true" /> {label}
      </a>
      <p className="mt-2 text-sm text-muted">Works with iPhone, Android and Outlook calendars, with a reminder the day before.</p>
      <p className="mt-3 text-sm">
        Use Google Calendar?{" "}
        {events.map((event, index) => (
          <span key={event.id}>
            {index ? " · " : ""}
            <a
              href={googleCalendarUrl(event)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline decoration-gold underline-offset-4"
            >
              {event.id === "early-voting" ? "Add early voting" : "Add Election Day"}
            </a>
          </span>
        ))}
      </p>
    </div>
  );
}
