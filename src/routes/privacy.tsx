import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { contact, pageTitle } from "@/lib/campaign";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: pageTitle("Privacy") },
      { name: "description", content: "How Jimmy Inman’s campaign uses the details you share on this site. Your information is never sold or shared." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <SiteShell>
      <PageIntro kicker="Privacy" title="Your privacy">
        <p>Your information is never sold or shared with other campaigns or organizations.</p>
      </PageIntro>
      <section>
        <div className="mx-auto max-w-3xl space-y-4 px-5 py-12 text-lg leading-relaxed sm:px-8 sm:py-14">
          <p>
            When you sign up to volunteer or get updates, the details you enter (name, email, phone, neighborhood and
            any note) are stored securely in the campaign’s own database. The campaign uses them only to contact you
            about Jimmy Inman’s campaign.
          </p>
          <p>
            Yard sign requests are stored the same way. The address you give for a yard sign is used
            only to deliver your sign, and it is never shown on this website.
          </p>
          <p>
            The “What matters most to you?” poll is anonymous. It saves your pick with a random code that your browser
            keeps, so each browser votes once, and the site shows only the overall percentages. If you add your email
            after voting, it is saved with your sign-ups and the issue you picked.
          </p>
          <p>
            The I’m Inman wall shows only the first name and neighborhood you choose to share, and only after the
            campaign has checked them. To take your name off the wall, email {contact.email}.
          </p>
          <p>
            The “What’s Jimmy done near you” lookup doesn’t save your address. To place a typed street on the map, it is
            looked up with the U.S. Census Bureau’s and OpenStreetMap’s free address search services. “Use my location”
            stays on your device.
          </p>
          <p>
            To be removed from the campaign’s list, email {contact.email} or call {contact.phone}. To stop text messages,
            reply STOP to any text.
          </p>
          <p>This site does not run advertising trackers.</p>
        </div>
      </section>
    </SiteShell>
  );
}
