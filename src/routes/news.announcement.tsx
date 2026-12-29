import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { election, pageTitle } from "@/lib/campaign";

export const Route = createFileRoute("/news/announcement")({
  head: () => ({
    meta: [
      { title: pageTitle("Inman announces candidacy for Mayor") },
      { name: "description", content: "Covington Councilman Jimmy Inman, an educator, coach and Navy veteran, announces his candidacy for Mayor of Covington." },
    ],
  }),
  component: News,
});

function News() {
  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
        <Link to="/news" className="text-sm font-semibold text-navy underline decoration-gold underline-offset-4">← All news</Link>
        <p className="kicker mt-6">Press release</p>
        <h1 className="mt-2 font-serif text-4xl leading-[1.08] font-normal tracking-tight text-navy sm:text-5xl">
          Covington Councilman Jimmy Inman announces candidacy for Mayor
        </h1>
        <p className="mt-4 text-sm font-semibold tracking-wide text-muted uppercase">
          October 2, 2026 · Covington, Louisiana
        </p>
        <p className="mt-6 text-lg leading-relaxed">
          Educator, coach, Navy veteran, and District D representative says the city needs a mayor
          who will be a steward for our future.
        </p>
        <figure className="mt-8">
          <img
            src="/photos/kickoff.webp"
            alt="Jimmy Inman at the campaign kickoff"
            width={960}
            height={617}
            className="w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-sm font-semibold text-navy">At the campaign kickoff</figcaption>
        </figure>
        <div className="mt-8 space-y-5 text-lg leading-relaxed">
          <p>
            Covington City Councilman Jimmy Inman announced that he will be a candidate for Mayor of
            Covington in the 2027 municipal election. Inman, 57, has represented District D since
            2023.
          </p>
          <p>
            “Covington, like our stately oaks, has not only survived. It has flourished,” Inman said.
            “Folks have told me they want a mayor who will continue to lead our community into the
            future. That will soon be the task at hand, and I believe that I’m equipped to be
            successful in that role.”
          </p>
          <p>
            He framed the campaign around three words he has used for years in classrooms and on the
            sideline: community, continuity, and commitment. “Community is the past that we have
            inherited. It helps to define who we are as a city. Continuity is utilizing those
            long-term relationships to assist with the extensive work that we are undertaking.
            Commitment is how we keep that progress going into the future.”
          </p>
          <p>
            “A coach’s mindset is process driven,” he continued. “You do not abandon a winning
            formula. You study it. You embrace it. And when an item needs to be assessed, you take a
            diligent, comprehensive approach.”
          </p>
          <p>
            His relationships in Covington do not simply go back decades. They go back generations,
            formed in the pew, on the field, in the classroom, and around kitchen tables. Drainage,
            traffic, public safety, and neighborhood concerns are his focus. He believes those
            relationships will lead to the kind of communication the mayor’s office requires.
          </p>
          <p>
            On the council he has worked with the city administration and city staff on Mile Branch, a corridor study of Tyler Street and Jefferson Avenue, drainage along Mile
            Branch, Blue Swamp, Simpson, St. Paul, MLK, and Mackie creeks, and public safety with the
            Covington Police Department.
          </p>
          <p>
            The municipal primary is {election.primary}. A municipal general, if no one wins outright,
            is {election.general}. Inman said he will spend the coming months walking neighborhoods,
            listening to residents and businesses, and laying out a more detailed platform.
          </p>
          <p className="border-l-4 border-gold pl-5 font-serif text-2xl leading-snug text-navy">
            “I am not running against anyone. I am running for Covington and the incredibly important
            position of Mayor.”
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/support" className="btn btn-primary">
            Volunteer
          </Link>
          <Link to="/donate" className="btn btn-outline">
            Donate
          </Link>
        </div>
      </article>
    </SiteShell>
  );
}
