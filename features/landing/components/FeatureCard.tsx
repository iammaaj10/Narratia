"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

interface FeatureCardProps {
  delay: number;
  badge: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: "indigo" | "violet" | "sky" | "amber" | "emerald" | "rose";
  children: React.ReactNode;
}

export default function FeatureCard({
  delay,
  badge,
  title,
  description,
  icon,
  accentColor,
  children,
}: FeatureCardProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const badgeStyles = {
    indigo: isLight ? "bg-indigo-50 text-indigo-700 border-indigo-200" : "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
    violet: isLight ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-purple-500/10 text-purple-300 border-purple-500/20",
    sky: isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 text-sky-300 border-sky-500/20",
    amber: isLight ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-amber-500/10 text-amber-300 border-amber-500/20",
    emerald: isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    rose: isLight ? "bg-rose-50 text-rose-700 border-rose-200" : "bg-rose-500/10 text-rose-300 border-rose-500/20",
  }[accentColor];

  const iconStyles = {
    indigo: isLight ? "bg-indigo-50 text-indigo-600 border-indigo-100" : "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    violet: isLight ? "bg-purple-50 text-purple-600 border-purple-100" : "bg-purple-500/10 text-purple-400 border-purple-500/20",
    sky: isLight ? "bg-sky-50 text-sky-600 border-sky-100" : "bg-sky-500/10 text-sky-400 border-sky-500/20",
    amber: isLight ? "bg-amber-50 text-amber-600 border-amber-100" : "bg-amber-500/10 text-amber-400 border-amber-500/20",
    emerald: isLight ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    rose: isLight ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-rose-500/10 text-rose-400 border-rose-500/20",
  }[accentColor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay }}
      className={`group relative rounded-2xl p-6 transition-all duration-300 cursor-default flex flex-col justify-between overflow-hidden ${
        isLight
          ? "bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-slate-300 hover:shadow-xl hover:-translate-y-0.5"
          : "bg-[#0b0c10]/80 backdrop-blur-xl border border-white/[0.08] hover:border-white/20 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:-translate-y-0.5"
      }`}
      onMouseMove={handleMouseMove}
    >
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />

      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              ${isLight ? "rgba(99, 102, 241, 0.05)" : "rgba(255, 255, 255, 0.04)"},
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 ${iconStyles}`}>
            {icon}
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border tracking-wide uppercase ${badgeStyles}`}>
            {badge}
          </span>
        </div>

        <h3 className={`text-lg font-bold mb-2 tracking-tight outfit ${isLight ? "text-slate-900" : "text-white"}`}>
          {title}
        </h3>
        <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
          {description}
        </p>
      </div>

      <div className="relative z-10 mt-6 pt-2 border-t border-slate-100 dark:border-white/[0.05]">
        {children}
      </div>
    </motion.div>
  );
}

