"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap } from "./LandingIcons";

export default function HolographicBook({ isLight }: { isLight: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="hidden lg:flex relative w-full h-[540px] items-center justify-center"
      style={{ perspective: 1500 }}
    >
      <motion.div
        animate={{ rotateX: [18, 24, 18], rotateY: [-24, -14, -24], y: [-12, 12, -12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[480px] h-[340px] transform-style-3d"
      >
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full blur-[80px] pointer-events-none ${isLight ? "bg-indigo-500/10" : "bg-indigo-600/15"}`} />

        {/* Left Book Base / Pages Stack */}
        <div
          className={`absolute top-0 right-1/2 w-[240px] h-full backdrop-blur-xl border-y border-l rounded-l-[20px] origin-right flex items-center justify-center overflow-hidden ${
            isLight ? "bg-white/90 border-slate-200 shadow-lg" : "bg-[#0b0c10]/90 border-white/10 shadow-2xl"
          }`}
          style={{ transform: "rotateY(-4deg)" }}
        >
          <div className={`w-[140%] h-[140%] absolute border rounded-full ${isLight ? "border-indigo-500/10" : "border-indigo-500/5"}`} style={{ transform: "translate(-20%, -10%)" }} />
        </div>
        <div
          className={`absolute top-0 right-1/2 w-[240px] h-full border-y border-l rounded-l-[20px] origin-right ${
            isLight ? "bg-slate-50/90 border-slate-200/60" : "bg-[#08090d]/90 border-white/5"
          }`}
          style={{ transform: "rotateY(-8deg) translateZ(-6px)" }}
        />
        <div
          className={`absolute top-0 right-1/2 w-[240px] h-full border-y border-l rounded-l-[20px] origin-right ${
            isLight ? "bg-slate-100 border-slate-200/60" : "bg-[#06070a] border-white/5"
          }`}
          style={{ transform: "rotateY(-12deg) translateZ(-12px)" }}
        />

        {/* Right Book Base / Pages Stack */}
        <div
          className={`absolute top-0 left-1/2 w-[240px] h-full backdrop-blur-xl border-y border-r rounded-r-[20px] origin-left flex items-center justify-center overflow-hidden ${
            isLight ? "bg-white/90 border-slate-200 shadow-lg" : "bg-[#0b0c10]/90 border-white/10 shadow-2xl"
          }`}
          style={{ transform: "rotateY(4deg)" }}
        >
          <div className={`w-[140%] h-[140%] absolute border rounded-full ${isLight ? "border-indigo-500/10" : "border-indigo-500/5"}`} style={{ transform: "translate(20%, -10%)" }} />
        </div>
        <div
          className={`absolute top-0 left-1/2 w-[240px] h-full border-y border-r rounded-r-[20px] origin-left ${
            isLight ? "bg-slate-50/90 border-slate-200/60" : "bg-[#08090d]/90 border-white/5"
          }`}
          style={{ transform: "rotateY(8deg) translateZ(-6px)" }}
        />
        <div
          className={`absolute top-0 left-1/2 w-[240px] h-full border-y border-r rounded-r-[20px] origin-left ${
            isLight ? "bg-slate-100 border-slate-200/60" : "bg-[#06070a] border-white/5"
          }`}
          style={{ transform: "rotateY(12deg) translateZ(-12px)" }}
        />

        {/* Book Spine Shadow */}
        <div
          className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 bg-gradient-to-r blur-[2px] z-10 ${
            isLight ? "from-transparent via-slate-400/20 to-transparent" : "from-transparent via-white/15 to-transparent"
          }`}
        />
        <div className="absolute top-[-10px] bottom-[-10px] left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent rounded-[50%] blur-lg z-10" />

        {/* Animated Flipping Holographic Pages */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className={`absolute top-0 left-1/2 w-[240px] h-full origin-left overflow-hidden flex flex-col justify-between p-6 rounded-r-[20px] border-y border-r ${
              isLight ? "border-indigo-400/30" : "border-indigo-500/30"
            }`}
            style={{
              background: isLight
                ? "linear-gradient(to right, rgba(99,102,241,0.1), rgba(139,92,246,0.03))"
                : "linear-gradient(to right, rgba(99,102,241,0.12), rgba(139,92,246,0.02))",
              backdropFilter: "blur(8px)",
            }}
            initial={{ rotateY: 3, opacity: 0 }}
            animate={{ rotateY: -183, opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2,
            }}
          >
            <div className="flex items-center justify-between">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  isLight ? "bg-white/90 border-indigo-200 text-indigo-600 shadow-sm" : "bg-indigo-500/10 border-indigo-500/30 text-indigo-300"
                }`}
              >
                {i % 2 === 0 ? <Sparkles /> : <Zap />}
              </div>
              <span className="text-[10px] font-mono text-indigo-400 font-medium">PAGE 0{i + 1}</span>
            </div>

            <div className="space-y-3 w-full my-auto">
              <div className={`h-2 w-full rounded-full overflow-hidden relative ${isLight ? "bg-indigo-200/50" : "bg-indigo-300/20"}`}>
                <motion.div
                  className="absolute top-0 bottom-0 left-0 bg-indigo-500 w-1/3 rounded-full blur-[1px]"
                  animate={{ x: [-80, 240] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: i * 0.4 }}
                />
              </div>
              <div className={`h-2 w-5/6 rounded-full ${isLight ? "bg-indigo-200/40" : "bg-indigo-300/15"}`} />
              <div className={`h-2 w-4/6 rounded-full ${isLight ? "bg-indigo-200/30" : "bg-indigo-300/10"}`} />

              <div
                className={`mt-4 p-3 rounded-lg border text-[11px] font-serif leading-snug italic ${
                  isLight ? "border-indigo-200/60 bg-indigo-50/50 text-indigo-900" : "border-indigo-500/20 bg-indigo-500/10 text-indigo-200"
                }`}
              >
                &quot;Chapter {i + 1}: The sequence began to unfold...&quot;
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
              <span>AUTO-SYNCED</span>
              <span className="text-emerald-400">LIVE</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

