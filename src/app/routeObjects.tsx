import type { RouteObject } from "react-router";
import CaseStudyDetailPage from "./CaseStudyDetail";
import NotFound from "./NotFound";
import Portfolio from "./Portfolio";

export const routeObjects: RouteObject[] = [
  { path: "/", Component: Portfolio },
  { path: "/case-studies", Component: Portfolio },
  { path: "/case-studies/:slug", Component: CaseStudyDetailPage },
  { path: "/graphics-media", Component: Portfolio },
  { path: "/prompt-library", Component: Portfolio },
  { path: "/about", Component: Portfolio },
  { path: "*", Component: NotFound },
];
