import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { pageTitle } from "@/lib/campaign";
import noscriptHtml from "@/lib/record-noscript.html?raw";

declare global {
  interface Window {
    InmanRecord?: { mount: (root: HTMLElement, signal: AbortSignal) => Promise<void> };
  }
}

const SCRIPT_SRC = "/record/record.js";

/** Load the record explorer script once per page load. */
function loadRecordScript(): Promise<void> {
  if (window.InmanRecord) return Promise.resolve();
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
  return new Promise((resolve, reject) => {
    const script = existing ?? document.createElement("script");
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("record script failed")), { once: true });
    if (!existing) {
      script.src = SCRIPT_SRC;
      document.body.append(script);
    }
  });
}

export const Route = createFileRoute("/record")({
  head: () => ({
    meta: [
      { title: pageTitle("Jimmy’s Record · Interactive") },
      {
        name: "description",
        content:
          "Rooted in Covington: explore Jimmy Inman’s work on the City Council, in the classroom and in the community, by topic, place or year.",
      },
    ],
    links: [{ rel: "stylesheet", href: "/record/record.css" }],
  }),
  component: RecordPage,
});

function RecordPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const controller = new AbortController();
    loadRecordScript()
      .then(() => {
        if (!controller.signal.aborted) return window.InmanRecord?.mount(root, controller.signal);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          root.innerHTML = '<p style="padding:2rem">Jimmy’s Record could not load. Please refresh the page.</p>';
        }
      });
    return () => controller.abort();
  }, []);

  return (
    <SiteShell>
      <div className="border-b border-line bg-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2.5 sm:px-8">
          <p className="text-sm font-semibold text-navy">Want to see what Jimmy’s done on your street?</p>
          <Link to="/near-you" className="text-sm font-semibold text-gold-deep underline underline-offset-4">
            Look up your street →
          </Link>
        </div>
      </div>
      {/* The explorer script owns everything inside this element. */}
      <div id="ji-record" ref={rootRef} data-base="/photos/" data-json="/record/projects.json" />
      <noscript dangerouslySetInnerHTML={{ __html: noscriptHtml }} />
    </SiteShell>
  );
}
