import { useState } from "react";
import { contact, helpOptions } from "@/lib/campaign";
import { saveSignup, type SubmitState } from "@/lib/forms";

const label = "grid gap-1 text-sm font-semibold text-navy";

export function VolunteerForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [name, setName] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("_honey") ?? "")) return;
    const first = String(data.get("name") ?? "").trim();
    setName(first.split(" ")[0] ?? "");
    setState("sending");
    try {
      await saveSignup({
        kind: "volunteer",
        name: first,
        email: String(data.get("email") ?? "").trim(),
        phone: String(data.get("phone") ?? "").trim(),
        neighborhood: String(data.get("neighborhood") ?? "").trim(),
        help: data.getAll("help").map(String),
        message: String(data.get("message") ?? "").trim(),
      });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-2xl border border-line bg-cream p-6" role="status">
        <h3 className="text-3xl text-navy">Thank you{name ? `, ${name}` : ""}.</h3>
        <p className="mt-3 leading-relaxed">
          You’re on the campaign’s list. Someone will reach out soon. Questions before then? Call{" "}
          <a href={contact.phoneHref} className="font-semibold text-navy underline decoration-gold underline-offset-4">
            {contact.phone}
          </a>
          .
        </p>
        <button
          type="button"
          className="mt-5 text-sm font-semibold text-gold-deep underline underline-offset-4"
          onClick={() => setState("idle")}
        >
          Sign up another person
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-line bg-cream p-6" aria-label="Volunteer sign-up">
      <h2 className="text-3xl text-navy">Volunteer with Jimmy</h2>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className={label}>
        Name
        <input required name="name" autoComplete="name" className="field" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Email
          <input required type="email" name="email" autoComplete="email" className="field" />
        </label>
        <label className={label}>
          <span>
            Phone <span className="font-normal text-muted">(optional)</span>
          </span>
          <input type="tel" name="phone" autoComplete="tel" className="field" />
        </label>
      </div>
      <label className={label}>
        <span>
          Neighborhood <span className="font-normal text-muted">(optional)</span>
        </span>
        <input name="neighborhood" placeholder="River Forest, Division of St. John, downtown…" className="field" />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold text-navy">How would you like to help? Pick any.</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {helpOptions.map((item) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-field bg-paper px-4 py-2 text-sm font-semibold text-navy has-checked:border-navy has-checked:bg-navy has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy"
            >
              <input type="checkbox" name="help" value={item} className="sr-only" />
              {item}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={label}>
        <span>
          Anything Jimmy should hear <span className="font-normal text-muted">(optional)</span>
        </span>
        <textarea name="message" rows={4} className="field h-auto py-2" />
      </label>
      <button type="submit" disabled={state === "sending"} className="btn btn-primary text-base disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Sign me up"}
      </button>
      {state === "error" ? (
        <p className="text-sm font-semibold text-red-800" role="alert">
          That didn’t go through. Please try again, or call {contact.phone} or email {contact.email}.
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-muted">
          Your details go only to the campaign. They are never sold or shared. See our{" "}
          <a href="/privacy" className="underline">
            privacy note
          </a>
          .
        </p>
      )}
    </form>
  );
}
