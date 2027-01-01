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
  facebook: "https://www.facebook.com/people/Jimmy-Inman-For-Mayor/100089385171764/",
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

/** Homepage quote (Matt's wording, Dec 30). */
export const homeQuote =
  "Experience teaches that leadership is measured in outcomes: the question answered, the problem resolved, the promise kept. I have spent my life putting in the work to accomplish positive outcomes, and I will continue to do so as your mayor.";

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
  { value: "Navy veteran", label: "Armed Forces Expeditionary Medal" },
] as const;

/**
 * News list, newest first. A post with `to` links straight to that page of the site;
 * one without links to its article at /news/<slug>.
 */
export type Post = { slug: string; date: string; title: string; summary: string; to?: string };

export const posts: readonly Post[] = [
  {
    slug: "record-launch",
    date: "December 29, 2026",
    title: "Explore Jimmy’s Record by topic, place or year",
    summary:
      "A new interactive page gathers more than 40 stories from Jimmy’s work on the City Council, in the classroom and in the community, each linked to council minutes or another source.",
    to: "/record",
  },
  {
    slug: "voter-tools",
    date: "December 29, 2026",
    title: "See Jimmy’s work on your street, and make your plan to vote",
    summary:
      "Type your street to see the work closest to home. Then pick when you’ll vote, add the date to your calendar, or ask for a yard sign.",
    to: "/near-you",
  },
  {
    slug: "announcement",
    date: "October 2, 2026",
    title: "Covington Councilman Jimmy Inman announces candidacy for Mayor",
    summary:
      "Educator, coach, Navy veteran, and District D representative says the city needs a mayor who will be a steward for our future.",
  },
];

/**
 * The four issues, as one source for the homepage tabs and the Priorities cards.
 * "done" and "asMayor" reuse the approved copy above (record, priorities, pillars).
 * Each step links to its story in Jimmy's Record (/record#topic=…&record=…);
 * the topic must be one of that story's tags in public/record/projects.json.
 */
export type IssueStep = { when: string; text: string; topic: string; story: string };
export type Issue = {
  id: string;
  tab: string;
  title: string;
  done: string;
  asMayor: string;
  topic: string;
  storiesLabel: string;
  photo?: { src: string; alt: string; position?: string };
  icon?: string;
  /** Short place line shown on the drawn tile when there is no photo. */
  place?: string;
  steps: IssueStep[];
};

export const issueIcons = {
  water: "M12 2C8 8 5 10 5 15a7 7 0 0 0 14 0c0-5-3-7-7-13ZM9 15q0 3 3 3",
  roads: "M3 21 8 3m13 18L16 3M12 4v3m0 4v3m0 4v3",
} as const;

export const issues: Issue[] = [
  {
    id: "drainage",
    tab: "Drainage",
    title: priorities[1].title,
    done: `${record[0].copy} ${record[2].copy}`,
    asMayor: priorities[1].copy,
    topic: "water",
    storiesLabel: "Read the drainage stories",
    icon: issueIcons.water,
    place: "Mile Branch · Simpson Creek",
    steps: [
      { when: "Dec 2023", text: "Joined residents and city leaders in opposing a concrete channel at Mile Branch.", topic: "water", story: "mile" },
      { when: "Jun 2025", text: "Reported progress on the drainage pond behind Lakewood Northshore.", topic: "water", story: "lakewood" },
      { when: "Sep 2025", text: "Credited the Public Works crew that cleared a clogged drain line in the Village by hand.", topic: "water", story: "village" },
      { when: "Jun 2026", text: "Explained how crews keep water moving on nearly level West St. Mary Drive.", topic: "water", story: "mary" },
    ],
  },
  {
    id: "corridors",
    tab: "Tyler & Jefferson",
    title: priorities[2].title,
    done: record[1].copy,
    asMayor: priorities[2].copy,
    topic: "roads",
    storiesLabel: "Read the transportation stories",
    icon: issueIcons.roads,
    place: "Tyler Street · Jefferson Avenue",
    steps: [
      { when: "Aug 2024", text: "Explained the state funding agreement for a roundabout at LA 21 and Tyler Street. Approved 6–0.", topic: "roads", story: "roundabout" },
      { when: "Jun 2025", text: "Seconded the state agreement for the 21st Avenue and Tyler Street intersection. Approved 6–0.", topic: "roads", story: "tyler-21st" },
      { when: "Dec 2025", text: "Reported pothole and rut repairs along Jefferson Avenue.", topic: "roads", story: "jefferson" },
      { when: "May 2026", text: "Explained the car counts on Tyler and Jefferson that can support a funding request.", topic: "roads", story: "study" },
    ],
  },
  {
    id: "safety",
    tab: "Public safety",
    title: priorities[3].title,
    done: record[3].copy,
    asMayor: priorities[3].copy,
    topic: "safe",
    storiesLabel: "Read the public safety stories",
    photo: {
      src: "/photos/storm-response.webp",
      alt: "Police and fire crews close a road after a storm",
      position: "62% 55%",
    },
    steps: [
      { when: "May 2025", text: "Raised neighbors’ speeding concerns off Tyler Street and thanked police for more patrols.", topic: "safe", story: "patrols" },
      { when: "Jun 2025", text: "Said another traffic officer could give speeding drivers second thoughts. The budget amendment passed 7–0.", topic: "safe", story: "traffic-officer" },
      { when: "Feb 2026", text: "Told the council police reached a recent call in about 60 seconds.", topic: "safe", story: "police" },
      { when: "Aug 2026", text: "Took an e-bike safety course and backed teaching young riders the rules of the road.", topic: "safe", story: "ebikes" },
    ],
  },
  {
    id: "leading",
    tab: "Leading what works",
    title: priorities[0].title,
    done: pillars[1].proof,
    asMayor: priorities[0].copy,
    topic: "money",
    storiesLabel: "Read the city government stories",
    photo: {
      src: "/photos/city-of-covington.webp",
      alt: "Jimmy Inman under the Welcome to the City of Covington sign",
      position: "50% 15%",
    },
    steps: [
      { when: "Mar 2024", text: "Invited neighbors to help plan the future of Hubie Gallagher Park.", topic: "local", story: "park" },
      { when: "Apr 2024", text: "Told the council Covington is turning into the event city.", topic: "money", story: "events" },
      { when: "Jan 2026", text: "Moved to deny a radio tower rezoning near homes off 21st Avenue. Denied 5–0.", topic: "money", story: "radio-tower" },
      { when: "Mar 2026", text: "Moved to adopt the city’s sewer plant report to the state. Approved 6–0.", topic: "money", story: "sewer" },
    ],
  },
];
