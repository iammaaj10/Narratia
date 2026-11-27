"use client";

import { motion } from "framer-motion";
import { BookOpen, PlusCircle, Star, Wand2 } from "lucide-react";

interface DashboardEmptyStateProps {
  onAIGenerator: () => void;
  onCreateBlank: () => void;
}

export default function DashboardEmptyState({
  onAIGenerator,
  onCreateBlank,
}: DashboardEmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 px-4 text-center"
    >
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full" />
        <motion.div
          whileHover={{ scale: 1.05, rotate: 5 }}
          className="relative w-32 h-32 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-xl"
        >
          <BookOpen className="w-14 h-14 text-purple-300" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -top-3 -right-3"
          >
            <Star className="w-8 h-8 text-pink-400 fill-pink-400" />
          </motion.div>
        </motion.div>
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
        Your Story Awaits
      </h1>
      <p className="text-gray-400 text-lg max-w-md mx-auto mb-10">
        The blank page is full of possibilities. Start your first masterpiece manually or let AI guide your imagination.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-lg">
        <button
          onClick={onAIGenerator}
          className="group relative flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 hover:from-blue-500/20 hover:to-cyan-500/20 text-cyan-300 rounded-2xl font-semibold border border-cyan-500/20 transition-all duration-300"
        >
          <Wand2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
          AI Generator
        </button>

        <button
          onClick={onCreateBlank}
          className="group relative flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
        >
          <PlusCircle className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          Create Blank
        </button>
      </div>
    </motion.div>
  );
}

