import { caseStudyDetails, getCaseStudyDetail } from "./caseStudies";

export type Page =
  | "home"
  | "prompt-library"
  | "about"
  | "case-studies"
  | "case-study-detail"
  | "graphics-media";

export type RouteMetadata = {
  page: Page;
  title: string;
  description: string;
};

export const SITE_URL = "https://ricolavender.com";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const PERSON_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rico Lavender",
  jobTitle: "Product Designer",
  url: SITE_URL,
  email: "mailto:rico@ricolavender.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Phoenix",
    addressRegion: "AZ",
  },
  sameAs: [
    "https://www.linkedin.com/in/ricol",
    "https://dribbble.com/ricolavender",
    "https://github.com/ricosl",
    "https://www.behance.net/sebastianism",
  ],
};
export const WEBSITE_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Rico Lavender",
  url: SITE_URL,
};
export const PRERENDER_ROUTES = [
  "/",
  "/case-studies",
  "/graphics-media",
  "/prompt-library",
  "/about",
  ...caseStudyDetails.map((study) => `/case-studies/${study.slug}`),
];

const DEFAULT_DESCRIPTION =
  "Rico Lavender is a product designer and creative design strategist with 15+ years building products and experiences people want to use. Available for work.";

export const routeMetadata: Record<string, RouteMetadata> = {
  "/": {
    page: "home",
    title: "Rico Lavender — Product Designer",
    description: DEFAULT_DESCRIPTION,
  },
  "/case-studies": {
    page: "case-studies",
    title: "UX Case Studies — Rico Lavender",
    description:
      "Explore Rico Lavender’s UX case studies and the product design thinking behind work for Meta, Progress Residential, OX, and more.",
  },
  "/graphics-media": {
    page: "graphics-media",
    title: "Graphics & Media — Rico Lavender",
    description:
      "Explore Rico Lavender’s graphic, web, mobile, and AI design work from more than a decade of creative practice.",
  },
  "/prompt-library": {
    page: "prompt-library",
    title: "Prompt Library — Rico Lavender",
    description:
      "Browse Rico Lavender’s growing library of practical prompts for micro-animation, motion, and design.",
  },
  "/about": {
    page: "about",
    title: "About — Rico Lavender",
    description:
      "Get to know Rico Lavender, a product designer and creative design strategist with 15+ years of experience.",
  },
};

export function getRouteMetadata(pathname: string) {
  if (pathname.startsWith("/case-studies/")) {
    const study = getCaseStudyDetail(pathname.split("/").pop());
    if (study) {
      return {
        page: "case-study-detail" as Page,
        title: `${study.title} Case Study — Rico Lavender`,
        description: study.description,
      };
    }
  }
  return routeMetadata[pathname] ?? routeMetadata["/"];
}

export function getCanonicalUrl(pathname: string) {
  return `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
}

function setMeta(selector: string, attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function updateRouteMetadata(pathname: string) {
  const metadata = getRouteMetadata(pathname);
  const canonicalUrl = getCanonicalUrl(pathname);
  document.title = metadata.title;

  setMeta('meta[name="description"]', "name", "description", metadata.description);
  setMeta('meta[property="og:title"]', "property", "og:title", metadata.title);
  setMeta('meta[property="og:description"]', "property", "og:description", metadata.description);
  setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
  setMeta('meta[property="og:image"]', "property", "og:image", SOCIAL_IMAGE_URL);
  setMeta('meta[property="og:image:width"]', "property", "og:image:width", "1200");
  setMeta('meta[property="og:image:height"]', "property", "og:image:height", "630");
  setMeta(
    'meta[property="og:image:alt"]',
    "property",
    "og:image:alt",
    "Rico Lavender product design portfolio",
  );
  setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
  setMeta('meta[name="twitter:title"]', "name", "twitter:title", metadata.title);
  setMeta('meta[name="twitter:description"]', "name", "twitter:description", metadata.description);
  setMeta('meta[name="twitter:image"]', "name", "twitter:image", SOCIAL_IMAGE_URL);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  document.head.querySelectorAll("script[data-seo-jsonld]").forEach((script) => script.remove());
  if (pathname === "/") {
    [
      ["person", PERSON_STRUCTURED_DATA],
      ["website", WEBSITE_STRUCTURED_DATA],
    ].forEach(([name, data]) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seoJsonld = String(name);
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    });
  }
}
