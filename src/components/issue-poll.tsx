import { useEffect, useId, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { addRow, readPublic, saveSignup, SaveError, type SubmitState } from "@/lib/forms";

/**
 * "What matters most to you?" poll. One vote per browser (a random id kept in
 * localStorage, unique in the database). Results come back as rounded
 * percentages only, from the issue_poll_results database function.
 */
const options = [
  {
    id: "drainage",
    label: "Drainage and flooding",
    hint: "Mile Branch, Blue Swamp and Simpson Creek, plus clogged ditches, drains and culverts",
    more: { to: "/record", hash: "topic=water", label: "See Jimmy’s work on drainage" },
  },
  {
    id: "roads",
    label: "Traffic and roads",
    hint: "Tyler Street and Jefferson Avenue, LA 21, potholes and sidewalks",
    more: { to: "/record", hash: "topic=roads", label: "See Jimmy’s work on traffic and roads" },
  },
  {
    id: "safety",
    label: "Public safety",
    hint: "Slower streets near schools, patrols where neighbors ask, and police who answer fast",
    more: { to: "/record", hash: "topic=safe", label: "See Jimmy’s work on public safety" },
  },
  {
    id: "economy",
    label: "Economic development and downtown",
    hint: "Local businesses, shopping local, and events that bring visitors to Covington",
    more: { to: "/record", hash: "topic=civic&record=events", label: "Read “Covington, the event city”" },
  },
  {
    id: "parks",
    label: "Parks and neighborhoods",
    hint: "Gallagher Park, our oaks, and a say in what gets built near home",
    more: { to: "/record", hash: "topic=local", label: "See Jimmy’s work in our neighborhoods" },
  },
  {
    id: "services",
    label: "City services and spending",
    hint: "Water and sewer, Public Works, and a city budget that keeps what works working",
    more: { to: "/record", hash: "topic=money", label: "See Jimmy’s work on city government" },
  },
] as const;

type OptionId = (typeof options)[number]["id"];
type Result = { issue: OptionId; percent: number };
type Saved = { token: string; issue?: OptionId };

const STORE = "inman-poll-vote";

function readSaved(): Saved | null {
  try {
    const raw = localStorage.getItem(STORE);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

function writeSaved(saved: Saved) {
  try {
    localStorage.setItem(STORE, JSON.stringify(saved));
  } catch {
    // Private browsing can refuse storage. The vote still counts once in the database.
  }
}

function newToken() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  // Older browsers: a v4-shaped id from Math.random. Only used to stop repeat votes.
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export function IssuePoll() {
  const [choice, setChoice] = useState<OptionId | "">("");
  const [voted, setVoted] = useState<Saved | null>(null);
  const [peeking, setPeeking] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [results, setResults] = useState<Result[] | null>(null);
  const [resultsError, setResultsError] = useState(false);
  // Move focus to the results only after the visitor votes or asks to see them, not on page load.
  const [acted, setActed] = useState(false);
  const headingId = useId();

  // A visitor who already voted on this browser sees the results straight away.
  useEffect(() => {
    const saved = readSaved();
    if (saved?.issue) setVoted(saved);
  }, []);

  const showResults = Boolean(voted) || peeking;

  useEffect(() => {
    if (!showResults) return;
    let live = true;
    setResultsError(false);
    readPublic<Result[]>("issue_poll_results")
      .then((rows) => live && setResults(rows))
      .catch(() => live && setResultsError(true));
    return () => {
      live = false;
    };
  }, [showResults, voted]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!choice) return;
    setState("sending");
    const token = readSaved()?.token ?? newToken();
    try {
      await addRow("issue_votes", { issue: choice, voter_token: token });
      const saved = { token, issue: choice };
      writeSaved(saved);
      setActed(true);
      setVoted(saved);
      setState("idle");
    } catch (error) {
      if (error instanceof SaveError && error.status === 409) {
        // This browser voted before. Show the results without claiming a pick.
        writeSaved({ token });
        setActed(true);
        setVoted({ token });
        setState("idle");
      } else {
        setState("error");
      }
    }
  }

  return (
    <section className="border-b border-line" aria-labelledby={headingId}>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <div>
          <p className="kicker">Your voice</p>
          <h2 id={headingId} className="mt-1 font-serif text-4xl font-normal tracking-tight text-navy sm:text-5xl">
            What matters most to you?
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">
            Pick the one issue you most want Covington’s next mayor to work on. Then see how your neighbors answered.
          </p>
        </div>

        <div>
          {showResults ? (
            <PollResults
              results={results}
              failed={resultsError}
              pick={voted?.issue}
              repeat={Boolean(voted && !voted.issue)}
              peeking={!voted}
              focusOnShow={acted}
              onBack={() => setPeeking(false)}
            />
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5">
              <fieldset className="grid gap-3">
                <legend className="sr-only">What matters most to you?</legend>
                {options.map((option) => {
                  const selected = choice === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl border px-5 py-3 transition-colors ${
                        selected ? "border-navy bg-cream" : "border-field bg-paper hover:border-navy"
                      }`}
                    >
                      <input
                        type="radio"
                        name="issue"
                        value={option.id}
                        checked={selected}
                        onChange={() => setChoice(option.id)}
                        className="size-5 shrink-0 accent-navy"
                      />
                      <span className="grid">
                        <span className="font-display text-2xl leading-tight font-bold text-navy">{option.label}</span>
                        <span className="text-muted">{option.hint}</span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <button type="submit" disabled={!choice || state === "sending"} className="btn btn-primary disabled:opacity-60">
                  {state === "sending" ? "Sending…" : "Cast my vote"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActed(true);
                    setPeeking(true);
                  }}
                  className="inline-flex min-h-11 items-center font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
                >
                  See results first
                </button>
              </div>
              {state === "error" ? (
                <p role="alert" className="text-sm font-semibold text-red-800">
                  Your vote didn’t go through. Please try again in a moment.
                </p>
              ) : (
                <p className="text-sm text-muted">One vote per browser. Your vote is anonymous.</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function PollResults({
  results,
  failed,
  pick,
  repeat,
  peeking,
  focusOnShow,
  onBack,
}: {
  results: Result[] | null;
  failed: boolean;
  pick?: OptionId;
  repeat: boolean;
  peeking: boolean;
  focusOnShow: boolean;
  onBack: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focusOnShow) headingRef.current?.focus();
  }, [focusOnShow]);
  const picked = options.find((option) => option.id === pick);
  const empty = results?.every((row) => row.percent === 0);
  const sorted = results
    ? [...options].sort((a, b) => percentOf(results, b.id) - percentOf(results, a.id))
    : options;

  return (
    <div className="grid gap-6">
      <div>
        <h3 ref={headingRef} tabIndex={-1} className="text-3xl text-navy focus:outline-none">
          {picked ? "Thanks for voting. Here’s how your neighbors answered." : "How your neighbors answered"}
        </h3>
        {repeat ? <p className="mt-1 text-muted">This browser has already voted, so we kept your first answer.</p> : null}
      </div>

      {failed ? (
        <p role="alert" className="font-semibold text-red-800">
          The results didn’t load. Please refresh the page to try again.
        </p>
      ) : !results ? (
        <p role="status" className="text-muted">
          Loading the results…
        </p>
      ) : empty ? (
        <p className="leading-relaxed">No votes yet. Be the first to say what matters most to you.</p>
      ) : (
        <ol className="grid gap-4">
          {sorted.map((option) => {
            const percent = percentOf(results, option.id);
            const mine = option.id === pick;
            return (
              <li key={option.id}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold text-navy">
                    {option.label}
                    {mine ? <span className="ml-2 rounded-full bg-navy px-2 py-0.5 text-xs font-bold text-paper">Your pick</span> : null}
                  </span>
                  <span className="font-display text-2xl font-bold text-navy tabular-nums">{percent}%</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-cream" aria-hidden="true">
                  <div
                    className={`poll-bar h-full rounded-full ${mine ? "bg-navy" : "bg-gold"}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {results && !empty ? (
        <p className="text-sm text-muted">Results so far, rounded to the nearest percent. This is not a scientific survey.</p>
      ) : null}

      {peeking ? (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center justify-self-start font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
        >
          Go back and vote
        </button>
      ) : null}

      {picked ? (
        <div className="grid gap-4 rounded-2xl border border-line bg-cream p-6">
          <Link
            to={picked.more.to}
            hash={picked.more.hash}
            className="inline-flex items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
          >
            {picked.more.label} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <PollUpdates issueLabel={picked.label} />
        </div>
      ) : null}
    </div>
  );
}

function percentOf(results: Result[], id: OptionId) {
  return results.find((row) => row.issue === id)?.percent ?? 0;
}

/** Optional email after voting, saved as a normal "Get updates" sign-up with the issue in the note. */
function PollUpdates({ issueLabel }: { issueLabel: string }) {
  const [state, setState] = useState<SubmitState>("idle");
  const fieldId = useId();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("_honey") ?? "")) return;
    setState("sending");
    try {
      await saveSignup({
        kind: "updates",
        email: String(data.get("email") ?? "").trim(),
        message: `Top issue in the website poll: ${issueLabel}`,
      });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <p role="status" className="font-semibold text-navy">
        You’re signed up. Thanks for staying in touch.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-2" aria-label="Get campaign updates">
      <label htmlFor={fieldId} className="font-semibold text-navy">
        Want updates from the campaign? <span className="font-normal text-muted">(optional)</span>
      </label>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <input required id={fieldId} type="email" name="email" autoComplete="email" placeholder="Email" className="field w-full min-w-0" />
        <button type="submit" disabled={state === "sending"} className="btn btn-navy disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Get updates"}
        </button>
      </div>
      {state === "error" ? (
        <p role="alert" className="text-sm font-semibold text-red-800">
          That didn’t go through. Please try again in a moment.
        </p>
      ) : (
        <p className="text-sm text-muted">
          The campaign keeps your email and the issue you picked, and uses them only to send you campaign news.
        </p>
      )}
    </form>
  );
}
