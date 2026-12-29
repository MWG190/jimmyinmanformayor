import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { StatStrip } from "@/components/stat-strip";
import { SiteShell } from "@/components/site-shell";
import { RecordTeaser } from "@/components/record-teaser";
import { highlights, homeQuote, pageTitle, photos, pillars } from "@/lib/campaign";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: pageTitle() }] }),
  component: Home,
});

const takePart = [
  {
    to: "/near-you",
    kicker: "Near you",
    title: "What’s Jimmy done on your street?",
    copy: "Type your street and see Jimmy’s work closest to home.",
    cta: "Look it up",
  },
  {
    to: "/vote",
    kicker: "April 17",
    title: "Make your plan to vote",
    copy: "Find your polling place, pick a day and add it to your calendar.",
    cta: "Make my plan",
  },
  {
    to: "/yard-signs",
    kicker: "Show support",
    title: "Get a yard sign",
    copy: "Tell us where, and a volunteer will bring one by.",
    cta: "Request a sign",
  },
  {
    to: "/events",
    kicker: "Meet Jimmy",
    title: "Come to an event",
    copy: "Block walks, forums and meet-and-greets. RSVP in one step.",
    cta: "See events",
  },
] as const;

function Home() {
  return (
    <SiteShell>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-8 pb-10 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-14">
          <div className="lg:col-span-5">
            <p className="kicker">Covington, Louisiana</p>
            <h1 className="mt-2 text-navy">
              <span className="block text-6xl leading-[0.9] font-extrabold tracking-tight uppercase italic sm:text-7xl">
                Jimmy Inman
              </span>
              <span className="mt-1 block text-3xl font-semibold text-gold-deep sm:text-4xl">for Mayor</span>
            </h1>
            <p className="mt-5 text-lg font-semibold text-navy">Teacher. Coach. Navy veteran. Your District&nbsp;D councilman.</p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed">
              Steady, hands-on leadership to keep Covington working on infrastructure, public safety, and the
              neighborhoods we call home.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/support" className="btn btn-primary">
                Volunteer
              </Link>
              <Link to="/donate" className="btn btn-navy">
                Donate
              </Link>
              <a href="#updates" className="btn btn-outline">
                Get updates
              </a>
            </div>
          </div>
          <figure className="lg:col-span-7">
            <img
              src="/photos/hero-trailhead-1800.webp"
              srcSet="/photos/hero-trailhead-960.webp 960w, /photos/hero-trailhead-1800.webp 1800w"
              sizes="(min-width: 1024px) 640px, 100vw"
              width={1800}
              height={1016}
              alt="Jimmy Inman at the Covington Trailhead, with the trailhead water tower behind him"
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover object-[45%_center] sm:aspect-[16/10]"
            />
          </figure>
        </div>
      </section>

      <StatStrip />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <blockquote className="max-w-3xl border-l-4 border-gold pl-6">
            <p className="font-serif text-3xl leading-snug text-navy sm:text-4xl">
              “{homeQuote}”
            </p>
            <footer className="mt-4 text-sm font-semibold text-gold-deep">Jimmy Inman</footer>
          </blockquote>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <h2 className="text-4xl text-navy sm:text-5xl">Community. Continuity. Commitment.</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {pillars.map((item) => (
              <article key={item.title} className="border-t-2 border-gold pt-4">
                <h3 className="text-3xl text-navy uppercase">{item.title}</h3>
                <p className="mt-2 text-lg leading-snug font-semibold text-navy">{item.promise}</p>
                <p className="mt-3 leading-relaxed text-muted">{item.proof}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker">On the council</p>
              <h2 className="mt-1 text-4xl text-navy sm:text-5xl">Work already underway</h2>
            </div>
            <Link to="/priorities" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4">
              See all priorities
            </Link>
          </div>
          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {highlights.map((item, index) => (
              <article key={item.title} className="grid grid-cols-[auto_1fr] gap-4">
                <p className="font-display text-2xl font-bold text-gold-deep">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3 className="text-2xl text-navy">{item.title}</h3>
                  <p className="mt-1 leading-relaxed">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
          <RecordTeaser className="mt-9" />
        </div>
      </section>

      <section className="border-b border-line" aria-labelledby="take-part">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <p className="kicker">Your neighborhood, your vote</p>
          <h2 id="take-part" className="mt-1 text-4xl text-navy sm:text-5xl">Take part</h2>
          <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {takePart.map((item) => (
              <Link key={item.to} to={item.to} className="group flex flex-col bg-paper p-6 hover:bg-cream">
                <span className="text-sm font-bold tracking-wider text-gold-deep uppercase">{item.kicker}</span>
                <span className="mt-2 font-display text-2xl font-bold text-navy">{item.title}</span>
                <span className="mt-2 flex-1 leading-relaxed">{item.copy}</span>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold text-navy group-hover:underline">
                  {item.cta} <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-[0.8fr_1.2fr]">
          <img
            src="/photos/navy-dress.webp"
            alt="Jimmy Inman in U.S. Navy dress uniform"
            width={900}
            height={1184}
            loading="lazy"
            className="aspect-4/5 w-full max-w-sm object-cover object-top"
          />
          <div>
            <h2 className="text-4xl text-navy sm:text-5xl">Served his country first</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">
              After graduating from Covington High in 1987, Jimmy served on active duty in the U.S. Navy aboard the USS
              Comte de Grasse. After his honorable discharge he earned his degree at Southeastern Louisiana University and
              came home to teach at his alma mater.
            </p>
            <Link to="/about" className="btn btn-outline mt-6">
              Read Jimmy’s story
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Photos from the campaign">
        <div className="mx-auto grid max-w-6xl gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo) => (
            <figure key={photo.src} className="bg-paper">
              <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-4/3 w-full object-cover object-[center_25%]" />
              <figcaption className="px-4 py-3 text-sm font-semibold text-navy">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-navy text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-4xl sm:text-5xl">Every kitchen table counts.</h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-cream">
              If Jimmy has been your teacher, your coach, or your councilman, tell a neighbor. That is how this campaign
              grows.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/support" className="btn btn-primary">
              Volunteer
            </Link>
            <Link to="/donate" className="btn btn-outline-light">
              Donate
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
