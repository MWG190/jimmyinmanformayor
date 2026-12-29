import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { SupporterForm, SupporterWallList } from "@/components/supporter-wall";
import { pageTitle } from "@/lib/campaign";

export const Route = createFileRoute("/supporters")({
  head: () => ({
    meta: [
      { title: pageTitle("The I’m Inman wall") },
      {
        name: "description",
        content: "Covington neighbors who are with Jimmy Inman for Mayor. Add your first name and neighborhood to the wall.",
      },
    ],
  }),
  component: Supporters,
});

function Supporters() {
  return (
    <SiteShell>
      <PageIntro kicker="The I’m Inman wall" title="Neighbors for Jimmy">
        <p>
          Add your first name and neighborhood to show you’re with Jimmy. Every name on this wall is a Covington neighbor
          who said, “I’m Inman.”
        </p>
      </PageIntro>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[3fr_2fr] lg:py-14">
          <div className="lg:order-2">
            <SupporterForm />
          </div>
          <div className="lg:order-1">
            <SupporterWallList />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
