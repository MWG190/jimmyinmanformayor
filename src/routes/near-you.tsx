import { createFileRoute } from "@tanstack/react-router";
import { NearYou } from "@/components/near-you";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { pageTitle } from "@/lib/campaign";

export const Route = createFileRoute("/near-you")({
  head: () => ({
    meta: [
      { title: pageTitle("What’s Jimmy done near you?") },
      {
        name: "description",
        content: "Type your street and see the work Jimmy Inman has done closest to home in Covington, from council minutes and more.",
      },
    ],
  }),
  component: NearYouPage,
});

function NearYouPage() {
  return (
    <SiteShell>
      <PageIntro kicker="Jimmy’s Record" title="What’s Jimmy done near you?">
        <p>Type your street and see the work closest to home, from traffic and sidewalks to parks and Covington High.</p>
      </PageIntro>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
          <NearYou />
        </div>
      </section>
    </SiteShell>
  );
}
