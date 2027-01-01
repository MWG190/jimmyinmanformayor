import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { FacebookLink } from "@/components/facebook-link";
import { pageTitle, posts } from "@/lib/campaign";

export const Route = createFileRoute("/news/")({
  head: () => ({
    meta: [
      { title: pageTitle("News") },
      { name: "description", content: "Announcements, events and updates from Jimmy Inman’s campaign for Mayor of Covington." },
    ],
  }),
  component: NewsIndex,
});

function NewsIndex() {
  return (
    <SiteShell>
      <PageIntro kicker="News" title="Campaign news">
        <p>Announcements, events and updates from the Inman campaign.</p>
        <FacebookLink className="mt-3 font-semibold text-gold underline underline-offset-4 hover:text-paper">
          Follow day-to-day updates on Facebook
        </FacebookLink>
      </PageIntro>
      <section>
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <ul className="divide-y divide-line border-y border-line">
            {posts.map((post) => (
              <li key={post.slug} className="grid gap-2 py-8 md:grid-cols-[12rem_1fr] md:gap-8">
                <p className="text-sm font-semibold text-muted">{post.date}</p>
                <div>
                  <h2 className="text-3xl leading-tight text-navy">
                    <Link
                      to={post.to ?? `/news/${post.slug}`}
                      className="underline decoration-gold decoration-2 underline-offset-[6px] hover:text-gold-deep"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 max-w-2xl leading-relaxed">{post.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
