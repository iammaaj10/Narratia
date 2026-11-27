"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import {
  Sparkles,
  Users,
  Book,
  Zap,
  OutlineIcon,
  ScreenplayIcon,
  SprintIcon,
  CharacterIcon,
} from "./LandingIcons";

export function ManuscriptPreviewSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="max-w-[1280px] mx-auto px-6 lg:pl-[120px] py-16 relative">
      <div className="relative w-full max-w-6xl mx-auto flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-3/5 z-10"
        >
          <div className={`pl-6 sm:pl-10 border-l-2 py-4 relative ${isLight ? "border-slate-300" : "border-white/10"}`}>
            <div className="mb-4 flex items-center gap-3">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wider uppercase border ${
                  isLight ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-indigo-500/10 border-indigo-500/20 text-indigo-300"
                }`}
              >
                Chapter 1
              </span>
              <span className={`text-xs mono ${isLight ? "text-slate-400" : "text-slate-500"}`}>Live Manuscript Preview</span>
            </div>

            <h2 className={`text-3xl sm:text-4xl font-extrabold mb-6 outfit tracking-tight ${isLight ? "text-slate-900" : "text-white"}`}>
              The Awakening
            </h2>

            <div className="space-y-6">
              <p className={`text-lg sm:text-xl leading-relaxed font-serif ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                The city of neon and chrome hummed beneath the heavy rain. It was a rhythmic, pulsing sound that vibrated through the floorboards of{" "}
                <span className={`px-1.5 py-0.5 rounded border text-amber-400 font-semibold ${isLight ? "bg-amber-50 border-amber-200 text-amber-800" : "bg-amber-500/10 border-amber-500/20 text-amber-300"}`}>
                  Kael&apos;s
                </span>{" "}
                tiny apartment.
              </p>

              <p className={`text-lg sm:text-xl leading-relaxed font-serif ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                He stared at the glowing{" "}
                <span className={`px-1.5 py-0.5 rounded border ${isLight ? "bg-sky-50 border-sky-200 text-sky-800" : "bg-sky-500/10 border-sky-500/20 text-sky-300"}`}>
                  cyber-terminal
                </span>
                . The cursor blinked back at him, almost mockingly. The code was compiled, the narrative locked in.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="hidden lg:block w-2/5 pl-10 space-y-4">
          <div className={`p-4 rounded-xl border backdrop-blur-md ${isLight ? "bg-white/90 border-slate-200 text-slate-800 shadow-sm" : "bg-[#0b0c10]/90 border-white/10 text-slate-200"}`}>
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
              <Users /> Character Entity
            </div>
            <div className="font-bold text-sm mb-1 outfit">Kael Vance</div>
            <div className="text-xs text-slate-400 leading-relaxed">Rogue archivist decoding legacy sequences of the old world.</div>
          </div>

          <div className={`p-4 rounded-xl border backdrop-blur-md ${isLight ? "bg-white/90 border-slate-200 text-slate-800 shadow-sm" : "bg-[#0b0c10]/90 border-white/10 text-slate-200"}`}>
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-sky-400 uppercase tracking-wider">
              <Zap /> Story Artifact
            </div>
            <div className="font-bold text-sm mb-1 outfit">Cyber-Terminal</div>
            <div className="text-xs text-slate-400 leading-relaxed">Modified hardware interface connected to the deep neural net.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BentoFeaturesSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="max-w-[1280px] mx-auto px-6 lg:pl-[120px] py-16 relative">
      <div className={`hidden lg:block absolute left-[40px] top-[100px] w-3.5 h-3.5 rounded-full border-2 bg-violet-600 transform -translate-x-1/2 z-20 ${isLight ? "border-slate-100" : "border-[#06070a]"}`} />

      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4 outfit">
          <Sparkles />
          Integrated Story Engine
        </div>
        <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 outfit ${isLight ? "text-slate-900" : "text-white"}`}>
          Everything you need to <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-purple-400 bg-clip-text text-transparent">tell your story.</span>
        </h2>
        <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
          18 integrated tools for writing, world-building, collaboration, and publishing — engineered for modern storytellers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard delay={0} badge="Beat Breakdown" title="AI Outline Generator" description="Instantly generate structured, beat-by-beat plot outlines, act breakdowns, and scene lists tailored to your story tone." icon={<OutlineIcon />} accentColor="indigo">
          <div className="mt-2 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.05] space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono text-[11px] text-indigo-400 font-medium">ACT I: THE HOOK</span>
              <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 text-[10px] border border-indigo-500/20">3 Beats</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.05]">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-slate-700 dark:text-slate-300 truncate text-[11px]">Inciting incident at midnight harbor</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-white/[0.02] border border-slate-200/40 dark:border-white/[0.04]">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              <span className="text-slate-500 dark:text-slate-400 truncate text-[11px]">Discovery of the hidden archive</span>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard delay={0.1} badge="Pro Editor" title="Rich Text Editor" description="Full WYSIWYG editor with slash commands, inline formatting, headings, code blocks, and real-time autosave to cloud." icon={<ScreenplayIcon />} accentColor="violet">
          <div className="mt-2 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.05] space-y-1.5 font-mono text-[11px]">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="flex gap-1">
                <div className="w-4 h-4 rounded bg-violet-500/15 border border-violet-500/20 flex items-center justify-center text-violet-400 text-[9px] font-bold">B</div>
                <div className="w-4 h-4 rounded bg-violet-500/15 border border-violet-500/20 flex items-center justify-center text-violet-400 text-[9px] italic">I</div>
                <div className="w-4 h-4 rounded bg-violet-500/15 border border-violet-500/20 flex items-center justify-center text-violet-400 text-[9px]">H</div>
              </div>
              <span className="text-slate-400 text-[10px]">Toolbar</span>
            </div>
            <div className="text-slate-600 dark:text-slate-300 text-[11px] leading-snug border-l-2 border-violet-500/30 pl-2">Type <span className="text-violet-400 font-semibold">/</span> for slash commands...</div>
            <div className="flex gap-1 flex-wrap mt-1">
              <span className="px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-400 text-[9px] border border-violet-500/20">/heading</span>
              <span className="px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-400 text-[9px] border border-violet-500/20">/ai-write</span>
              <span className="px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-400 text-[9px] border border-violet-500/20">/quote</span>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard delay={0.2} badge="Real-time Analytics" title="Writing Sprints & Velocity" description="Crush word count goals with timed writing sprints, real-time velocity tracking, word per minute analytics, and daily streaks." icon={<SprintIcon />} accentColor="rose">
          <div className="mt-2 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.05] space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-mono text-[11px]">SPRINT TIMER</span>
              <span className="font-mono text-emerald-400 font-semibold text-[11px]">24:18 ACTIVE</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-white/[0.06] overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-rose-400 w-[68%]" />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 font-mono pt-0.5">
              <span>1,420 words</span>
              <span className="text-slate-700 dark:text-slate-300 font-semibold">68 WPM</span>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard delay={0.3} badge="Persona Engine" title="Interactive Character AI" description="Chat in real time with your fictional characters, uncover deep psychological motivations, and auto-map relationship webs." icon={<CharacterIcon />} accentColor="amber">
          <div className="mt-2 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.05] space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-[10px] font-bold text-black">KV</div>
              <span className="text-slate-700 dark:text-slate-200 font-medium text-[11px]">Kael Vance (Protagonist)</span>
            </div>
            <div className="p-2 rounded-lg bg-white dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.05] text-slate-600 dark:text-slate-300 text-[11px] italic">
              &quot;I don&apos;t trust the Guild&apos;s council.&quot;
            </div>
          </div>
        </FeatureCard>

        <FeatureCard delay={0.4} badge="RAG Lore Memory" title="Auto Story Wiki" description="Gemini engine automatically extracts Characters, Locations, and Items as you write, keeping a living lore database." icon={<Book />} accentColor="sky">
          <div className="mt-2 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.05] flex flex-wrap gap-1.5 text-xs">
            <span className="px-2 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-300 text-[10px] flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-indigo-400" /> Kael Vance
            </span>
            <span className="px-2 py-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-400 dark:text-sky-300 text-[10px] flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-sky-400" /> Citadel 9
            </span>
            <span className="px-2 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 dark:text-amber-300 text-[10px] flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-amber-400" /> Cipher Key
            </span>
          </div>
        </FeatureCard>

        <FeatureCard delay={0.5} badge="Distraction Free" title="Zen 3D Focus Mode" description="Interactive 3D particle environments (Cosmic, Snow, Ember) that react dynamically to your typing speed and mood." icon={<Zap />} accentColor="emerald">
          <div className="mt-2 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.05] space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-[11px] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Flow State Active
              </span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 dark:text-emerald-300 text-[10px] border border-emerald-500/20">Cosmic Mode</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span>3D particle landscape synced with keyboard pace</span>
            </div>
          </div>
        </FeatureCard>
      </div>
    </section>
  );
}

const SOCIAL_CARDS = [
  {
    emoji: "🌐",
    gradient: "from-pink-500 to-rose-600",
    title: "Community Hub",
    sub: "/community",
    desc: "Discover published manuscripts from the community, filter by genre, search by author, and explore trending stories.",
    tagColor: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    tags: ["Genre Filters", "Search", "Trending"],
    delay: 0,
  },
  {
    emoji: "👤",
    gradient: "from-violet-500 to-purple-600",
    title: "Creator Profiles",
    sub: "/creator/[username]",
    desc: "Public portfolio with follower stats, social links, published manuscripts, and collaboration availability badges.",
    tagColor: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    tags: ["Follow", "Edit Bio", "Portfolio"],
    delay: 0.1,
  },
  {
    emoji: "💬",
    gradient: "from-sky-500 to-cyan-600",
    title: "Direct Messaging",
    sub: "/dashboard/messages",
    desc: "Real-time chat with other writers. Contact sidebar, threaded conversations, and read receipts — all database-backed.",
    tagColor: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    tags: ["Real-time", "Threads"],
    delay: 0.2,
  },
  {
    emoji: "🤝",
    gradient: "from-amber-500 to-orange-600",
    title: "Collaboration Pitch",
    sub: "Co-Writer Request",
    desc: "Propose roles (Co-Writer, Line Editor, Beta Reader) with a pitch message. Accept/decline with 1-click notifications.",
    tagColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    tags: ["Co-Writer", "Editor", "Beta Reader"],
    delay: 0.3,
  },
  {
    emoji: "🚀",
    gradient: "from-emerald-500 to-teal-600",
    title: "1-Click Publishing",
    sub: "Publish to Community",
    desc: "Toggle any manuscript to public with one click. Auto-generates URL slugs. Instantly appears on your profile and Community Hub.",
    tagColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    tags: ["Instant", "Auto-Slug"],
    delay: 0.4,
  },
  {
    emoji: "📖",
    gradient: "from-indigo-500 to-blue-600",
    title: "Public Story Reader",
    sub: "/story/[slug]",
    desc: "Beautiful reading experience with view count tracking, social sharing, moderated reader comments, and rich HTML rendering.",
    tagColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    tags: ["Comments", "Share", "Views"],
    delay: 0.5,
  },
];

export function SocialOrbitSection({ isLight }: { isLight: boolean }) {
  const socialScrollRef = useRef<HTMLDivElement>(null);

  const scrollSocial = (direction: "left" | "right") => {
    if (socialScrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      socialScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-[1280px] mx-auto px-6 lg:pl-[120px] py-16 relative">
      <div className={`hidden lg:block absolute left-[40px] top-[80px] w-3.5 h-3.5 rounded-full border-2 bg-pink-500 transform -translate-x-1/2 z-20 ${isLight ? "border-slate-100" : "border-[#06070a]"}`} />

      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold uppercase tracking-wider mb-4 outfit">
            <Users /> Creator Network
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 outfit ${isLight ? "text-slate-900" : "text-white"}`}>
            Write alone. <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-amber-400 bg-clip-text text-transparent">Publish together.</span>
          </h2>
          <p className={`text-sm sm:text-base max-w-2xl leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
            A full social layer to discover stories, follow creators, pitch collaborations, and build your audience.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => scrollSocial("left")}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold text-sm transition-all hover:scale-105 active:scale-95 ${
              isLight
                ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm"
                : "bg-white/10 border-white/10 text-white hover:bg-white/15 hover:border-white/20"
            }`}
            title="Scroll Left"
            aria-label="Scroll Left"
          >
            ←
          </button>
          <button
            onClick={() => scrollSocial("right")}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold text-sm transition-all hover:scale-105 active:scale-95 ${
              isLight
                ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm"
                : "bg-white/10 border-white/10 text-white hover:bg-white/15 hover:border-white/20"
            }`}
            title="Scroll Right"
            aria-label="Scroll Right"
          >
            →
          </button>
        </div>
      </div>

      <div className="relative -mx-6 px-6">
        <div
          ref={socialScrollRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {SOCIAL_CARDS.map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: card.delay }}
              className={`flex-shrink-0 w-[300px] snap-center rounded-2xl p-5 border transition-all hover:-translate-y-1 ${
                isLight ? "bg-white border-slate-200 shadow-sm hover:shadow-lg" : "bg-[#0b0c10] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white text-xs`}>
                  {card.emoji}
                </div>
                <div>
                  <div className={`text-sm font-bold outfit ${isLight ? "text-slate-900" : "text-white"}`}>{card.title}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{card.sub}</div>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-3">{card.desc}</p>
              <div className="flex gap-1.5 flex-wrap">
                {card.tags.map((tag) => (
                  <span key={tag} className={`px-2 py-0.5 rounded-full text-[9px] border ${card.tagColor}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <div className={`absolute right-0 top-0 bottom-4 w-20 pointer-events-none bg-gradient-to-l z-10 ${isLight ? "from-[#f8fafc]" : "from-[#06070a]"}`} />
      </div>
    </section>
  );
}

const POWER_TOOLS = [
  { emoji: "🤖", title: "AI Writing Partner", desc: "Gemini-powered contextual assistant that continues your prose, suggests dialogue, and rewrites passages in your voice.", tag: "Gemini 2.5 Flash", color: "indigo" },
  { emoji: "📤", title: "Multi-Format Export", desc: "Export manuscripts to PDF, DOCX, HTML, Markdown, and EPUB formats with chapter-aware table of contents.", tag: "5 Formats", color: "violet" },
  { emoji: "🔔", title: "Smart Notifications", desc: "Real-time alerts for collaboration invites, new followers, comment approvals, and team activity in your workspace.", tag: "Live Push", color: "amber" },
  { emoji: "🕐", title: "Version History", desc: "Full diff-based revision timeline. Restore any previous version of your story phase with one click.", tag: "Time Travel", color: "sky" },
  { emoji: "📊", title: "Writing Analytics", desc: "Track total word count, writing velocity over time, daily streaks, most productive hours, and genre distribution.", tag: "Deep Stats", color: "rose" },
  { emoji: "👥", title: "Team Workspace", desc: "Invite collaborators by email. Manage roles (Owner, Editor, Viewer). Shared modules, phases, and real-time edit access.", tag: "Multi-Player", color: "emerald" },
  { emoji: "🔐", title: "RLS-Secured Database", desc: "Every table enforces Row Level Security. Only owners can update projects. Only participants can read private DMs.", tag: "Zero-Trust", color: "indigo" },
  { emoji: "🎨", title: "Dual Theme Engine", desc: "Crisp light mode and immersive dark mode across every page — landing, dashboard, editor, community, and profiles.", tag: "Light & Dark", color: "violet" },
];

export function PowerStackSection({ isLight }: { isLight: boolean }) {
  return (
    <section className="max-w-[1280px] mx-auto px-6 lg:pl-[120px] py-16 relative">
      <div className={`hidden lg:block absolute left-[40px] top-[80px] w-3.5 h-3.5 rounded-full border-2 bg-emerald-500 transform -translate-x-1/2 z-20 ${isLight ? "border-slate-100" : "border-[#06070a]"}`} />

      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4 outfit">
          <Zap /> Power Stack
        </div>
        <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 outfit ${isLight ? "text-slate-900" : "text-white"}`}>
          Craft with <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">precision tools.</span>
        </h2>
        <p className={`text-sm sm:text-base max-w-2xl leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
          Advanced professional-grade tools layered into every workspace for manuscript quality and productivity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {POWER_TOOLS.map((tool, i) => (
          <motion.div
            key={tool.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={`flex items-start gap-4 p-4 rounded-xl border transition-all hover:-translate-y-0.5 ${
              isLight
                ? "bg-white/80 border-slate-200 hover:border-slate-300 hover:shadow-md"
                : "bg-[#0b0c10]/80 border-white/[0.08] hover:border-white/15 hover:shadow-lg"
            }`}
          >
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg border ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-white/[0.03] border-white/10"
              }`}
            >
              {tool.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className={`text-sm font-bold outfit ${isLight ? "text-slate-900" : "text-white"}`}>{tool.title}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[9px] font-semibold border ${
                    {
                      indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
                      violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
                      amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
                      sky: "bg-sky-500/10 text-sky-400 border-sky-500/20",
                      rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
                      emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                    }[tool.color]
                  }`}
                >
                  {tool.tag}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{tool.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function CtaSection({ isLight, onGetStarted }: { isLight: boolean; onGetStarted: () => void }) {
  return (
    <section className="max-w-[1280px] mx-auto px-6 lg:pl-[120px] py-16 relative">
      <div className={`hidden lg:block absolute left-[40px] top-[80px] w-3.5 h-3.5 rounded-full border-2 bg-indigo-600 transform -translate-x-1/2 z-20 ${isLight ? "border-slate-100" : "border-[#06070a]"}`} />

      <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative max-w-5xl mx-auto rounded-3xl p-[1px] overflow-hidden shadow-2xl">
        <div
          className={`rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-xl border ${
            isLight ? "bg-white/90 border-slate-200 shadow-xl" : "bg-[#0b0c10]/90 border-white/10 shadow-black"
          }`}
        >
          <div className="relative z-10 text-center md:text-left flex-1">
            <h2 className={`text-2xl md:text-4xl font-extrabold mb-3 outfit tracking-tight ${isLight ? "text-slate-900" : "text-white"}`}>
              Your universe awaits.
            </h2>
            <p className={`text-sm md:text-base leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
              An intelligent workspace where your story&apos;s universe remembers itself as you write.
            </p>
          </div>

          <div className="relative z-10 flex-shrink-0">
            <button onClick={onGetStarted} className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all outfit">
              Begin your narrative free
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function LandingFooter({ isLight }: { isLight: boolean }) {
  return (
    <footer
      className={`max-w-[1280px] mx-auto px-6 lg:pl-[120px] py-10 mt-8 border-t text-xs transition-colors ${
        isLight ? "border-slate-200 text-slate-500" : "border-white/10 text-slate-400"
      }`}
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded bg-indigo-600 flex items-center justify-center font-bold text-[10px] text-white">N</div>
          <span>© 2026 Narratia Inc. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="/terms" className="hover:text-indigo-400 transition-colors">Terms</a>
          <a href="/privacy" className="hover:text-indigo-400 transition-colors">Privacy</a>
          <a href="/docs" className="hover:text-indigo-400 transition-colors">Docs</a>
          <a href="/contact" className="hover:text-indigo-400 transition-colors">Contact</a>
        </div>

        <div>
          Developed by <span className={`font-medium ${isLight ? "text-slate-900" : "text-white"}`}>Maaj Bhadgaonkar</span>
        </div>
      </div>
    </footer>
  );
}

