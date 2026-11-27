import type { CharacterProfile } from "@/lib/ai/characterAI";

export type MapNode = {
  id: string;
  profile: CharacterProfile;
  x: number;
  y: number;
  radius: number;
};

export type MapEdge = {
  source: string;
  target: string;
  label: string;
};

export const ROLE_COLORS: Record<string, { bg: string; border: string; glow: string }> = {
  protagonist: { bg: "#4f46e5", border: "#818cf8", glow: "rgba(79, 70, 229, 0.4)" },
  antagonist: { bg: "#e11d48", border: "#fb7185", glow: "rgba(225, 29, 72, 0.4)" },
  supporting: { bg: "#0d9488", border: "#2dd4bf", glow: "rgba(13, 148, 136, 0.4)" },
  minor: { bg: "#475569", border: "#94a3b8", glow: "rgba(71, 85, 105, 0.4)" },
};

export const DEFAULT_ROLE_COLOR = { bg: "#475569", border: "#94a3b8", glow: "rgba(71, 85, 105, 0.4)" };

