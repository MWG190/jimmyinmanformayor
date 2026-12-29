import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { IssueArt } from "@/components/issue-tabs";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { issues, pageTitle } from "@/lib/campaign";

export const Route = createFileRoute("/priorities")({
  head: () => ({
    meta: [
      { title: pageTitle("Priorities") },
      { name: "description", content: "Drainage, the Tyler and Jefferson corridors, public safety and the city services that already work: what Jimmy Inman has done on the council and what he’ll do as mayor." },
    ],
  }),
  component: Priorities,
});

function Priorities() {
  // The first card starts open. A link like /priorities#safety opens that card instead.
  const [open, setOpen] = useState<string[]>([issues[0].id]);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (!issues.some((issue) => issue.id === id)) return;
      setOpen((current) => (current.includes(id) ? current : [...current, id]));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  function toggle(id: string, isOpen: boolean) {
    setOpen((current) => (isOpen ? (current.includes(id) ? current : [...current, id]) : current.filter((x) => x !== id)));
  }

  return (
    <SiteShell>
      <PageIntro kicker="Priorities" title="Study what is working. Assess what needs care.">
        <p>
          Drainage, traffic, public safety, and neighborhood concerns are the focus. On the council,
          Jimmy has worked with the city administration and city staff on the issues residents have
          raised.
        </p>
        <nav aria-label="Jump to a priority" className="mt-6 flex flex-wrap gap-2">
          {issues.map((issue) => (
            <a
              key={issue.id}
              href={`#${issue.id}`}
              className="inline-flex min-h-11 items-center rounded-full border border-gold/60 px-4 text-base font-bold text-paper transition-colors hover:bg-gold hover:text-navy"
            >
              {issue.tab}
            </a>
          ))}
        </nav>
      </PageIntro>

      <section>
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-12 sm:px-8 sm:py-14">
          {issues.map((issue, index) => {
            const isOpen = open.includes(issue.id);
            return (
              <details
                key={issue.id}
                id={issue.id}
                open={isOpen}
                onToggle={(event) => toggle(issue.id, event.currentTarget.open)}
                className="group scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-paper"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-4 hover:bg-cream sm:px-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-2xl font-bold text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <p className="kicker">{issue.tab}</p>
                    <h2 className="mt-0.5 text-2xl leading-tight text-navy sm:text-3xl">{issue.title}</h2>
                  </div>
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-xl text-navy transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="grid border-t border-line md:grid-cols-[4fr_8fr]">
                  <div className={`relative md:aspect-auto md:min-h-72 ${issue.photo ? "aspect-[4/3]" : "aspect-[16/9]"}`}>
                    <div className="absolute inset-0">
                      <IssueArt issue={issue} />
                    </div>
                  </div>
                  <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[7fr_5fr]">
                    <div>
                      <p className="kicker">Done on the council</p>
                      <p className="mt-2 leading-relaxed">{issue.done}</p>
                      <ol className="mt-5 grid gap-4 border-l-2 border-line">
                        {issue.steps.map((step) => (
                          <li key={step.story} className="relative pl-5">
                            <span aria-hidden="true" className="absolute top-1.5 -left-[7px] h-3 w-3 rounded-full bg-gold" />
                            <p className="text-sm font-bold text-muted">{step.when}</p>
                            <Link
                              to="/record"
                              hash={`topic=${step.topic}&record=${step.story}`}
                              className="leading-snug text-ink underline decoration-gold/70 underline-offset-4 hover:decoration-gold-deep"
                            >
                              {step.text}
                            </Link>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="flex flex-col gap-3">
                      <p className="kicker">As mayor</p>
                      <p className="text-lg leading-relaxed">{issue.asMayor}</p>
                      <Link
                        to="/record"
                        hash={`topic=${issue.topic}`}
                        className="mt-2 inline-flex min-h-11 w-fit items-center rounded-full border border-navy px-4 font-bold text-navy transition-colors hover:bg-navy hover:text-paper"
                      >
                        {issue.storiesLabel} <span aria-hidden="true">&nbsp;→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 pb-14 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-cream p-6 sm:p-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-navy">Every kitchen table counts.</h2>
              <p className="mt-2 max-w-xl leading-relaxed">
                If Jimmy has been your teacher, your coach, or your councilman, tell a neighbor. That is how this
                campaign grows.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/support" className="btn btn-primary">
                Volunteer
              </Link>
              <Link to="/donate" className="btn btn-navy">
                Donate
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
