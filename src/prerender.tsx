import React from "react";
import { renderToString } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routeObjects } from "./app/routeObjects";
import {
  getCanonicalUrl,
  getRouteMetadata,
  PERSON_STRUCTURED_DATA,
  PRERENDER_ROUTES,
  SOCIAL_IMAGE_URL,
  WEBSITE_STRUCTURED_DATA,
} from "./lib/seo";

export async function prerender({ url }: { url: string }) {
  const pathname = new URL(url, "https://ricolavender.com").pathname;
  const metadata = getRouteMetadata(pathname);
  const canonicalUrl = getCanonicalUrl(pathname);
  const router = createMemoryRouter(routeObjects, { initialEntries: [pathname] });
  const html = renderToString(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>,
  );

  const elements = new Set([
    { type: "link", props: { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" } },
    {
      type: "link",
      props: { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
    },
    {
      type: "link",
      props: { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
    },
    { type: "meta", props: { name: "description", content: metadata.description } },
    { type: "link", props: { rel: "canonical", href: canonicalUrl } },
    { type: "meta", props: { property: "og:type", content: "website" } },
    { type: "meta", props: { property: "og:url", content: canonicalUrl } },
    { type: "meta", props: { property: "og:title", content: metadata.title } },
    { type: "meta", props: { property: "og:description", content: metadata.description } },
    { type: "meta", props: { property: "og:image", content: SOCIAL_IMAGE_URL } },
    { type: "meta", props: { property: "og:image:width", content: "1200" } },
    { type: "meta", props: { property: "og:image:height", content: "630" } },
    {
      type: "meta",
      props: {
        property: "og:image:alt",
        content: "Rico Lavender product design portfolio",
      },
    },
    { type: "meta", props: { name: "twitter:card", content: "summary_large_image" } },
    { type: "meta", props: { name: "twitter:title", content: metadata.title } },
    { type: "meta", props: { name: "twitter:description", content: metadata.description } },
    { type: "meta", props: { name: "twitter:image", content: SOCIAL_IMAGE_URL } },
  ]);

  if (pathname === "/") {
    elements.add({
      type: "script",
      props: {
        type: "application/ld+json",
        "data-seo-jsonld": "person",
        children: JSON.stringify(PERSON_STRUCTURED_DATA),
      },
    });
    elements.add({
      type: "script",
      props: {
        type: "application/ld+json",
        "data-seo-jsonld": "website",
        children: JSON.stringify(WEBSITE_STRUCTURED_DATA),
      },
    });
  }

  return {
    html,
    links: new Set(PRERENDER_ROUTES),
    head: {
      lang: "en",
      title: metadata.title,
      elements,
    },
  };
}
