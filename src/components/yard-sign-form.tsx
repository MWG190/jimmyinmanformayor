import { useState } from "react";
import { contact } from "@/lib/campaign";
import { addRow, type SubmitState } from "@/lib/forms";

const label = "grid gap-1 text-sm font-semibold text-navy";
const optional = <span className="font-normal text-muted">(optional)</span>;

export function YardSignForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [problem, setProblem] = useState("");
  const [name, setName] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("_honey") ?? "")) return;
    const get = (key: string) => String(data.get(key) ?? "").trim();
    if (!get("email") && !get("phone")) {
      setProblem("Please add an email or a phone number so the team can set up the drop-off.");
      return;
    }
    setProblem("");
    setName(get("name").split(" ")[0] ?? "");
    setState("sending");
    try {
      await addRow("yard_sign_requests", {
        name: get("name"),
        street: get("street"),
        zip: get("zip"),
        neighborhood: get("neighborhood"),
        email: get("email"),
        phone: get("phone"),
        notes: get("notes"),
        permission_confirmed: data.get("permission") === "yes",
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
          Your sign request is in. A volunteer will reach out to set up a drop-off. Questions? Call{" "}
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
          Request another sign
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-line bg-cream p-6" aria-label="Yard sign request">
      <h2 className="text-3xl text-navy">Get a yard sign</h2>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className={label}>
        Name
        <input required name="name" autoComplete="name" maxLength={200} className="field" />
      </label>
      <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
        <label className={label}>
          Street address for the sign
          <input required name="street" autoComplete="street-address" minLength={3} maxLength={300} className="field w-full min-w-0" />
        </label>
        <label className={label}>
          ZIP
          <input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={10} placeholder="70433" className="field w-full min-w-0" />
        </label>
      </div>
      <label className={label}>
        <span>Neighborhood {optional}</span>
        <input name="neighborhood" maxLength={200} placeholder="River Forest, Division of St. John, downtown…" className="field" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Email
          <input type="email" name="email" autoComplete="email" maxLength={320} className="field" />
        </label>
        <label className={label}>
          Phone
          <input type="tel" name="phone" autoComplete="tel" maxLength={40} className="field" />
        </label>
      </div>
      <p className="-mt-2 text-xs text-muted">An email or a phone number is fine, so the team can set up the drop-off.</p>
      <label className={label}>
        <span>Anything the team should know {optional}</span>
        <textarea
          name="notes"
          rows={3}
          maxLength={2000}
          placeholder="Corner lot, where you’d like the sign, best time to drop off…"
          className="field h-auto py-2"
        />
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input required type="checkbox" name="permission" value="yes" className="mt-1 size-4 accent-navy" />
        <span>I own this property or have the owner’s permission to put a sign there.</span>
      </label>
      <button type="submit" disabled={state === "sending"} className="btn btn-primary h-auto min-h-12 py-2 text-base disabled:opacity-60">
        {state === "sending" ? (
          "Sending…"
        ) : (
          <span className="flex flex-wrap items-center justify-center gap-x-2 text-center">
            <span className="font-extrabold tracking-wide whitespace-nowrap">I’M INMAN –</span>
            <span className="whitespace-nowrap">Send my sign</span>
          </span>
        )}
      </button>
      {problem ? (
        <p className="text-sm font-semibold text-red-800" role="alert">
          {problem}
        </p>
      ) : state === "error" ? (
        <p className="text-sm font-semibold text-red-800" role="alert">
          That didn’t go through. Please try again, or call {contact.phone} or email {contact.email}.
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-muted">
          Your address is used only to deliver your sign and is never shown on this website. See our{" "}
          <a href="/privacy" className="underline">
            privacy note
          </a>
          .
        </p>
      )}
    </form>
  );
}
