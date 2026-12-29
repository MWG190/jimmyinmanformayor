import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { StatStrip } from "@/components/stat-strip";
import { pageTitle } from "@/lib/campaign";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: pageTitle("About Jimmy") },
      { name: "description", content: "Covington has been Jimmy Inman’s home since 1973. Teacher and coach at Covington High, U.S. Navy veteran, and District D councilman since 2023." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteShell>
      <PageIntro kicker="About Jimmy" title="A lifetime in this town">
        <p>
          Covington has been Jimmy Inman’s home since 1973. He has taught and coached its children for three
          decades, served his country in the U.S. Navy, and has represented District D on the City Council
          since 2023.
        </p>
      </PageIntro>

      <StatStrip />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
        <div className="space-y-5 text-lg leading-relaxed">
          <p>
            Marsha Jourdan moved Jimmy and his brother to Covington in 1973. He graduated from
            Covington High School in 1987, then served on active duty in the U.S. Navy aboard the
            USS Comte de Grasse. After his honorable discharge, he graduated from Southeastern
            Louisiana University in Hammond and was hired by his alma mater, Covington High.
          </p>
          <p>
            He has spent 32 years as an educator and has also taught driver’s education. He coached
            boys’ soccer at CHS for 25 years, then volunteered as a coach at the CYSA youth soccer
            complex for a decade. Jimmy “Coach” Inman still works on staff at CHS and will continue
            until his retirement in January 2027.
          </p>
          <p>
            He and Gina were married at St. Peter Catholic Church in 1991. They raised their sons,
            Austin and Mason, between homes in Covington Point and River Forest. The couple now lives
            in Lakewood Northshore. All three Inman men are Covington High alumni.
          </p>
          <p>
            The relationships do not simply go back decades. They go back generations, formed in the
            pew, on the field, in the classroom, and around kitchen tables. Jimmy was taught at Covington
            Middle. Gina taught at C.J. Schoen. Both worked under Buck McKee, a River Forest neighbor for nearly two decades. He sees those ties as an asset at
            city hall: clearer communication on drainage, traffic, public safety, and neighborhood
            concerns.
          </p>
          <p className="border-l-4 border-gold pl-5 font-serif text-2xl leading-snug text-navy">
            “I have been blessed to teach in our community, coach children from our area, and
            represent our residents. This city gave my family a home. I want to ensure that Covington
            continues to be a place that people desire to call home themselves.”
          </p>
          <Link
            to="/priorities"
            className="btn btn-navy"
          >
            See the priorities
          </Link>
        </div>
        <div className="grid content-start gap-4">
          <figure>
            <img
              src="/photos/family-austin.webp"
              alt="Jimmy Inman with his wife Gina and son Austin"
              width={857}
              height={427}
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-sm font-semibold text-navy">Jimmy, Gina and Austin</figcaption>
          </figure>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/photos/graduation.webp"
              alt="Jimmy Inman in academic regalia with a St. Tammany graduate"
              loading="lazy"
              className="aspect-square w-full rounded-2xl object-cover"
            />
            <img
              src="/photos/navy-sn.webp"
              alt="Seaman Jimmy Inman's U.S. Navy cruise book photo"
              loading="lazy"
              className="aspect-square w-full rounded-2xl object-cover object-top"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/photos/corner-flag.webp"
              alt="Jimmy Inman holding a corner flag on a soccer field"
              width={900}
              height={1191}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_30%]"
            />
            <img
              src="/photos/brick-arch.webp"
              alt="Jimmy Inman under a brick arch, with an American flag behind him"
              width={900}
              height={1189}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_45%]"
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
