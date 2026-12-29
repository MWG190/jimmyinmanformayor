import { createFileRoute } from "@tanstack/react-router";
import { NearYou } from "@/components/near-you";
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
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <p className="kicker">Jimmy’s Record</p>
          <h1 className="mt-2 max-w-3xl text-5xl leading-[0.95] text-navy sm:text-6xl">What’s Jimmy done near you?</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Type your street and see the work closest to home, from traffic and sidewalks to parks and Covington High.
          </p>
          <div className="mt-8">
            <NearYou />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
