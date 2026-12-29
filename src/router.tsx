import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultErrorComponent: AppErrorComponent,
    // The page-change jump to the top must be instant. styles.css sets
    // `scroll-behavior: smooth` on <html> (for in-page links like #updates),
    // and without this the router's scroll-to-top inherits it. On phones that
    // slow scroll gets cut short while the new page loads (Jimmy's Record
    // builds itself after the page appears), leaving visitors partway down.
    scrollRestorationBehavior: "instant",
  });
}
