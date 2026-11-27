"use client";

import { useState, useEffect, useRef } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/components/ThemeProvider";
import { Search } from "lucide-react";
import { getDocTopics } from "@/features/docs/data/docTopics";
import DocsSearchModal from "@/features/docs/components/DocsSearchModal";

export default function DocsPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const [activeTopicId, setActiveTopicId] = useState("quickstart");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
  const [simulatedCmd, setSimulatedCmd] = useState<string | null>("continue");
  const [helpfulFeedback, setHelpfulFeedback] = useState<"yes" | "no" | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const topics = getDocTopics({
    copiedSnippet,
    onCopy: handleCopy,
    simulatedCmd,
    onSimulateCmd: setSimulatedCmd,
  });

  const filteredTopics = topics.filter(
    (t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeTopic = topics.find((t) => t.id === activeTopicId) || topics[0];
  const activeIndex = topics.findIndex((t) => t.id === activeTopic.id);
  const prevTopic = activeIndex > 0 ? topics[activeIndex - 1] : null;
  const nextTopic = activeIndex < topics.length - 1 ? topics[activeIndex + 1] : null;

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-200 ${
        isLight ? "bg-white text-neutral-900" : "bg-[#000000] text-neutral-100"
      }`}
    >
      {/* ── 1. NARRATIA BRANDED TOP NAVBAR ── */}
      <header
        className={`sticky top-0 z-40 h-14 sm:h-16 w-full border-b backdrop-blur-xl transition-colors ${
          isLight ? "bg-white/85 border-slate-200" : "bg-[#040408]/90 border-white/[0.08]"
        }`}
      >
        <div className="max-w-[1536px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <a href="/" className="flex items-center gap-2.5 group">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-md shadow-purple-500/25 group-hover:scale-105 transition-transform">
                <span className="text-white font-extrabold text-sm sm:text-base tracking-tight">N</span>
              </div>
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white group-hover:text-purple-500 transition-colors">
                Narratia
              </span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20">
                Docs
              </span>
            </a>

            <div className="h-4 w-px bg-slate-200 dark:bg-white/10 hidden md:block" />

            <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
              <a
                href="/docs"
                className="px-3 py-1.5 rounded-lg text-purple-700 dark:text-purple-300 font-semibold bg-purple-50 dark:bg-purple-500/15 border border-purple-200/80 dark:border-purple-500/20"
              >
                Documentation
              </a>
              <a
                href="/dashboard"
                className="px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/5 transition-all"
              >
                Dashboard
              </a>
              <a
                href="/community"
                className="px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/5 transition-all"
              >
                Showcase
              </a>
              <a
                href="/contact"
                className="px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/5 transition-all"
              >
                Support
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`flex items-center justify-between gap-3 px-3 py-1.5 w-40 sm:w-60 rounded-xl border text-xs text-slate-500 dark:text-slate-400 transition-all cursor-pointer shadow-sm ${
                isLight
                  ? "bg-slate-100/80 hover:bg-slate-200/60 border-slate-200"
                  : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10"
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <Search className="w-3.5 h-3.5 shrink-0 text-purple-500" />
                <span className="truncate">Search docs...</span>
              </div>
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border border-slate-300 dark:border-white/15 bg-white dark:bg-white/10 font-mono text-[10px] text-slate-500 dark:text-slate-300">
                <span>⌘</span>K
              </kbd>
            </button>

            <div className="h-4 w-px bg-slate-200 dark:bg-white/10" />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* ── 2. NEXT.JS 3-COLUMN MAIN LAYOUT ── */}
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 flex">
        <aside
          className={`hidden lg:block w-64 shrink-0 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto py-8 pr-6 border-r transition-colors ${
            isLight ? "border-neutral-200" : "border-neutral-800"
          }`}
        >
          <div className="space-y-6 text-[13px]">
            {Array.from(new Set(topics.map((t) => t.category))).map((cat) => (
              <div key={cat} className="space-y-1.5">
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-200 text-xs px-2 mb-2 tracking-tight">
                  {cat}
                </h4>
                <div className="space-y-0.5 border-l border-neutral-200 dark:border-neutral-800 ml-2 pl-2">
                  {topics
                    .filter((t) => t.category === cat)
                    .map((topic) => {
                      const isActive = activeTopicId === topic.id;
                      return (
                        <button
                          key={topic.id}
                          onClick={() => setActiveTopicId(topic.id)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-md transition-all flex items-center justify-between text-[13px] cursor-pointer ${
                            isActive
                              ? "font-semibold text-purple-600 dark:text-purple-400 bg-purple-500/10 dark:bg-purple-500/15"
                              : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                          }`}
                        >
                          <span className="truncate">{topic.title}</span>
                          {topic.badge && (
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700">
                              {topic.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        <main className="flex-1 min-w-0 py-8 lg:px-12 max-w-4xl">
          <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-4 font-mono">
            <span>Docs</span>
            <span>/</span>
            <span>{activeTopic.category}</span>
            <span>/</span>
            <span className="text-neutral-900 dark:text-neutral-200 font-semibold">{activeTopic.title}</span>
          </div>

          <div className="space-y-3 pb-8 border-b border-neutral-200 dark:border-neutral-800 mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
              {activeTopic.title}
            </h1>
            <p className="text-[16px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {activeTopic.summary}
            </p>
          </div>

          <div className="space-y-8">{activeTopic.content}</div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-12 mt-12 border-t border-neutral-200 dark:border-neutral-800">
            {prevTopic ? (
              <button
                onClick={() => setActiveTopicId(prevTopic.id)}
                className={`p-4 rounded-xl border text-left transition-all group cursor-pointer ${
                  isLight ? "bg-white hover:bg-neutral-50 border-neutral-200" : "bg-neutral-950 hover:bg-neutral-900 border-neutral-800"
                }`}
              >
                <div className="text-xs text-neutral-500 flex items-center gap-1 mb-1">
                  <span>←</span> Previous
                </div>
                <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-purple-500 transition-colors">
                  {prevTopic.title}
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextTopic && (
              <button
                onClick={() => setActiveTopicId(nextTopic.id)}
                className={`p-4 rounded-xl border text-right transition-all group cursor-pointer ${
                  isLight ? "bg-white hover:bg-neutral-50 border-neutral-200" : "bg-neutral-950 hover:bg-neutral-900 border-neutral-800"
                }`}
              >
                <div className="text-xs text-neutral-500 flex items-center justify-end gap-1 mb-1">
                  Next <span>→</span>
                </div>
                <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-purple-500 transition-colors">
                  {nextTopic.title}
                </div>
              </button>
            )}
          </div>

          <div className="pt-8 mt-8 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
            <span>Was this documentation page helpful?</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setHelpfulFeedback("yes")}
                className={`px-3 py-1.5 rounded-md border transition-all cursor-pointer ${
                  helpfulFeedback === "yes"
                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-500 font-semibold"
                    : "bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => setHelpfulFeedback("no")}
                className={`px-3 py-1.5 rounded-md border transition-all cursor-pointer ${
                  helpfulFeedback === "no"
                    ? "bg-rose-500/10 border-rose-500 text-rose-500 font-semibold"
                    : "bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                No
              </button>
            </div>
          </div>
        </main>

        <aside
          className={`hidden xl:block w-64 shrink-0 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto py-8 pl-6 border-l transition-colors ${
            isLight ? "border-neutral-200" : "border-neutral-800"
          }`}
        >
          <div className="space-y-4 text-xs">
            <h4 className="font-semibold text-neutral-900 dark:text-neutral-200 uppercase tracking-wider text-[11px] font-mono">
              On this page
            </h4>
            <div className="space-y-2 text-neutral-600 dark:text-neutral-400">
              {activeTopic.subheadings.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => scrollToHeading(sub.id)}
                  className="block w-full text-left hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors truncate cursor-pointer"
                >
                  {sub.title}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <DocsSearchModal
        isOpen={isSearchOpen}
        isLight={isLight}
        searchQuery={searchQuery}
        filteredTopics={filteredTopics}
        searchInputRef={searchInputRef}
        onSearchChange={setSearchQuery}
        onSelectTopic={(id) => {
          setActiveTopicId(id);
          setIsSearchOpen(false);
          setSearchQuery("");
        }}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
