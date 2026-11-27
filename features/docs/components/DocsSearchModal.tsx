"use client";

import { RefObject } from "react";
import { Search, X, CornerDownLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { DocTopic } from "../data/docTopics";

interface DocsSearchModalProps {
  isOpen: boolean;
  isLight: boolean;
  searchQuery: string;
  filteredTopics: DocTopic[];
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSearchChange: (q: string) => void;
  onSelectTopic: (topicId: string) => void;
  onClose: () => void;
}

export default function DocsSearchModal({
  isOpen,
  isLight,
  searchQuery,
  filteredTopics,
  searchInputRef,
  onSearchChange,
  onSelectTopic,
  onClose,
}: DocsSearchModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className={`w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col ${
              isLight ? "bg-white border-neutral-200" : "bg-[#0a0a0a] border-neutral-800 text-white"
            }`}
          >
            <div className="flex items-center px-4 border-b border-neutral-200 dark:border-neutral-800">
              <Search className="w-4 h-4 text-neutral-400 shrink-0 mr-3" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search documentation, features, guides..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full py-4 text-sm bg-transparent border-none focus:outline-none text-neutral-900 dark:text-neutral-100 placeholder-neutral-400"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-md text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2 max-h-80 overflow-y-auto space-y-1">
              {filteredTopics.length === 0 ? (
                <div className="p-8 text-center text-xs text-neutral-500">
                  No results found for &quot;{searchQuery}&quot;
                </div>
              ) : (
                filteredTopics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => onSelectTopic(topic.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group cursor-pointer ${
                      isLight ? "hover:bg-neutral-100" : "hover:bg-neutral-900"
                    }`}
                  >
                    <div>
                      <div className="text-xs font-mono text-purple-500 uppercase">{topic.category}</div>
                      <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{topic.title}</div>
                      <div className="text-xs text-neutral-500 line-clamp-1">{topic.summary}</div>
                    </div>
                    <CornerDownLeft className="w-4 h-4 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))
              )}
            </div>

            <div className="p-3 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
              <div className="flex items-center gap-2">
                <span>Navigation:</span>
                <kbd className="px-1.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">ESC to close</kbd>
              </div>
              <span>Next.js Documentation Style</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

