import { useEffect } from "react";
import { Link, useLocation, useParams } from "react-router";
import { trackOutboundClick, trackPageView } from "@/lib/analytics";
import { getCaseStudyDetail } from "@/lib/caseStudies";
import { updateRouteMetadata } from "@/lib/seo";
import NotFound from "./NotFound";

const bodyClassName = "mb-10 text-[18px] leading-[1.8] text-[#343434] md:text-[20px]";
const actionClassName = "inline-flex rounded-full border border-[#111] px-6 py-3 text-[15px] transition-colors hover:bg-[#111] hover:text-white";

export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const study = getCaseStudyDetail(slug);

  useEffect(() => {
    if (!study) return;
    updateRouteMetadata(location.pathname);
    trackPageView(location.pathname, document.title);
    window.scrollTo(0, 0);
  }, [location.pathname, study]);

  if (!study) return <NotFound />;

  const { marketplaceUrl } = study;
  const readFullCaseStudy = (
    <a
      href={study.notionUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackOutboundClick(study.notionUrl, `Read full ${study.title} case study`)}
      className={actionClassName}
    >
      Read full case study
    </a>
  );

  return (
    <main className="min-h-screen bg-[#f4f3f1] px-6 py-24 text-[#111] md:px-10 md:py-32">
      <article className="mx-auto max-w-[820px]">
        <Link
          to="/case-studies"
          className="mb-14 inline-flex text-[14px] text-[#737373] underline underline-offset-4 transition-opacity hover:opacity-60"
        >
          Back to UX Case Studies
        </Link>
        <p className="mb-5 text-[11px] uppercase tracking-[0.15em] text-[#737373]">
          {study.eyebrow}
        </p>
        <h1 className="mb-8 text-[clamp(2.75rem,8vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.04em]">
          {study.title}
        </h1>
        <p className={bodyClassName}>{study.summary}</p>
        {study.summaryNote && <p className={bodyClassName}>{study.summaryNote}</p>}
        {marketplaceUrl ? (
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap">
            {readFullCaseStudy}
            <a
              href={marketplaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick(marketplaceUrl, "View on Zoom Marketplace")}
              className={actionClassName}
            >
              View on Zoom Marketplace
            </a>
          </div>
        ) : (
          readFullCaseStudy
        )}
      </article>
    </main>
  );
}
