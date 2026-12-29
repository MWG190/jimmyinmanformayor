import { useState } from "react";
import { saveSignup, type SubmitState } from "@/lib/forms";

/** Two-field "Get updates" sign-up. `tone` picks colors for light or navy backgrounds. */
export function UpdatesSignup({ tone = "light", id = "updates" }: { tone?: "light" | "dark"; id?: string }) {
  const [state, setState] = useState<SubmitState>("idle");
  const dark = tone === "dark";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("_honey") ?? "")) return;
    setState("sending");
    try {
      await saveSignup({
        kind: "updates",
        email: String(data.get("email") ?? "").trim(),
        phone: String(data.get("phone") ?? "").trim(),
      });
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <p role="status" className={`text-base font-semibold ${dark ? "text-gold" : "text-navy"}`}>
        You’re signed up. Thanks for staying in touch with the campaign.
      </p>
    );
  }

  const fieldTone = dark ? "border-gold/70 bg-navy-deep text-paper placeholder:text-cream/60" : "";

  return (
    <form onSubmit={onSubmit} aria-label="Get campaign updates" className="grid gap-3">
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr_auto]">
        <label className="grid">
          <span className="sr-only">Email</span>
          <input required type="email" name="email" id={`${id}-email`} autoComplete="email" placeholder="Email" className={`field ${fieldTone}`} />
        </label>
        <label className="grid">
          <span className="sr-only">Mobile phone (optional)</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="Mobile (optional)"
            aria-describedby={`${id}-sms`}
            className={`field ${fieldTone}`}
          />
        </label>
        <button type="submit" disabled={state === "sending"} className="btn btn-primary disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Get updates"}
        </button>
      </div>
      <p id={`${id}-sms`} className={`text-xs leading-relaxed ${dark ? "text-cream/80" : "text-muted"}`}>
        If you add a mobile number, the campaign may text you updates. Reply STOP to opt out. Message and data rates may
        apply.
      </p>
      {state === "error" ? (
        <p role="alert" className={`text-sm font-semibold ${dark ? "text-gold" : "text-red-800"}`}>
          That didn’t go through. Please try again in a moment.
        </p>
      ) : null}
    </form>
  );
}
