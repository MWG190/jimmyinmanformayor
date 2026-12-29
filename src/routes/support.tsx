import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { VolunteerForm } from "@/components/volunteer-form";
import { contact, election, pageTitle, ways } from "@/lib/campaign";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: pageTitle("Volunteer") },
      { name: "description", content: "Walk a block, host a coffee or put up a yard sign. Sign up to volunteer with Jimmy Inman’s campaign for Mayor of Covington." },
    ],
  }),
  component: Support,
});

function Support() {
  return (
    <SiteShell>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="kicker">Join the team</p>
            <h1 className="mt-2 font-serif text-5xl leading-[1.05] font-normal tracking-tight text-navy sm:text-6xl">I’m Inman</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              Tell a neighbor. Host a coffee. Walk a block. Jimmy will spend the coming months walking neighborhoods and
              listening to residents and businesses. Sign up and the campaign will be in touch.
            </p>
            <p className="mt-4 text-lg">
              Prefer to talk? Call{" "}
              <a href={contact.phoneHref} className="font-semibold text-navy underline decoration-gold underline-offset-4">
                {contact.phone}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${contact.email}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">
                {contact.email}
              </a>
              .
            </p>
            <dl className="mt-8 hidden divide-y divide-line border-y border-line text-sm leading-relaxed lg:block">
              <ElectionDates />
            </dl>
          </div>
          <VolunteerForm />
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="font-serif text-4xl font-normal tracking-tight text-navy">Ways to help</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ways.map((item) => (
              <article key={item.title} className="border-t-2 border-gold pt-3">
                <h3 className="text-2xl text-navy">{item.title}</h3>
                <p className="mt-1 leading-relaxed">{item.copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-8">
            Want a sign for your yard?{" "}
            <Link to="/yard-signs" className="font-semibold text-navy underline decoration-gold underline-offset-4">
              Request a yard sign
            </Link>
            . Want to give instead?{" "}
            <Link to="/donate" className="font-semibold text-navy underline decoration-gold underline-offset-4">
              Donate to the campaign
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="lg:hidden">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <h2 className="font-serif text-3xl font-normal tracking-tight text-navy">Election dates</h2>
          <dl className="mt-4 divide-y divide-line border-y border-line text-sm leading-relaxed">
            <ElectionDates />
          </dl>
        </div>
      </section>
    </SiteShell>
  );
}

function ElectionDates() {
  const rows = [
    ["Register", `In person or by mail, by ${election.registration}`],
    ["Early voting", election.earlyVoting],
    ["Primary", election.primary],
    ["General, if needed", election.general],
  ];
  return (
    <>
      {rows.map(([term, detail]) => (
        <div key={term} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
          <dt className="font-semibold text-navy">{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </>
  );
}
