import { useEffect, useRef, useState, useCallback } from "react";
import logomark from "@/imports/Logomark___Lavender_1.png";
import PromptCards from "@/imports/Container/index";

type Page = "home" | "prompt-library";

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

/* ─── Prompt Library page ─── */
function PromptLibraryPage() {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px 80px",
        fontFamily: "var(--font-body)",
      }}
    >
      <style>{`
        @media (max-width: 900px) {
          .c1-title { font-size: 2.25rem !important; }
        }
        @media (max-width: 600px) {
          .c1-title { font-size: 2.25rem !important; }
        }
      `}</style>

      <h1
        className="c1-title"
        style={{
          fontSize: "2.75rem",
          fontWeight: 500,
          color: "#ffffff",
          letterSpacing: "-0.02em",
          marginBottom: "12px",
          textAlign: "center",
          fontFamily: "var(--font-heading)",
        }}
      >
        My Prompt Library
      </h1>

      <p
        className="c1-subtitle"
        style={{
          fontSize: "1.125rem",
          color: "#ffffff",
          lineHeight: 1.5,
          marginBottom: "50px",
          textAlign: "center",
          maxWidth: "520px",
        }}
      >
        I&apos;m building a library of micro-animation and design-related prompts to share with the community. Check back often as I will continue to update.
      </p>

      <div style={{ width: "100%", maxWidth: "960px", overflowX: "auto" }}>
        <PromptCards />
      </div>
    </div>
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

  useEffect(() => {
    const t = setTimeout(() => setPillsVisible(true), 400);
    return () => clearTimeout(t);
  }, []);

  const typewriterText =
    "I'm an interdisciplinary design leader who builds products and experiences people love. 15 years of design experince, the last few with AI in the mix. (Cause why not?)";
  const { displayed, done } = useTypewriter(typewriterText);

  const handleCopy = () => {
    navigator.clipboard.writeText("rico@ricolavender.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pillButtons = [
    { label: "UX Case Studies", href: "https://case-studies.carrd.co/" },
    { label: "My Design Book", href: "https://design.ricolavender.com" },
    { label: "My Prompt Library", action: () => navigateTo("prompt-library") },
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

      {/* Background video — blurred on prompt-library page */}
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
          filter: page === "prompt-library" ? "blur(24px) brightness(0.65)" : "none",
          transform: "scale(1.07)",
          transition: "filter 0.5s ease",
        }}
      />

      {/* Mobile overlay */}
      <div
        style={{ zIndex: 9 }}
        className={`fixed inset-0 bg-white/95 backdrop-blur-sm flex flex-col justify-center px-8 gap-8 md:hidden transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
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
        <div
          className="flex flex-row items-center gap-3 cursor-pointer"
          onClick={() => page !== "home" && navigateTo("home")}
        >
          <img src={logomark} alt="RL logomark" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
          <span
            style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" }}
            className="text-black tracking-tight text-base sm:text-lg"
          >
            Rico (S) Lavender
          </span>
          <span
            style={{ letterSpacing: "-0.02em", fontFamily: "var(--font-heading)" }}
            className="text-[25px] sm:text-[30px] text-black select-none leading-none"
          >
            ✳︎
          </span>
        </div>

        <a
          href="mailto:rico@ricolavender.com"
          className="hidden md:inline text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
        >
          Get in touch
        </a>

        <button
          className="md:hidden flex flex-col gap-[5px] p-1 cursor-pointer bg-transparent border-none"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 bg-black transition-all duration-300 origin-center"
            style={{ height: "2px", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }}
          />
          <span
            className="block w-6 bg-black transition-all duration-300"
            style={{ height: "2px", opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 bg-black transition-all duration-300 origin-center"
            style={{ height: "2px", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }}
          />
        </button>
      </nav>

      {/* Footer */}
      <footer
        style={{ zIndex: 1, fontSize: "12px" }}
        className="fixed bottom-6 left-0 right-0 px-5 sm:px-8 md:px-10 text-black pointer-events-none select-none"
      >
        ©Rico Lavender 2026. All Rights Reserved.
      </footer>

      {/* Page content */}
      <div
        style={{
          opacity: pageVisible ? 1 : 0,
          transition: "opacity 0.28s ease",
        }}
      >
        {page === "home" && (
          <section
            style={{ zIndex: 1 }}
            className="relative h-screen flex flex-col justify-end md:justify-center pb-12 md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden"
          >
            <div className="max-w-xl relative z-10">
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

        {page === "prompt-library" && <PromptLibraryPage />}
      </div>
    </div>
  );
}
