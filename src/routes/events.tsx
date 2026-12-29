import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, MapPin } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { contact, pageTitle } from "@/lib/campaign";
import { addRow, loadEvents, type CampaignEvent, type SubmitState } from "@/lib/forms";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: pageTitle("Events") },
      { name: "description", content: "Block walks, forums and meet-and-greets with Jimmy Inman. RSVP in one step." },
    ],
  }),
  component: EventsPage,
});

const central = "America/Chicago";
const dayFormat = new Intl.DateTimeFormat("en-US", { timeZone: central, weekday: "long", month: "long", day: "numeric" });
const timeFormat = new Intl.DateTimeFormat("en-US", { timeZone: central, hour: "numeric", minute: "2-digit" });
const monthFormat = new Intl.DateTimeFormat("en-US", { timeZone: central, month: "short" });
const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone: central, day: "numeric" });

function when(event: CampaignEvent) {
  const start = new Date(event.starts_at);
  const end = event.ends_at ? new Date(event.ends_at) : null;
  return `${dayFormat.format(start)} · ${timeFormat.format(start)}${end ? ` to ${timeFormat.format(end)}` : ""}`;
}

const kindLabel = (kind: string) => (kind === "event" ? "Event" : kind.replace(/\b\w/g, (c) => c.toUpperCase()));

function EventsPage() {
  const [events, setEvents] = useState<CampaignEvent[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadEvents()
      .then(setEvents)
      .catch(() => setFailed(true));
  }, []);

  return (
    <SiteShell>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <p className="kicker">Meet Jimmy</p>
          <h1 className="mt-2 max-w-3xl text-5xl leading-[0.95] text-navy sm:text-6xl">Events</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Block walks, forums and meet-and-greets around Covington. Pick one and RSVP in one step.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12" aria-live="polite">
          {failed ? (
            <p className="font-semibold text-navy">
              Events didn’t load. Please refresh the page, or call {contact.phone}.
            </p>
          ) : events === null ? (
            <p className="text-muted">Loading events…</p>
          ) : events.length === 0 ? (
            <div className="max-w-2xl">
              <h2 className="text-3xl text-navy">New events are coming soon</h2>
              <p className="mt-2 leading-relaxed">
                Sign up for campaign updates at the bottom of this page and you’ll hear about block walks and
                meet-and-greets first.
              </p>
            </div>
          ) : (
            <ul className="grid gap-6">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </ul>
          )}
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-10 sm:px-8">
          <div>
            <h2 className="text-3xl text-navy">Want Jimmy at your neighborhood or group?</h2>
            <p className="mt-1">
              Call {contact.phone} or email{" "}
              <a href={`mailto:${contact.email}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">
                {contact.email}
              </a>
              .
            </p>
          </div>
          <Link to="/support" className="btn btn-primary">
            Host a coffee
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}

function EventCard({ event }: { event: CampaignEvent }) {
  const [open, setOpen] = useState(false);
  const start = new Date(event.starts_at);
  return (
    <li className="grid gap-5 border border-line bg-paper p-5 sm:grid-cols-[5.5rem_1fr] sm:p-6">
      <div className="flex w-20 flex-col items-center self-start justify-center bg-navy py-3 text-paper" aria-hidden="true">
        <span className="text-sm font-bold tracking-widest text-gold uppercase">{monthFormat.format(start)}</span>
        <span className="font-display text-4xl leading-none font-bold">{dateFormat.format(start)}</span>
      </div>
      <div>
        {event.is_sample ? (
          <p className="mb-2 inline-block bg-red-100 px-2 py-1 text-xs font-bold tracking-wider text-red-800 uppercase">
            Sample for the preview, not a real event
          </p>
        ) : null}
        <p className="text-sm font-bold tracking-wider text-gold-deep uppercase">{kindLabel(event.kind)}</p>
        <h2 className="mt-1 text-3xl text-navy">{event.title}</h2>
        <p className="mt-2 flex items-start gap-2 font-semibold text-navy">
          <CalendarDays className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" /> {when(event)}
        </p>
        {event.location_name || event.address ? (
          <p className="mt-1 flex items-start gap-2">
            <MapPin className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
            <span>{[event.location_name, event.address].filter(Boolean).join(", ")}</span>
          </p>
        ) : null}
        {event.description ? <p className="mt-3 max-w-2xl leading-relaxed whitespace-pre-line">{event.description}</p> : null}
        {event.rsvp_open ? (
          open ? (
            <RsvpForm event={event} onClose={() => setOpen(false)} />
          ) : (
            <button type="button" className="btn btn-primary mt-5" onClick={() => setOpen(true)}>
              RSVP
            </button>
          )
        ) : (
          <p className="mt-4 text-sm font-semibold text-muted">RSVPs are closed for this event.</p>
        )}
      </div>
    </li>
  );
}

const label = "grid gap-1 text-sm font-semibold text-navy";

function RsvpForm({ event, onClose }: { event: CampaignEvent; onClose: () => void }) {
  const [state, setState] = useState<SubmitState>("idle");
  const [problem, setProblem] = useState("");
  const [name, setName] = useState("");

  async function onSubmit(form: React.FormEvent<HTMLFormElement>) {
    form.preventDefault();
    const data = new FormData(form.currentTarget);
    if (String(data.get("_honey") ?? "")) return;
    const get = (key: string) => String(data.get(key) ?? "").trim();
    if (!get("email") && !get("phone")) {
      setProblem("Please add an email or a phone number.");
      return;
    }
    setProblem("");
    setName(get("name").split(" ")[0] ?? "");
    setState("sending");
    try {
      await addRow("event_rsvps", {
        event_id: event.id,
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        guests: Number(get("guests") || 0),
      });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="mt-5 border-l-4 border-gold bg-cream p-4" role="status">
        <p className="font-display text-2xl font-bold text-navy">You’re on the list{name ? `, ${name}` : ""}.</p>
        <p className="mt-1">See you {dayFormat.format(new Date(event.starts_at))}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 grid max-w-xl gap-3 border-t border-line pt-5" aria-label={`RSVP for ${event.title}`}>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className={label}>
        Name
        <input required name="name" autoComplete="name" maxLength={200} className="field" />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={label}>
          Email
          <input type="email" name="email" autoComplete="email" maxLength={320} className="field" />
        </label>
        <label className={label}>
          Phone
          <input type="tel" name="phone" autoComplete="tel" maxLength={40} className="field" />
        </label>
      </div>
      <label className={`${label} w-40`}>
        Bringing guests?
        <select name="guests" defaultValue="0" className="field">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n === 0 ? "Just me" : `+${n}`}
            </option>
          ))}
        </select>
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="btn btn-primary disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Count me in"}
        </button>
        <button type="button" onClick={onClose} className="text-sm font-semibold text-navy underline underline-offset-4">
          Cancel
        </button>
      </div>
      {problem || state === "error" ? (
        <p className="text-sm font-semibold text-red-800" role="alert">
          {problem || `That didn’t go through. Please try again, or call ${contact.phone}.`}
        </p>
      ) : (
        <p className="text-xs text-muted">
          An email or a phone number is fine. Your details go only to the campaign.{" "}
          <a href="/privacy" className="underline">
            Privacy note
          </a>
        </p>
      )}
    </form>
  );
}
