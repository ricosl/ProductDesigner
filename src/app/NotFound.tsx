import { useEffect } from "react";
import { Link, useLocation } from "react-router";

export default function NotFound() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Page not found";
    document.head.querySelector('link[rel="canonical"]')?.remove();

    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    return () => robots.remove();
  }, [location.pathname]);

  return (
    <main className="min-h-screen bg-[#f4f3f1] px-6 py-24 flex items-center justify-center text-[#111]">
      <div className="w-full max-w-[680px]">
        <p className="mb-4 text-[11px] uppercase tracking-[0.15em] text-[#737373]">
          404 error
        </p>
        <h1 className="mb-6 text-[clamp(2.5rem,8vw,5rem)] font-medium leading-[0.95] tracking-[-0.04em]">
          Page not found
        </h1>
        <p className="mb-8 max-w-[520px] text-[18px] leading-[1.6] text-[#737373]">
          The page you requested doesn&apos;t exist or may have moved.
        </p>
        <Link
          to="/"
          className="inline-flex rounded-full border border-[#111] px-5 py-2 text-[15px] transition-colors hover:bg-[#111] hover:text-white"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
