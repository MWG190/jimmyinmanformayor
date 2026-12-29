import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { addRow, readPublic, type SubmitState } from "@/lib/forms";

/**
 * The I'M INMAN supporter wall. Names are added from the form below, wait for the
 * campaign's approval (supporters.approved in the database), and only then appear.
 * The website reads approved first names and neighborhoods only (supporter_wall()).
 */
type Wall = { total: number; names: { first_name: string; neighborhood: string }[] };

function useWall() {
  const [wall, setWall] = useState<Wall | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    readPublic<Wall>("supporter_wall")
      .then((data) => live && setWall(data))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);
  return { wall, failed };
}

function NameChips({ names }: { names: Wall["names"] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((person, index) => (
        <li
          key={`${person.first_name}-${person.neighborhood}-${index}`}
          className="rounded-full border border-line bg-paper px-4 py-2 leading-tight"
        >
          <span className="font-semibold text-navy">{person.first_name}</span>
          <span className="text-muted"> · {person.neighborhood}</span>
        </li>
      ))}
    </ul>
  );
}

function countLine(total: number) {
  return total === 1 ? "1 neighbor so far" : `${total.toLocaleString("en-US")} neighbors and counting`;
}

/** Full wall for the /supporters page. */
export function SupporterWallList() {
  const { wall, failed } = useWall();
  if (failed) return <p className="text-muted">The wall didn’t load. Please refresh the page to try again.</p>;
  if (!wall) return <p className="text-muted">Loading the wall…</p>;
  if (!wall.total) return <p className="text-lg leading-relaxed">No names yet. Add yours and be one of the first neighbors on the wall.</p>;
  return (
    <div className="grid gap-5">
      <p className="font-display text-3xl font-bold text-navy">{countLine(wall.total)}</p>
      <NameChips names={wall.names} />
    </div>
  );
}

/** Homepage band: the newest names and a link to add yours. */
export function SupporterWallTeaser() {
  const { wall } = useWall();
  const names = wall?.names.slice(0, 18) ?? [];
  return (
    <section className="border-b border-line bg-cream" aria-labelledby="wall-heading">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-12">
        <div>
          <p className="kicker">The I’m Inman wall</p>
          <h2 id="wall-heading" className="mt-1 font-serif text-4xl font-normal tracking-tight text-navy sm:text-5xl">
            Neighbors for Jimmy
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed">
            Add your first name and neighborhood to show you’re with Jimmy.
          </p>
          <Link to="/supporters" className="btn btn-primary mt-6">
            Add my name
          </Link>
        </div>
        <div>
          {wall && wall.total ? (
            <div className="grid gap-4">
              <p className="font-display text-3xl font-bold text-navy">{countLine(wall.total)}</p>
              <NameChips names={names} />
              {wall.total > names.length ? (
                <Link
                  to="/supporters"
                  className="inline-flex items-center gap-2 justify-self-start font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
                >
                  See everyone on the wall <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-muted/50 p-6">
              <p className="font-display text-3xl font-bold text-navy">Be one of the first</p>
              <p className="mt-2 leading-relaxed text-muted">
                The first neighbors to add their names will show here, like “Sarah · River Forest.”
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const label = "grid gap-1 text-sm font-semibold text-navy";

/** Opt-in form. New names are held until the campaign approves them. */
export function SupporterForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [name, setName] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("_honey") ?? "")) return;
    const firstName = String(data.get("first_name") ?? "").trim();
    setName(firstName);
    setState("sending");
    try {
      await addRow("supporters", {
        first_name: firstName,
        neighborhood: String(data.get("neighborhood") ?? "").trim(),
        consent_public: data.get("consent") === "yes",
      });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="self-start rounded-2xl border border-line bg-cream p-6" role="status">
        <h2 className="text-3xl text-navy">Thank you{name ? `, ${name}` : ""}.</h2>
        <p className="mt-3 leading-relaxed">
          Your name will show on the wall once the campaign has checked it. While you’re here, you can{" "}
          <Link to="/yard-signs" className="font-semibold text-navy underline decoration-gold underline-offset-4">
            ask for a yard sign
          </Link>{" "}
          or{" "}
          <Link to="/support" className="font-semibold text-navy underline decoration-gold underline-offset-4">
            volunteer
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 self-start rounded-2xl border border-line bg-cream p-6" aria-label="Add your name to the I’m Inman wall">
      <h2 className="text-3xl text-navy">Add your name</h2>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className={label}>
        <span>
          First name <span className="font-normal text-muted">(first name only)</span>
        </span>
        <input required name="first_name" autoComplete="given-name" maxLength={40} className="field" />
      </label>
      <label className={label}>
        Neighborhood
        <input
          required
          name="neighborhood"
          minLength={2}
          maxLength={60}
          placeholder="River Forest, downtown, Division of St. John…"
          className="field"
        />
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input required type="checkbox" name="consent" value="yes" className="mt-1 size-4 shrink-0 accent-navy" />
        <span>Show my first name and neighborhood on the I’m Inman wall on this website.</span>
      </label>
      <button type="submit" disabled={state === "sending"} className="btn btn-primary h-auto min-h-12 py-2 text-base disabled:opacity-60">
        {state === "sending" ? (
          "Sending…"
        ) : (
          <span className="flex flex-wrap items-center justify-center gap-x-2 text-center">
            <span className="font-extrabold tracking-wide whitespace-nowrap">I’M INMAN –</span>
            <span className="whitespace-nowrap">Add my name</span>
          </span>
        )}
      </button>
      {state === "error" ? (
        <p className="text-sm font-semibold text-red-800" role="alert">
          That didn’t go through. Please try again in a moment.
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-muted">
          Only your first name and neighborhood are shown, and the campaign checks each name before it goes up. See our{" "}
          <a href="/privacy" className="underline">
            privacy note
          </a>
          .
        </p>
      )}
    </form>
  );
}
