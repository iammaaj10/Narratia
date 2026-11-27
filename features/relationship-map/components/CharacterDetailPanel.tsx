"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Users, X } from "lucide-react";
import type { CharacterProfile } from "@/lib/ai/characterAI";
import { DEFAULT_ROLE_COLOR, ROLE_COLORS } from "../types";

interface CharacterDetailPanelProps {
  profile: CharacterProfile | null;
  onClose: () => void;
  onViewFullProfile: () => void;
}

export default function CharacterDetailPanel({
  profile,
  onClose,
  onViewFullProfile,
}: CharacterDetailPanelProps) {
  return (
    <AnimatePresence>
      {profile && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="absolute top-0 right-0 bottom-0 w-80 bg-slate-900/95 backdrop-blur-xl border-l border-white/10 z-50 flex flex-col shadow-2xl"
        >
          <div className="p-5 border-b border-white/10 flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">{profile.name}</h2>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide inline-block"
                style={{
                  backgroundColor: ROLE_COLORS[profile.role.toLowerCase()]?.glow || DEFAULT_ROLE_COLOR.glow,
                  color: ROLE_COLORS[profile.role.toLowerCase()]?.border || DEFAULT_ROLE_COLOR.border,
                  border: `1px solid ${ROLE_COLORS[profile.role.toLowerCase()]?.border || DEFAULT_ROLE_COLOR.border}`,
                }}
              >
                {profile.role}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {profile.portrait_url && (
              <div className="w-full aspect-square rounded-2xl overflow-hidden border border-white/10">
                <img src={profile.portrait_url} alt={profile.name} className="w-full h-full object-cover" />
              </div>
            )}

            {profile.personality && (
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Personality</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{profile.personality}</p>
              </div>
            )}

            {profile.desire && (
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Core Desire</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{profile.desire}</p>
              </div>
            )}

            {profile.internal_flaw && (
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Internal Flaw</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{profile.internal_flaw}</p>
              </div>
            )}

            {profile.relationships && profile.relationships.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Users className="w-3.5 h-3.5" /> Connections
                </h3>
                <div className="space-y-2">
                  {profile.relationships.map((rel, idx) => (
                    <div key={idx} className="bg-white/5 rounded-lg p-3 text-sm">
                      <span className="font-semibold text-white block mb-0.5">{rel.character_name}</span>
                      <span className="text-gray-400 text-xs">{rel.relationship}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-white/10 bg-black/20">
            <button
              onClick={onViewFullProfile}
              className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl transition-colors text-sm"
            >
              View Full Profile
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

