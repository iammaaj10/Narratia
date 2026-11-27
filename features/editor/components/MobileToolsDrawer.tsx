"use client";

import { useEffect } from "react";
import {
  Save,
  Clock,
  Check,
  AlertCircle,
  MessageSquare,
  History,
  X,
  Wand2,
  Maximize,
  BookMarked,
  RefreshCw,
  Users,
  Flame,
  Edit,
} from "lucide-react";
import type { SaveStatus } from "../types";

interface MobileToolsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wordCount: number;
  charCount: number;
  saveStatus: SaveStatus;
  canEdit: boolean;
  isSprintActive: boolean;
  sprintTimeLeft: string;
  showWiki: boolean;
  showComments: boolean;
  isSyncingMemory: boolean;
  hasUnsavedChanges: boolean;
  projectId: string;
  onEditSceneInfo: () => void;
  onOpenSprint: () => void;
  onOpenFocus: () => void;
  onOpenAIPartner: () => void;
  onToggleWiki: () => void;
  onToggleComments: () => void;
  onMemorySync: () => void;
  onOpenVersionHistory: () => void;
  onManualSave: () => void;
}

export default function MobileToolsDrawer({
  isOpen,
  onClose,
  wordCount,
  charCount,
  saveStatus,
  canEdit,
  isSprintActive,
  sprintTimeLeft,
  showWiki,
  showComments,
  isSyncingMemory,
  hasUnsavedChanges,
  projectId,
  onEditSceneInfo,
  onOpenSprint,
  onOpenFocus,
  onOpenAIPartner,
  onToggleWiki,
  onToggleComments,
  onMemorySync,
  onOpenVersionHistory,
  onManualSave,
}: MobileToolsDrawerProps) {
  useEffect(() => {
    const root = document.getElementById("phase-page-root");
    if (!root) return;
    if (isOpen) {
      root.style.overflow = "hidden";
      root.style.touchAction = "none";
    } else {
      root.style.overflow = "";
      root.style.touchAction = "";
    }
    return () => {
      root.style.overflow = "";
      root.style.touchAction = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Mobile Slide-out Menu */}
      <div
        className={`
        fixed top-14 right-0 bottom-0 w-[85vw] max-w-80 z-50
        bg-gray-900 backdrop-blur-xl border-l border-white/10
        flex flex-col
        transform transition-transform duration-300 ease-in-out lg:hidden
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
      >
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-950/80 flex-shrink-0">
          <h3 className="text-lg font-bold text-white">Editor Tools</h3>
          <button
            onClick={onClose}
            className="px-3 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/15 transition-all flex items-center gap-1 text-xs font-semibold cursor-pointer"
            title="Close Menu"
          >
            <X className="w-5 h-5" />
            <span>Close</span>
          </button>
        </div>

        <div
          className="p-4 space-y-3 flex-1 overflow-y-auto overscroll-contain touch-pan-y pb-24"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {/* Stats */}
          <div className="bg-white/5 rounded-xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Words</span>
              <span className="text-white font-semibold">
                {wordCount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Characters</span>
              <span className="text-white font-semibold">
                {charCount.toLocaleString()}
              </span>
            </div>
            <div className="pt-3 border-t border-white/10">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Status</span>
                <div className="flex items-center gap-2">
                  {saveStatus === "saving" && (
                    <>
                      <Clock className="w-4 h-4 text-yellow-400 animate-spin" />
                      <span className="text-sm text-yellow-400">Saving...</span>
                    </>
                  )}
                  {saveStatus === "saved" && (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-green-400">Saved</span>
                    </>
                  )}
                  {saveStatus === "error" && (
                    <>
                      <AlertCircle className="w-4 h-4 text-red-400" />
                      <span className="text-sm text-red-400">Error</span>
                    </>
                  )}
                  {saveStatus === "idle" && (
                    <span className="text-sm text-gray-400">Ready</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {canEdit && (
            <button
              onClick={() => {
                onClose();
                onEditSceneInfo();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-500/20 text-purple-200 border border-purple-500/30 rounded-xl hover:bg-purple-500/30 transition-all font-semibold"
            >
              <Edit className="w-5 h-5" />
              <span>Edit Scene Info</span>
            </button>
          )}

          <button
            onClick={() => {
              onOpenSprint();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold shadow-lg shadow-orange-500/20 transition-all"
          >
            <Flame className="w-5 h-5" />
            <span>Writing Sprint {isSprintActive ? `(${sprintTimeLeft})` : ""}</span>
          </button>

          <button
            onClick={() => {
              onOpenFocus();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
          >
            <Maximize className="w-5 h-5" />
            <span>Focus Mode</span>
          </button>

          <button
            onClick={() => {
              onOpenAIPartner();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
          >
            <Wand2 className="w-5 h-5" />
            <span>AI Writing Partner</span>
          </button>

          <button
            onClick={() => {
              onToggleWiki();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-xl hover:bg-amber-500/30 transition-all"
          >
            <BookMarked className="w-5 h-5" />
            <span>{showWiki ? "Hide" : "Show"} Story Wiki</span>
          </button>

          <button
            onClick={() => {
              onToggleComments();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-xl hover:bg-blue-500/30 transition-all"
          >
            <MessageSquare className="w-5 h-5" />
            <span>{showComments ? "Hide" : "Show"} Comments</span>
          </button>

          <button
            onClick={() => {
              window.open(`/dashboard/${projectId}/characters`, "_blank");
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-xl hover:bg-purple-500/30 transition-all"
          >
            <Users className="w-5 h-5" />
            <span>Character Profiles</span>
          </button>

          <button
            onClick={() => {
              onMemorySync();
              onClose();
            }}
            disabled={isSyncingMemory}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-xl hover:bg-indigo-500/30 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${isSyncingMemory ? "animate-spin" : ""}`} />
            <span>Sync AI Memory</span>
          </button>

          <button
            onClick={() => {
              onOpenVersionHistory();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/30 transition-all"
          >
            <History className="w-5 h-5" />
            <span>Version History</span>
          </button>

          <button
            onClick={() => {
              onManualSave();
              onClose();
            }}
            disabled={saveStatus === "saving" || !hasUnsavedChanges}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/30 transition-all disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            <span>Save Now</span>
          </button>
        </div>
      </div>
    </>
  );
}

