import { SIGNUPS_ENDPOINT, SIGNUPS_KEY } from "@/lib/campaign";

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
