import type { RouteObject } from "react-router";
import NotFound from "./NotFound";
import Portfolio from "./Portfolio";

export const routeObjects: RouteObject[] = [
  { path: "/", Component: Portfolio },
  { path: "/case-studies", Component: Portfolio },
  { path: "/graphics-media", Component: Portfolio },
  { path: "/prompt-library", Component: Portfolio },
  { path: "/about", Component: Portfolio },
  { path: "*", Component: NotFound },
];
