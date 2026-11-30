import { FORM_ENDPOINT } from "@/lib/campaign";

export type SubmitState = "idle" | "sending" | "sent" | "error";

/**
 * Email a form submission to the campaign inbox (see FORM_ENDPOINT).
 * Throws when the message was not accepted, so the form can show an error
 * instead of a false "you're on the list".
 */
export async function sendToCampaign(subject: string, fields: Record<string, string>) {
  const response = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...fields,
      _subject: subject,
      _template: "table",
      _captcha: "false",
    }),
  });
  const result = (await response.json().catch(() => ({}))) as { success?: string | boolean };
  if (!response.ok || String(result.success) !== "true") {
    throw new Error("The sign-up was not delivered.");
  }
}
