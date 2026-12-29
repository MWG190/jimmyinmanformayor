import { SIGNUPS_ENDPOINT, SIGNUPS_KEY, SUPABASE_REST } from "@/lib/campaign";

export type SubmitState = "idle" | "sending" | "sent" | "error";

export type Signup = {
  kind: "volunteer" | "updates";
  email: string;
  name?: string;
  phone?: string;
  neighborhood?: string;
  help?: string[];
  message?: string;
};

/**
 * Save a sign-up to the campaign's database (see SIGNUPS_ENDPOINT).
 * Throws when it was not saved, so the form shows an error instead of a
 * false "thank you". Gives up after 15 seconds rather than hanging.
 */
export async function saveSignup(signup: Signup) {
  const clean = Object.fromEntries(
    Object.entries(signup).filter(([, value]) => (Array.isArray(value) ? value.length : value)),
  );
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const response = await fetch(SIGNUPS_ENDPOINT, {
      method: "POST",
      signal: controller.signal,
      headers: {
        apikey: SIGNUPS_KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(clean),
    });
    if (!response.ok) throw new Error(`Sign-up not saved (${response.status}).`);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Add one row to a campaign table that the website may only add to
 * (yard_sign_requests, issue_votes, supporters). Empty fields are left out.
 * Throws a SaveError when the row was not saved, and gives up after 15 seconds.
 */
export async function addRow(table: "yard_sign_requests" | "issue_votes" | "supporters", row: Record<string, unknown>) {
  const clean = Object.fromEntries(Object.entries(row).filter(([, value]) => value !== "" && value != null));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const response = await fetch(`${SUPABASE_REST}/${table}`, {
      method: "POST",
      signal: controller.signal,
      headers: { apikey: SIGNUPS_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(clean),
    });
    if (!response.ok) throw new SaveError(response.status);
  } finally {
    clearTimeout(timer);
  }
}

/** A row the database refused. `status` 409 means it was already there (a repeat vote). */
export class SaveError extends Error {
  status: number;
  constructor(status: number) {
    super(`Not saved (${status}).`);
    this.status = status;
  }
}

/**
 * Call one of the two read-only database functions the website may use
 * (issue_poll_results, supporter_wall). They return totals and approved names only.
 */
export async function readPublic<T>(fn: "issue_poll_results" | "supporter_wall"): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const response = await fetch(`${SUPABASE_REST}/rpc/${fn}`, {
      method: "POST",
      signal: controller.signal,
      headers: { apikey: SIGNUPS_KEY, "Content-Type": "application/json" },
      body: "{}",
    });
    if (!response.ok) throw new Error(`Could not load (${response.status}).`);
    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}
