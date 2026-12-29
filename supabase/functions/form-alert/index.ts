// Emails the campaign about a new yard sign request, event RSVP or supporter-wall name from the website.
// Called by database triggers with {"table": "...", "id": <row id>}. Like signup-alert,
// it looks the row up itself and marks it alerted, so callers can't choose the content
// and the same row is never emailed twice. Uses the same RESEND_API_KEY secret.
import { createClient } from "npm:@supabase/supabase-js@2";

const ALERT_TO = "inmanformayor@gmail.com";
const ALERT_FROM = "Inman Website <onboarding@resend.dev>";
const TABLES = ["yard_sign_requests", "event_rsvps", "supporters"] as const;
type Table = (typeof TABLES)[number];

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const central = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(iso).toLocaleString("en-US", { timeZone: "America/Chicago", ...opts });

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  let table: Table;
  let id: number;
  try {
    const body = await req.json();
    table = body.table;
    id = Number(body.id);
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  if (!TABLES.includes(table) || !Number.isInteger(id) || id <= 0) return new Response("Bad request", { status: 400 });

  const resendKey = Deno.env.get("RESEND_API_KEY");
  if (!resendKey) {
    console.error("RESEND_API_KEY is not set; no alert sent for", table, id);
    return new Response("Not configured", { status: 503 });
  }

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // Claim the row: only a row not yet alerted is returned, and it is marked in the same step.
  const { data: row, error } = await db
    .from(table)
    .update({ alerted_at: new Date().toISOString() })
    .eq("id", id)
    .is("alerted_at", null)
    .select("*")
    .maybeSingle();
  if (error) {
    console.error("Lookup failed", error);
    return new Response("Error", { status: 500 });
  }
  if (!row) return new Response("Already sent or not found", { status: 200 });

  const when = central(row.created_at, { dateStyle: "medium", timeStyle: "short" }) + " (Central)";
  let heading: string;
  let subject: string;
  let fields: [string, unknown][];
  let footer: string;

  if (table === "yard_sign_requests") {
    heading = "New yard sign request";
    subject = `New yard sign request: ${row.name}`;
    fields = [
      ["Name", row.name],
      ["Sign address", [row.street, row.zip].filter(Boolean).join(", ")],
      ["Neighborhood", row.neighborhood],
      ["Email", row.email],
      ["Phone", row.phone],
      ["Notes", row.notes],
      ["Owner or has permission", row.permission_confirmed ? "Yes" : "No"],
      ["Requested", when],
    ];
    footer = "All requests are in Supabase: inman-campaign &rarr; Table Editor &rarr; yard_sign_requests.";
  } else if (table === "supporters") {
    heading = "New name for the I'M INMAN wall";
    subject = `New I'M INMAN wall name to approve: ${row.first_name} (${row.neighborhood})`;
    fields = [
      ["First name", row.first_name],
      ["Neighborhood", row.neighborhood],
      ["Agreed to show it on the site", row.consent_public ? "Yes" : "No"],
      ["Added", when],
    ];
    footer =
      "This name is not on the website yet. To show it: Supabase &rarr; inman-campaign &rarr; Table Editor &rarr; supporters, find this row and set <b>approved</b> to true. To leave it off, do nothing.";
  } else {
    const { data: event } = await db.from("events").select("title, starts_at").eq("id", row.event_id).maybeSingle();
    const eventLine = event
      ? `${event.title} (${central(event.starts_at, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })})`
      : `Event #${row.event_id}`;
    heading = "New event RSVP";
    subject = `New event RSVP: ${row.name}${event ? ` for ${event.title}` : ""}`;
    fields = [
      ["Event", eventLine],
      ["Name", row.name],
      ["Guests", row.guests ? `+${row.guests}` : "Just them"],
      ["Email", row.email],
      ["Phone", row.phone],
      ["Note", row.note],
      ["RSVP'd", when],
    ];
    footer = "All RSVPs are in Supabase: inman-campaign &rarr; Table Editor &rarr; event_rsvps.";
  }

  const shown = fields.filter(([, v]) => v);
  const rows = shown
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#5c6573;vertical-align:top"><b>${esc(k)}</b></td><td style="padding:6px 0">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;color:#162033"><h2 style="color:#001333;margin:0 0 12px">${heading}</h2><table style="border-collapse:collapse;font-size:15px">${rows}</table><p style="color:#5c6573;font-size:13px;margin-top:18px">From jimmyinmanformayor.com. ${footer}</p></div>`;
  const text = shown.map(([k, v]) => `${k}: ${v}`).join("\n");

  const send = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ALERT_FROM,
      to: [ALERT_TO],
      ...(row.email ? { reply_to: row.email } : {}),
      subject,
      html,
      text,
    }),
  });
  if (!send.ok) {
    // Release the claim so a retry can send it.
    await db.from(table).update({ alerted_at: null }).eq("id", id);
    console.error("Resend failed", send.status, await send.text());
    return new Response("Send failed", { status: 502 });
  }
  return new Response("Sent", { status: 200 });
});
