import { useEffect, useRef, useState, useCallback } from "react";

type Page = "home" | "case-studies";

/* ─── Typewriter hook ─── */
function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(delay);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

/* ─── Copy icon SVG ─── */
function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="0.5" width="7" height="8" rx="1" stroke="currentColor" strokeWidth="1.1" />
      <rect x="0.5" y="3.5" width="7" height="8" rx="1" stroke="currentColor" strokeWidth="1.1" fill="none" />
    </svg>
  );
}

/* ─── Shared Navbar ─── */
function Navbar({
  menuOpen,
  setMenuOpen,
  onLogoClick,
}: {
  menuOpen: boolean;
  setMenuOpen: (v: boolean | ((prev: boolean) => boolean)) => void;
  onLogoClick?: () => void;
}) {
  const navLinks = [
    { label: "Labs", href: "https://thebox.design" },
    { label: "RicoGPT", href: "https://ai.ricolavender.com" },
    { label: "Shop", href: "https://rlmercantile.com" },
  ];

  return (
    <>
      {/* Mobile overlay */}
      <div
        style={{ zIndex: 9 }}
        className={`fixed inset-0 bg-white/95 backdrop-blur-sm flex flex-col justify-center px-8 gap-8 md:hidden transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[32px] font-medium text-black hover:opacity-60 transition-opacity"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="mailto:rico@ricolavender.com"
          className="text-[32px] font-medium text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
          onClick={() => setMenuOpen(false)}
        >
          Get in touch
        </a>
      </div>

      {/* Navbar */}
      <nav
        style={{ zIndex: 10, fontFamily: "var(--font-body)" }}
        className="fixed top-0 left-0 right-0 flex flex-row justify-between items-center px-5 sm:px-8 py-4 sm:py-5"
      >
        {/* Logo */}
        <div
          className="flex flex-row items-center gap-3 cursor-pointer"
          onClick={onLogoClick}
        >
          <span
            style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" }}
            className="text-black tracking-tight text-base sm:text-lg"
          >
            Rico Lavender(R)
          </span>
          <span
            style={{ letterSpacing: "-0.02em", fontFamily: "var(--font-heading)" }}
            className="text-[25px] sm:text-[30px] text-black select-none leading-none"
          >
            ✳︎
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex flex-row items-center gap-3 text-[17px] text-black">
          {navLinks.map((link, i) => (
            <span key={link.label} className="flex items-center gap-3">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60 transition-opacity"
              >
                {link.label}
              </a>
              {i < navLinks.length - 1 && <span className="opacity-40 select-none">•</span>}
            </span>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="mailto:rico@ricolavender.com"
          className="hidden md:inline text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
        >
          Get in touch
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-1 cursor-pointer bg-transparent border-none"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 bg-black transition-all duration-300 origin-center"
            style={{
              height: "2px",
              transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none",
            }}
          />
          <span
            className="block w-6 bg-black transition-all duration-300"
            style={{ height: "2px", opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 bg-black transition-all duration-300 origin-center"
            style={{
              height: "2px",
              transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none",
            }}
          />
        </button>
      </nav>
    </>
  );
}

/* ─── Main component ─── */
export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef(0);
  const seekingRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [page, setPage] = useState<Page>("home");
  const [pageVisible, setPageVisible] = useState(true);

  const SENSITIVITY = 0.8;

  const navigateTo = (target: Page) => {
    setPageVisible(false);
    setTimeout(() => {
      setPage(target);
      setPageVisible(true);
      setMenuOpen(false);
    }, 280);
  };

  /* Video scrub via mouse */
  const queueSeek = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.01) {
      video.currentTime = targetTimeRef.current;
    } else {
      seekingRef.current = false;
    }
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const video = videoRef.current;
      if (!video || !video.duration) return;
      const prev = prevXRef.current ?? e.clientX;
      const delta = e.clientX - prev;
      prevXRef.current = e.clientX;
      const offset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      targetTimeRef.current = Math.min(
        video.duration,
        Math.max(0, targetTimeRef.current + offset)
      );
      if (!seekingRef.current) {
        seekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onSeeked = () => queueSeek();
    video.addEventListener("seeked", onSeeked);
    return () => video.removeEventListener("seeked", onSeeked);
  }, [queueSeek]);

  /* Pills fade-in 400ms after load */
  useEffect(() => {
    const t = setTimeout(() => setPillsVisible(true), 400);
    return () => clearTimeout(t);
  }, []);

  const typewriterText =
    "I am a product and multidisciplinary designer who has spent over 15 years building and scaling the things you've used and loved.";
  const { displayed, done } = useTypewriter(typewriterText);

  const handleCopy = () => {
    navigator.clipboard.writeText("rico@ricolavender.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pillButtons = [
    { label: "Read My Case Studies", action: () => navigateTo("case-studies") },
    { label: "Browse My Designs", href: "https://design.ricolavender.com" },
    { label: "Visit My Store", href: "https://rlmercantile.com" },
    { label: "Get To Know Me", href: "https://ai.ricolavender.com" },
  ];

  return (
    <div style={{ fontFamily: "var(--font-body)" }}>
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .cursor-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>

      {/* Background video — always present, blurred on case-studies page */}
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "70% center",
          filter: page === "case-studies" ? "blur(18px) brightness(0.7)" : "none",
          transform: "scale(1.06)",
          transition: "filter 0.5s ease",
        }}
      />

      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onLogoClick={() => page !== "home" && navigateTo("home")}
      />

      {/* Page content */}
      <div
        style={{
          opacity: pageVisible ? 1 : 0,
          transition: "opacity 0.28s ease",
        }}
      >
        {page === "home" && (
          /* Hero section */
          <section
            style={{ zIndex: 1 }}
            className="relative h-screen flex flex-col justify-end md:justify-center pb-12 md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden"
          >
            <div className="max-w-xl relative z-10">
              {/* Blurred intro label */}
              <p
                className="mb-5 sm:mb-6 pointer-events-none select-none"
                style={{
                  fontSize: "clamp(18px, 4vw, 26px)",
                  lineHeight: 1.3,
                  fontWeight: 400,
                  color: "#000",
                  filter: "blur(2px)",
                }}
              >
                Hey there, I&apos;m Rico Lavender,
                <br />
                Nice To Meet You
              </p>

              {/* Typewriter text */}
              <p
                className="text-black mb-5 sm:mb-6"
                style={{
                  fontSize: "clamp(18px, 4vw, 26px)",
                  lineHeight: 1.35,
                  fontWeight: 400,
                  minHeight: "54px",
                }}
              >
                {displayed}
                {!done && (
                  <span
                    className="cursor-blink inline-block bg-black align-middle ml-[2px]"
                    style={{ width: "2px", height: "1.1em" }}
                  />
                )}
              </p>

              {/* Action pills */}
              <div
                className="flex flex-wrap gap-y-1"
                style={{
                  opacity: pillsVisible ? 1 : 0,
                  transform: pillsVisible ? "translateY(0)" : "translateY(8px)",
                  transition: "opacity 0.4s ease, transform 0.4s ease",
                }}
              >
                {pillButtons.map((btn) =>
                  "action" in btn ? (
                    <button
                      key={btn.label}
                      onClick={btn.action}
                      className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 mx-[0.2em] mb-[0.4em] hover:bg-black hover:text-white transition-colors duration-200 whitespace-nowrap cursor-pointer"
                      style={{ paddingTop: "0.3em", paddingBottom: "0.3em" }}
                    >
                      {btn.label}
                    </button>
                  ) : (
                    <a
                      key={btn.label}
                      href={btn.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 mx-[0.2em] mb-[0.4em] hover:bg-black hover:text-white transition-colors duration-200 whitespace-nowrap"
                      style={{ paddingTop: "0.3em", paddingBottom: "0.3em" }}
                    >
                      {btn.label}
                    </a>
                  )
                )}

                {/* Contact pill */}
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 mx-[0.2em] mb-[0.4em] hover:bg-white hover:text-black transition-colors duration-200 whitespace-nowrap cursor-pointer"
                  style={{ paddingTop: "0.3em", paddingBottom: "0.3em" }}
                >
                  <span>
                    Contact me:{" "}
                    <span className="underline underline-offset-1">
                      {copied ? "Copied!" : "rico@ricolavender.com"}
                    </span>
                  </span>
                  <CopyIcon />
                </button>
              </div>
            </div>
          </section>
        )}

        {page === "case-studies" && (
          <div
            style={{ zIndex: 1 }}
            className="relative min-h-screen flex flex-col pt-20 sm:pt-24"
          >
            {/* Back button */}
            <div className="px-5 sm:px-8 mb-4 relative z-10">
              <button
                onClick={() => navigateTo("home")}
                className="inline-flex items-center gap-2 text-white text-[14px] hover:opacity-70 transition-opacity cursor-pointer bg-transparent border-none"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back
              </button>
            </div>

            {/* Iframe container */}
            <div className="relative z-10 flex-1 w-full px-0">
              <iframe
                src="https://ricolavender.notion.site/ebd/8ae61c85b2eb837ca44c81edb7cb8954?v=1de61c85b2eb826385f9882d7d148b78"
                width="100%"
                height="600"
                frameBorder="0"
                allowFullScreen
                className="w-full block"
                style={{ minHeight: "calc(100vh - 120px)" }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
