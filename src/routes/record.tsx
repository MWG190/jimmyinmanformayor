import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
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
      {/* The explorer script owns everything inside this element. */}
      <div id="ji-record" ref={rootRef} data-base="/photos/" data-json="/record/projects.json" />
      <noscript dangerouslySetInnerHTML={{ __html: noscriptHtml }} />
    </SiteShell>
  );
}
