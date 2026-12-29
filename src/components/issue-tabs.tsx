import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { issues, type Issue } from "@/lib/campaign";

/** Picture for an issue: its photo, or a drawn icon tile in the Record's style. */
export function IssueArt({ issue, className = "" }: { issue: Issue; className?: string }) {
  if (issue.photo) {
    return (
      <img
        src={issue.photo.src}
        alt={issue.photo.alt}
        loading="lazy"
        className={`h-full w-full object-cover ${className}`}
        style={{ objectPosition: issue.photo.position }}
      />
    );
  }
  return (
    <div className={`issue-tile flex h-full w-full flex-col items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="h-20 w-20">
        <path d={issue.icon} />
      </svg>
      {issue.place ? (
        <span className="font-display text-lg font-semibold tracking-wider text-[#f6db9e] uppercase">{issue.place}</span>
      ) : null}
    </div>
  );
}

/** Homepage "Pick an issue" block: one tab per issue, with what Jimmy has done and what comes next. */
export function IssueTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = issues.length - 1;
    const next =
      event.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : event.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Issues" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {issues.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`issue-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`issue-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
              className={`min-h-11 shrink-0 rounded-full border px-5 text-base font-bold transition-colors ${
                selected ? "border-navy bg-navy text-paper" : "border-line bg-paper text-navy hover:border-gold"
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      {issues.map((issue, index) => (
        <div
          key={issue.id}
          role="tabpanel"
          id={`issue-panel-${issue.id}`}
          aria-labelledby={`issue-tab-${issue.id}`}
          hidden={index !== active}
          className="mt-5 grid overflow-hidden rounded-2xl border border-line bg-paper md:grid-cols-[5fr_6fr]"
        >
          <div className={`relative md:aspect-auto ${issue.photo ? "aspect-[4/3] md:min-h-[28rem]" : "aspect-[2/1] sm:aspect-[16/9] md:min-h-80"}`}>
            <div className="absolute inset-0">
              <IssueArt issue={issue} />
            </div>
          </div>
          <div className="flex flex-col gap-5 p-6 sm:p-8">
            <h3 className="text-3xl text-navy sm:text-4xl">{issue.title}</h3>
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <p className="kicker">Done on the council</p>
                <p className="mt-2 leading-relaxed">{issue.done}</p>
              </div>
              <div>
                <p className="kicker">As mayor</p>
                <p className="mt-2 leading-relaxed">{issue.asMayor}</p>
              </div>
            </div>
            <div className="mt-auto flex flex-wrap gap-3">
              <Link to="/record" hash={`topic=${issue.topic}`} className="btn btn-navy">
                {issue.storiesLabel} <span aria-hidden="true">&nbsp;→</span>
              </Link>
              <Link to="/priorities" hash={issue.id} className="btn btn-outline">
                See the timeline
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
