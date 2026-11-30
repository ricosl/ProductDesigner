const GA_MEASUREMENT_ID = "G-S1SYQM7P70";

type EventParameters = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}

let lastTrackedLocation = "";

function send(...args: unknown[]) {
  if (import.meta.env.DEV) {
    console.info("[analytics]", ...args);
  }
  window.gtag?.(...args);
}

export function initializeAnalytics() {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };

  if (!document.getElementById("ga-script")) {
    const script = document.createElement("script");
    script.id = "ga-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
    send("js", new Date());
    send("config", GA_MEASUREMENT_ID, { send_page_view: false });
  }
}

export function trackPageView(path: string, title: string) {
  const pageLocation = new URL(path, window.location.origin).href;
  if (pageLocation === lastTrackedLocation) return;
  lastTrackedLocation = pageLocation;
  send("event", "page_view", {
    page_title: title,
    page_location: pageLocation,
  });
}

export function trackEvent(name: string, parameters: EventParameters) {
  send("event", name, parameters);
}

export function trackContactClick(location: string) {
  trackEvent("contact_click", { method: "email", location });
}

export function trackContactCopy(location: string) {
  trackEvent("contact_copy", { method: "email", location });
}

export function trackCaseStudy(itemId: string) {
  trackEvent("select_content", {
    content_type: "case_study",
    item_id: itemId,
  });
}

export function trackOutboundClick(linkUrl: string, linkText: string) {
  trackEvent("outbound_click", {
    link_url: linkUrl,
    link_text: linkText,
  });
}
