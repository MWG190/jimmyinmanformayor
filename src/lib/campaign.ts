export const PRIMARY = new Date("2027-04-17T07:00:00-05:00");
export const GENERAL = new Date("2027-05-29T07:00:00-05:00");

export const SITE_URL = "https://jimmyinmanformayor.com";
export const SITE_NAME = "Jimmy Inman for Mayor";

/** Page title helper: "About Jimmy · Jimmy Inman for Mayor". */
export function pageTitle(title?: string) {
  return title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Covington, Louisiana`;
}

export const election = {
  primary: "Saturday, April 17, 2027",
  general: "Saturday, May 29, 2027",
  earlyVoting: "April 3–10, 2027",
  registration: "March 17, 2027",
} as const;

export const contact = {
  email: "inmanformayor@gmail.com",
  phone: "(985) 801-9750",
  phoneHref: "tel:+19858019750",
  street: "617 Lakewood Northshore Drive",
  cityStateZip: "Covington, LA 70433",
} as const;

/**
 * Online donation page (ActBlue, WinRed, Anedot, etc.). Leave empty until the
 * campaign has one: the Donate page then shows the check-by-mail option only.
 */
export const DONATE_URL = "";

/** Social profiles. Empty entries are not shown. */
export const social = {
  facebook: "",
  instagram: "",
} as const;

/**
 * Volunteer and "Get updates" sign-ups are saved to the campaign's Supabase
 * database (project "inman-campaign", table "signups"). The key below is
 * Supabase's public "publishable" key: it can only add sign-ups, never read,
 * change or delete them.
 */
export const SUPABASE_REST = "https://ytrxgdrslnlcdjvzuvhf.supabase.co/rest/v1";
export const SIGNUPS_ENDPOINT = `${SUPABASE_REST}/signups`;
export const SIGNUPS_KEY = "sb_publishable_aZzFGB9-kcu35273WGD8og_0bq5dX4B";

export const nav = [
  { to: "/about", label: "About" },
  { to: "/record", label: "Jimmy’s Record" },
  { to: "/priorities", label: "Priorities" },
  { to: "/news", label: "News" },
  { to: "/events", label: "Events" },
  { to: "/vote", label: "Vote" },
] as const;

export const pillars = [
  {
    title: "Community",
    promise: "Covington has been Jimmy’s home since 1973. He will lead it like a neighbor.",
    proof: "32 years teaching and 25 years coaching at Covington High. Three generations of Covington ties, formed in the pew, on the field, and around kitchen tables.",
  },
  {
    title: "Continuity",
    promise: "Keep what is working and build on it, with no learning curve on day one.",
    proof: "On the council since 2023, already working with Public Works, the Covington Police and Fire Departments, and city administrative staff.",
  },
  {
    title: "Commitment",
    promise: "Follow the work through, the way a coach runs a season: study it, assess it, finish it.",
    proof: "Helped stop the Mile Branch concrete canal. Shaped the Tyler & Jefferson corridor study so the city can seek funding.",
  },
] as const;

export const record = [
  {
    title: "Mile Branch",
    copy: "Jimmy joined residents and city leaders in opposing a proposed concrete channel along Mile Branch.",
    link: { hash: "topic=water&record=mile", label: "Read the Mile Branch update" },
  },
  {
    title: "Tyler & Jefferson",
    copy: "Worked with the administration on a corridor study of Tyler Street and Jefferson Avenue, two thoroughfares that serve schools, churches, and administrative and judicial offices. The study was scoped so the city can seek Regional Planning Commission funding if eligible.",
    link: { hash: "topic=roads&record=study", label: "See the traffic study" },
  },
  {
    title: "Drainage",
    copy: "Brought multiple city departments and the parish government together on drainage along Mile Branch and Simpson Creek — with Public Works, the Covington Fire Department, Parish Councilman Larry Rolling, and St. Tammany Parish staff.",
    link: { hash: "topic=water", label: "Explore drainage stories" },
  },
  {
    title: "Public safety",
    copy: "Worked with the Covington Police Department on speed mitigation, increased patrols, and a youth education program on the rules of the road. As a councilman, he has been a neighborhood liaison on noise and school traffic.",
    link: { hash: "topic=safe", label: "Explore public safety stories" },
  },
] as const;

/** Homepage quote (option 2, "Accountability", from the v3.3 mockup). */
export const homeQuote =
  "When you call City Hall with a concern, you deserve someone who listens, someone who follows through, and someone who calls you back. That’s the responsibility I believe comes with being your mayor.";

export const highlights = [
  {
    title: "Mile Branch",
    copy: "Jimmy joined residents and city leaders in opposing a proposed concrete channel along Mile Branch.",
  },
  {
    title: "Tyler & Jefferson",
    copy: "A corridor study for the streets that carry our schools, churches and courthouse, shaped so the city can seek Regional Planning Commission funding.",
  },
  {
    title: "Drainage",
    copy: "Mile Branch and Simpson Creek: multiple city departments and the parish government working together. Synergy in action.",
  },
  {
    title: "Public safety",
    copy: "Speed mitigation, more patrols, and a youth lesson on the rules of the road, plus a voice for neighbors on noise and school traffic.",
  },
] as const;

export const priorities = [
  {
    title: "Lead what is already working",
    copy: "Covington, like our stately oaks, has not only survived. It has flourished. The task is to keep leading this community into the future without abandoning a winning formula.",
  },
  {
    title: "Drainage, tended together",
    copy: "Mile Branch and Simpson Creek show what works: multiple city departments and the parish government working together.",
  },
  {
    title: "Keep the corridors moving",
    copy: "Tyler and Jefferson carry schools, churches, and the courthouse. The corridor study is meant to help the city seek funding if it is eligible.",
  },
  {
    title: "Safety close to home",
    copy: "Speed, patrols, and a youth lesson on the rules of the road. Neighborhood concerns, including noise and school traffic, deserve someone who will carry them in.",
  },
] as const;

export const helpOptions = [
  "Walk a neighborhood",
  "Host a coffee",
  "Yard sign",
  "Share with friends",
  "Just keep me updated",
] as const;

export const ways = [
  { title: "Walk a block", copy: "A conversation on your block is still how neighbors find their way." },
  { title: "Host a coffee", copy: "A kitchen table is the right size for this campaign." },
  { title: "Yard sign", copy: "A sign with the water tower tells your street you are with Jimmy." },
  { title: "Tell a neighbor", copy: "If Jimmy was your teacher, your coach, or your councilman, say so." },
] as const;

export const photos = [
  {
    src: "/photos/podium.webp",
    alt: "Jimmy Inman speaking at a City of Covington podium",
    caption: "At the city podium",
  },
  {
    src: "/photos/commencement.webp",
    alt: "Jimmy Inman in academic regalia with a smiling graduate giving a thumbs-up",
    caption: "Commencement day",
  },
  {
    src: "/photos/students.webp",
    alt: "Jimmy Inman with two medal-winning students in a Covington High gym",
    caption: "Recognizing student athletes",
  },
  {
    src: "/photos/family-stadium.webp",
    alt: "Jimmy Inman and his wife Gina at a night game",
    caption: "Jimmy and Gina",
  },
] as const;

export const stats = [
  { value: "32", label: "Years teaching" },
  { value: "25", label: "Years coaching" },
  { value: "2023", label: "On the council since" },
  { value: "U.S. Navy", label: "Awarded an Armed Forces Expeditionary Service Medal" },
] as const;

export const posts = [
  {
    slug: "announcement",
    date: "October 2, 2026",
    title: "Covington Councilman Jimmy Inman announces candidacy for Mayor",
    summary:
      "Educator, coach, Navy veteran, and District D representative says the city needs a mayor who will be a steward for our future.",
  },
] as const;
