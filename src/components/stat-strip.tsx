import { stats } from "@/lib/campaign";

/** Credentials at a glance. Numbers are real text so search engines, link previews and screen readers see them. */
export function StatStrip() {
  return (
    <section className="border-b border-line bg-cream" aria-label="Jimmy Inman at a glance">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end bg-cream px-5 py-6 sm:px-8">
            <dt className="mt-1 text-sm font-semibold text-muted">{item.label}</dt>
            <dd className="font-display text-4xl font-bold text-navy sm:text-[2.75rem] sm:leading-none">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
