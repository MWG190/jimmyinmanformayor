/**
 * Dates for the April 17, 2027 municipal primary in Covington, from the
 * Louisiana Secretary of State's 2027 elections calendar
 * (sos.la.gov ElectionsCalendar2027.pdf, checked Dec 29, 2026). The state
 * notes all dates can be changed by the Legislature.
 */
export const voteDates = {
  registerInPerson: "2027-03-17",
  registerOnline: "2027-03-27",
  earlyVotingStart: "2027-04-03",
  earlyVotingEnd: "2027-04-10",
  mailBallotRequest: "2027-04-13",
  primary: "2027-04-17",
  general: "2027-05-29",
} as const;

/** The state's voter portal: registration, polling place and sample ballot. */
export const VOTER_PORTAL = "https://voterportal.sos.la.gov/";

export type VotePlanEvent = {
  id: string;
  title: string;
  description: string;
  /** All-day: YYYY-MM-DD start and end (inclusive). Timed: local Central times. */
  allDay?: { start: string; end: string };
  timed?: { date: string; start: string; end: string };
};

const portalLine = `Check your polling place and registration: ${VOTER_PORTAL}`;

export const planEvents: Record<"early" | "electionDay" | "registration", VotePlanEvent> = {
  registration: {
    id: "register",
    title: "Last day to register to vote (in person or by mail)",
    description: `Louisiana's in-person and mail registration deadline for the April 17 Covington primary. Online registration through GeauxVote stays open until March 27. ${portalLine}`,
    allDay: { start: voteDates.registerInPerson, end: voteDates.registerInPerson },
  },
  early: {
    id: "early-voting",
    title: "Early voting: Covington municipal primary",
    description: `Early voting runs April 3 to 10, 2027, 8:30 AM to 6 PM, at your parish registrar of voters' early voting locations. Closed Sunday, April 4. Vote Jimmy Inman for Mayor. ${portalLine}`,
    allDay: { start: voteDates.earlyVotingStart, end: voteDates.earlyVotingEnd },
  },
  electionDay: {
    id: "election-day",
    title: "Election Day: vote Jimmy Inman for Mayor",
    description: `Covington municipal primary. Polls are open 7 AM to 8 PM. Bring a photo ID. ${portalLine}`,
    timed: { date: voteDates.primary, start: "07:00", end: "20:00" },
  },
};

const compact = (date: string) => date.replaceAll("-", "");

function nextDay(date: string) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** Escape text for an iCalendar property value, folded to 75-octet lines. */
function icsText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function fold(line: string) {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = ` ${rest.slice(74)}`;
  }
  out.push(rest);
  return out.join("\r\n");
}

/**
 * An .ics calendar file holding the given events, with a reminder the day before.
 * The files in public/calendar/ were made with this; remake them if a date changes.
 */
export function buildIcs(events: VotePlanEvent[]) {
  const stamp = "20261229T000000Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Jimmy Inman for Mayor//Vote plan//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    "TZID:America/Chicago",
    "BEGIN:DAYLIGHT",
    "TZOFFSETFROM:-0600",
    "TZOFFSETTO:-0500",
    "TZNAME:CDT",
    "DTSTART:19700308T020000",
    "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU",
    "END:DAYLIGHT",
    "BEGIN:STANDARD",
    "TZOFFSETFROM:-0500",
    "TZOFFSETTO:-0600",
    "TZNAME:CST",
    "DTSTART:19701101T020000",
    "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU",
    "END:STANDARD",
    "END:VTIMEZONE",
  ];
  for (const event of events) {
    lines.push("BEGIN:VEVENT", `UID:${event.id}-2027@jimmyinmanformayor.com`, `DTSTAMP:${stamp}`);
    if (event.allDay) {
      lines.push(`DTSTART;VALUE=DATE:${compact(event.allDay.start)}`, `DTEND;VALUE=DATE:${compact(nextDay(event.allDay.end))}`);
    } else if (event.timed) {
      const day = compact(event.timed.date);
      lines.push(
        `DTSTART;TZID=America/Chicago:${day}T${event.timed.start.replace(":", "")}00`,
        `DTEND;TZID=America/Chicago:${day}T${event.timed.end.replace(":", "")}00`,
      );
    }
    lines.push(
      `SUMMARY:${icsText(event.title)}`,
      `DESCRIPTION:${icsText(event.description)}`,
      "URL:https://jimmyinmanformayor.com/vote",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsText(event.title)}`,
      "TRIGGER:-P1D",
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return `${lines.map(fold).join("\r\n")}\r\n`;
}

/** Save an .ics file on the visitor's device (opens the calendar app on phones). */
export function downloadIcs(events: VotePlanEvent[], filename: string) {
  const blob = new Blob([buildIcs(events)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** A Google Calendar "add event" link for one event. */
export function googleCalendarUrl(event: VotePlanEvent) {
  let dates = "";
  if (event.allDay) dates = `${compact(event.allDay.start)}/${compact(nextDay(event.allDay.end))}`;
  else if (event.timed) {
    const day = compact(event.timed.date);
    dates = `${day}T${event.timed.start.replace(":", "")}00/${day}T${event.timed.end.replace(":", "")}00`;
  }
  const params = new URLSearchParams({ action: "TEMPLATE", text: event.title, details: event.description, dates });
  if (event.timed) params.set("ctz", "America/Chicago");
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** Whole days from now until a Central-time date (YYYY-MM-DD), never below zero. */
export function daysUntil(date: string, now = Date.now()) {
  const target = new Date(`${date}T00:00:00-05:00`).getTime();
  return Math.max(0, Math.ceil((target - now) / 86_400_000));
}
