import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { contact, DONATE_URL, pageTitle } from "@/lib/campaign";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: pageTitle("Donate") },
      { name: "description", content: "Support Jimmy Inman’s neighbor-to-neighbor campaign for Mayor of Covington. Give by check or host a fundraiser." },
    ],
  }),
  component: Donate,
});

function Donate() {
  return (
    <SiteShell>
      <PageIntro kicker="Donate" title="Help keep Covington working">
        <p>
          This is a neighbor-to-neighbor campaign. Every contribution pays for yard signs, mailers and the shoe leather
          of walking Covington’s neighborhoods before April 17.
        </p>
      </PageIntro>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-2">
          {DONATE_URL ? (
            <div className="rounded-2xl border border-line bg-cream p-6">
              <h2 className="text-3xl text-navy">Give online</h2>
              <p className="mt-2 leading-relaxed">Secure online giving takes about a minute.</p>
              <a href={DONATE_URL} className="btn btn-primary mt-5">
                Donate online
              </a>
            </div>
          ) : null}
          <div className="rounded-2xl border border-line bg-cream p-6">
            <h2 className="text-3xl text-navy">Give by check</h2>
            <p className="mt-2 leading-relaxed">Make checks payable to <strong>Jimmy Inman for Mayor</strong> and mail to:</p>
            <address className="mt-3 text-lg leading-relaxed font-semibold text-navy not-italic">
              Jimmy Inman for Mayor
              <br />
              {contact.street}
              <br />
              {contact.cityStateZip}
            </address>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Please include your name and mailing address with your check so the campaign can report it properly.
            </p>
          </div>
          <div className="p-6 md:p-0 md:pt-6">
            <h2 className="text-3xl text-navy">Host or give in person</h2>
            <p className="mt-2 leading-relaxed">
              To host a fundraiser, give in person, or ask a question about contributing, call{" "}
              <a href={contact.phoneHref} className="font-semibold text-navy underline decoration-gold underline-offset-4">
                {contact.phone}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${contact.email}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">
                {contact.email}
              </a>
              .
            </p>
            <p className="mt-6 leading-relaxed">
              Can’t give right now?{" "}
              <Link to="/support" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                Volunteer instead
              </Link>
              . A block walk is worth as much as a check.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
