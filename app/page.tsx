"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/components/ThemeProvider";
import { ChevronRight } from "@/features/landing/components/LandingIcons";
import HolographicBook from "@/features/landing/components/HolographicBook";
import {
  ManuscriptPreviewSection,
  BentoFeaturesSection,
  SocialOrbitSection,
  PowerStackSection,
  CtaSection,
  LandingFooter,
} from "@/features/landing/components/LandingSections";

export default function Page() {
  const router = useRouter();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navSolid = scrollY > 20;

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div
      ref={containerRef}
      className="min-h-screen relative overflow-hidden transition-colors duration-500"
      style={{
        background: isLight ? "#f8fafc" : "#06070a",
        color: isLight ? "#0f172a" : "#f1f5f9",
      }}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

        body {
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
          -webkit-font-smoothing: antialiased;
          background: ${isLight ? "#f8fafc" : "#06070a"};
          color: ${isLight ? "#0f172a" : "#f1f5f9"};
        }

        h1, h2, h3, h4, h5, h6, .outfit {
          font-family: "Outfit", sans-serif;
        }

        .mono { font-family: "JetBrains Mono", monospace; }
        .transform-style-3d { transform-style: preserve-3d; }

        ::selection {
          background: ${isLight ? "rgba(99,102,241,0.2)" : "rgba(124,58,237,0.3)"};
          color: ${isLight ? "#1e1b4b" : "#fff"};
        }

        .bg-grid {
          background-image: ${isLight
            ? "linear-gradient(rgba(15, 23, 42, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.03) 1px, transparent 1px)"
            : "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)"
          };
          background-size: 40px 40px;
          background-position: center center;
        }
      `}</style>

      {/* ── BACKGROUND AMBIENT LIGHTING ── */}
      <div className={`absolute inset-0 bg-grid z-0 pointer-events-none ${isLight ? "opacity-80" : "opacity-60"}`} />
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full blur-[140px] pointer-events-none ${isLight ? "bg-indigo-500/5" : "bg-indigo-600/10"}`} />

      {/* ── NAVBAR ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: navSolid
            ? isLight
              ? "rgba(248, 250, 252, 0.85)"
              : "rgba(6, 7, 10, 0.85)"
            : "transparent",
          backdropFilter: navSolid ? "blur(16px)" : "none",
          borderBottom: navSolid
            ? isLight
              ? "1px solid rgba(15,23,42,0.08)"
              : "1px solid rgba(255,255,255,0.06)"
            : "1px solid transparent",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-sm text-white shadow-md outfit">
              N
            </div>
            <span className="font-bold text-xl tracking-tight outfit">Narratia</span>
          </a>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => router.push("/login")}
              className={`text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors outfit ${
                isLight ? "text-slate-700 hover:text-indigo-600" : "text-slate-300 hover:text-white"
              }`}
            >
              Sign in
            </button>
            <button
              onClick={() => router.push("/register")}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm hover:shadow transition-all outfit"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* ── MAIN TIMELINE (LEFT GUTTER) ── */}
      <div
        className="hidden lg:block absolute top-[90px] bottom-0 left-[max(0px,calc(50%-640px+40px))] w-[1px] z-10"
        style={{ background: isLight ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.06)", transform: "translateX(-50%)" }}
      >
        <motion.div className="w-full bg-gradient-to-b from-indigo-500 via-violet-500 to-indigo-500 origin-top" style={{ scaleY, height: "100%" }} />
      </div>

      <main className="relative z-10 pt-[96px]">
        {/* ── HERO SECTION ── */}
        <section className="max-w-[1280px] mx-auto px-6 lg:pl-[120px] pb-20 relative">
          <div className={`hidden lg:block absolute left-[40px] top-[14px] w-3.5 h-3.5 rounded-full border-2 bg-indigo-600 transform -translate-x-1/2 z-20 ${isLight ? "border-slate-100" : "border-[#06070a]"}`} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className={`text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight mb-6 outfit ${isLight ? "text-slate-900" : "text-white"}`}>
                Your AI-Powered <br />
                <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-purple-400 bg-clip-text text-transparent">Writing Ecosystem.</span>
              </h1>

              <p className={`text-base sm:text-lg max-w-xl font-normal leading-relaxed mb-8 ${isLight ? "text-slate-600" : "text-slate-300"}`}>
                The ultimate workspace for modern authors. From auto-extracting{" "}
                <span className={`font-medium ${isLight ? "text-slate-900" : "text-white"}`}>Story Wikis</span> and{" "}
                <span className={`font-medium ${isLight ? "text-slate-900" : "text-white"}`}>RAG lore memory</span> to our focused{" "}
                <span className={`font-medium ${isLight ? "text-slate-900" : "text-white"}`}>Zen 3D writing mode</span>.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
                <button
                  onClick={() => router.push("/register")}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35 transition-all flex items-center justify-center gap-2 outfit"
                >
                  Start writing free
                  <ChevronRight />
                </button>
                <button
                  onClick={() => router.push("/login")}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 outfit ${
                    isLight
                      ? "border-slate-200 hover:border-slate-300 bg-white/80 text-slate-800"
                      : "border-white/10 hover:border-white/20 bg-white/[0.03] text-slate-200"
                  }`}
                >
                  Sign in to workspace
                </button>
              </div>

              <div className={`flex flex-wrap gap-6 sm:gap-8 border-t pt-6 max-w-xl ${isLight ? "border-slate-200" : "border-white/10"}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-base shrink-0">
                    🧠
                  </div>
                  <div>
                    <div className={`text-sm font-bold outfit ${isLight ? "text-slate-900" : "text-white"}`}>AI Lore Memory</div>
                    <div className={`text-xs font-medium outfit ${isLight ? "text-slate-500" : "text-slate-400"}`}>Smart RAG Vector Engine</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-base shrink-0">
                    👥
                  </div>
                  <div>
                    <div className={`text-sm font-bold outfit ${isLight ? "text-slate-900" : "text-white"}`}>Solo & Team Mode</div>
                    <div className={`text-xs font-medium outfit ${isLight ? "text-slate-500" : "text-slate-400"}`}>Multi-Author Collaboration</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center font-bold text-base shrink-0">
                    🎬
                  </div>
                  <div>
                    <div className={`text-sm font-bold outfit ${isLight ? "text-slate-900" : "text-white"}`}>Multi-Format Export</div>
                    <div className={`text-xs font-medium outfit ${isLight ? "text-slate-500" : "text-slate-400"}`}>PDF, ePub, FDX & Script</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <HolographicBook isLight={isLight} />
          </div>
        </section>

        <ManuscriptPreviewSection isLight={isLight} />
        <BentoFeaturesSection isLight={isLight} />
        <SocialOrbitSection isLight={isLight} />
        <PowerStackSection isLight={isLight} />
        <CtaSection isLight={isLight} onGetStarted={() => router.push("/register")} />
        <LandingFooter isLight={isLight} />
      </main>
    </div>
  );
}
