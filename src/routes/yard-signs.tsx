import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { YardSignForm } from "@/components/yard-sign-form";
import { pageTitle } from "@/lib/campaign";

export const Route = createFileRoute("/yard-signs")({
  head: () => ({
    meta: [
      { title: pageTitle("Get a yard sign") },
      { name: "description", content: "Show your neighbors you’re with Jimmy. Request a free Jimmy Inman for Mayor yard sign for your Covington yard." },
    ],
  }),
  component: YardSigns,
});

const steps = [
  ["Ask", "Fill in the form with the address where you’d like the sign."],
  ["We bring it", "A volunteer reaches out to set up a time and drops the sign off."],
  ["Neighbors notice", "Signs start conversations. Tell the folks who ask why you’re with Jimmy."],
];

function YardSigns() {
  return (
    <SiteShell>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="kicker">Show your support</p>
            <h1 className="mt-2 text-6xl leading-[0.9] font-extrabold text-navy uppercase italic sm:text-7xl">Put Jimmy in your yard</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              A yard sign is one of the simplest ways to help. Tell us where you’d like one, and a volunteer will bring it
              by.
            </p>
            <ol className="mt-8 grid gap-5">
              {steps.map(([title, copy], index) => (
                <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="flex size-10 items-center justify-center bg-gold font-display text-xl font-bold text-navy" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h2 className="text-2xl text-navy">{title}</h2>
                    <p className="leading-relaxed">{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm leading-relaxed text-muted">
              Please follow your neighborhood’s and the city’s rules on signs. Want to
              help put signs out around town?{" "}
              <Link to="/support" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                Volunteer
              </Link>
              .
            </p>
          </div>
          <YardSignForm />
        </div>
      </section>
    </SiteShell>
  );
}
