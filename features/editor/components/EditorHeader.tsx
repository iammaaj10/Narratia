"use client";

import CollaboratorAvatars from "@/app/(protected)/dashboard/[projectId]/module/[moduleId]/phase/[phaseId]/components/CollaboratorAvatars";
import type { CollaboratorPresence } from "@/app/(protected)/dashboard/[projectId]/module/[moduleId]/phase/[phaseId]/components/useRealtimeCollab";
import {
  ArrowLeft,
  Save,
  Clock,
  Check,
  AlertCircle,
  MessageSquare,
  History,
  Menu,
  Wand2,
  Maximize,
  BookMarked,
  RefreshCw,
  Users,
  Flame,
  Edit,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Shield,
} from "lucide-react";
import type { Module, Phase, PhaseSummary, SaveStatus } from "../types";

interface EditorHeaderProps {
  projectId: string;
  phaseId: string;
  phase: Phase;
  module: Module | null;
  isTeam: boolean;
  modulePhases: PhaseSummary[];
  canEdit: boolean;
  collaborators: CollaboratorPresence[];
  wordCount: number;
  charCount: number;
  saveStatus: SaveStatus;
  isSprintActive: boolean;
  sprintTimeLeft: string;
  sprintWordsWritten: number;
  isSyncingMemory: boolean;
  showWiki: boolean;
  hasUnsavedChanges: boolean;
  onBack: () => void;
  onSwitchPhase: (targetPhaseId: string) => void;
  onOpenEditPhaseModal: () => void;
  onOpenSprintModal: () => void;
  onOpenFocusMode: () => void;
  onOpenAIPartner: () => void;
  onMemorySync: () => void;
  onToggleWiki: () => void;
  onToggleComments: () => void;
  onOpenVersionHistory: () => void;
  onManualSave: () => void;
  onOpenMobileMenu: () => void;
}

export default function EditorHeader({
  projectId,
  phaseId,
  phase,
  module,
  isTeam,
  modulePhases,
  canEdit,
  collaborators,
  wordCount,
  charCount,
  saveStatus,
  isSprintActive,
  sprintTimeLeft,
  sprintWordsWritten,
  isSyncingMemory,
  showWiki,
  hasUnsavedChanges,
  onBack,
  onSwitchPhase,
  onOpenEditPhaseModal,
  onOpenSprintModal,
  onOpenFocusMode,
  onOpenAIPartner,
  onMemorySync,
  onToggleWiki,
  onToggleComments,
  onOpenVersionHistory,
  onManualSave,
  onOpenMobileMenu,
}: EditorHeaderProps) {
  return (
    <div className="sticky top-14 border-b border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#181724] px-2 sm:px-4 md:px-6 py-1.5 sm:py-2.5 flex-shrink-0 z-30 transition-colors">
      <div className="w-full flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Back button and title */}
        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors flex-shrink-0 p-1 sm:p-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm hidden sm:inline font-medium">Back</span>
          </button>

          <div className="border-l border-slate-200 dark:border-white/10 pl-1.5 sm:pl-3 min-w-0 flex-1 flex items-center gap-1 sm:gap-2">
            {!isTeam && modulePhases.length > 1 ? (
              <div className="flex items-center gap-1 sm:gap-1.5 min-w-0 max-sm:flex-1">
                {(() => {
                  const idx = modulePhases.findIndex((p) => p.id === phaseId);
                  const prevPhase = idx > 0 ? modulePhases[idx - 1] : null;
                  const nextPhase = idx < modulePhases.length - 1 ? modulePhases[idx + 1] : null;
                  return (
                    <>
                      <button
                        type="button"
                        onClick={() => prevPhase && onSwitchPhase(prevPhase.id)}
                        disabled={!prevPhase}
                        className="p-1 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0"
                        title={prevPhase ? `Previous Scene: ${prevPhase.title}` : "First Scene"}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <div className="relative min-w-[115px] sm:min-w-[160px] max-sm:flex-1 sm:w-auto sm:max-w-[230px]">
                        <select
                          value={phaseId}
                          onChange={(e) => onSwitchPhase(e.target.value)}
                          className="appearance-none bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-purple-900 dark:text-purple-200 font-bold text-xs sm:text-sm rounded-lg pl-2.5 pr-7 py-1.5 sm:py-1 focus:outline-none focus:ring-2 focus:ring-purple-500 truncate cursor-pointer w-full min-w-0"
                        >
                          {modulePhases.map((p, index) => (
                            <option key={p.id} value={p.id} className="bg-slate-900 text-white">
                              Scene {index + 1}: {p.title}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-purple-500 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
                      </div>

                      <button
                        type="button"
                        onClick={() => nextPhase && onSwitchPhase(nextPhase.id)}
                        disabled={!nextPhase}
                        className="p-1 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0"
                        title={nextPhase ? `Next Scene: ${nextPhase.title}` : "Last Scene"}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  );
                })()}
              </div>
            ) : (
              <h1 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white truncate">
                {phase.title}
              </h1>
            )}

            {canEdit && (
              <button
                onClick={onOpenEditPhaseModal}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/20 hover:bg-purple-100 dark:hover:bg-purple-500/20 transition-all text-xs font-semibold outfit cursor-pointer shrink-0 ml-1 shadow-sm"
                title="Edit Phase Title & Description"
              >
                <Edit className="w-3 h-3 text-purple-500" />
                <span className="hidden xl:inline">Edit Scene Info</span>
              </button>
            )}
            {module && (
              <p className="text-xs text-slate-500 dark:text-gray-400 truncate hidden 2xl:block max-w-[160px] ml-2 border-l border-slate-200 dark:border-white/10 pl-2">
                {module.title}
              </p>
            )}
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="hidden lg:flex items-center gap-1.5 2xl:gap-2.5 shrink-0">
          <CollaboratorAvatars collaborators={collaborators} />

          <div className="flex items-center gap-2 text-xs 2xl:text-sm text-slate-600 dark:text-gray-400 px-2.5 2xl:px-3 py-1.5 2xl:py-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-transparent rounded-lg font-medium whitespace-nowrap">
            <span>{wordCount.toLocaleString()}w</span>
            <span className="text-slate-300 dark:text-gray-600">•</span>
            <span>{charCount.toLocaleString()}c</span>
          </div>

          <div className="flex items-center gap-1.5 min-w-[78px] 2xl:min-w-[90px] px-2.5 2xl:px-3 py-1.5 2xl:py-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-transparent rounded-lg whitespace-nowrap">
            {saveStatus === "saving" && (
              <>
                <Clock className="w-4 h-4 text-amber-600 dark:text-yellow-400 animate-spin" />
                <span className="text-xs 2xl:text-sm font-semibold text-amber-600 dark:text-yellow-400">Saving</span>
              </>
            )}
            {saveStatus === "saved" && (
              <>
                <Check className="w-4 h-4 text-emerald-600 dark:text-green-400" />
                <span className="text-xs 2xl:text-sm font-semibold text-emerald-600 dark:text-green-400">Saved</span>
              </>
            )}
            {saveStatus === "error" && (
              <>
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                <span className="text-xs 2xl:text-sm font-semibold text-red-600 dark:text-red-400">Error</span>
              </>
            )}
            {saveStatus === "idle" && (
              <span className="text-xs 2xl:text-sm font-medium text-slate-500 dark:text-gray-400">Ready</span>
            )}
          </div>

          <button
            onClick={onOpenSprintModal}
            title="Writing Sprint & Pomodoro Timer"
            className={`flex items-center gap-1.5 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 rounded-lg font-medium text-xs 2xl:text-sm transition-all shadow-sm whitespace-nowrap ${
              isSprintActive
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white animate-pulse shadow-orange-500/20"
                : "bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-500/30 hover:bg-amber-500/20"
            }`}
          >
            <Flame className={`w-4 h-4 ${isSprintActive ? "text-white" : "text-amber-500"}`} />
            <span>
              {isSprintActive
                ? `${sprintTimeLeft} (+${sprintWordsWritten}w)`
                : "Sprint"}
            </span>
          </button>

          <button
            onClick={onOpenFocusMode}
            className="flex items-center gap-1.5 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm hover:shadow-md transition-all font-medium text-xs 2xl:text-sm whitespace-nowrap"
          >
            <Maximize className="w-4 h-4" />
            <span>Focus</span>
          </button>

          <button
            onClick={onOpenAIPartner}
            className="flex items-center gap-1.5 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-sm hover:shadow-md transition-all font-medium text-xs 2xl:text-sm whitespace-nowrap"
          >
            <Wand2 className="w-4 h-4" />
            <span>AI</span>
          </button>

          <button
            onClick={onMemorySync}
            disabled={isSyncingMemory}
            title="Sync AI Memory — extracts characters, locations, and embeds text for smarter AI suggestions"
            className="flex items-center gap-1.5 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-transparent rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium text-xs 2xl:text-sm whitespace-nowrap"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncingMemory ? "animate-spin" : ""}`} />
            <span className="hidden xl:inline">Memory</span>
          </button>

          <button
            onClick={() => window.open(`/dashboard/${projectId}/continuity`, "_blank")}
            title="Run Continuity Check — opens in a new tab"
            className="flex items-center gap-2 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 bg-orange-50 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-transparent rounded-lg hover:bg-orange-100 dark:hover:bg-orange-500/30 transition-all font-medium text-sm"
          >
            <Shield className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleWiki}
            title="Story Wiki — view auto-extracted characters, locations, and items"
            className={`flex items-center gap-2 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 rounded-lg transition-all border ${
              showWiki
                ? "bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/50"
                : "bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-white/10 border-slate-200 dark:border-transparent"
            }`}
          >
            <BookMarked className="w-4 h-4" />
          </button>

          <button
            onClick={() => window.open(`/dashboard/${projectId}/characters`, "_blank")}
            title="Character Profiles — open full character bible in new tab"
            className="flex items-center gap-2 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-transparent rounded-lg hover:bg-purple-100 dark:hover:bg-purple-500/30 transition-all"
          >
            <Users className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleComments}
            className="flex items-center gap-2 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 bg-blue-50 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-transparent rounded-lg hover:bg-blue-100 dark:hover:bg-blue-500/30 transition-all"
          >
            <MessageSquare className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenVersionHistory}
            className="flex items-center gap-2 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 bg-cyan-50 dark:bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-transparent rounded-lg hover:bg-cyan-100 dark:hover:bg-cyan-500/30 transition-all"
          >
            <History className="w-4 h-4" />
          </button>

          <button
            onClick={onManualSave}
            disabled={saveStatus === "saving" || !hasUnsavedChanges}
            className="flex items-center gap-2 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-transparent rounded-lg hover:bg-purple-100 dark:hover:bg-purple-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile & Tablet Header Quick Tools */}
        <div className="lg:hidden flex items-center gap-1 sm:gap-1.5 shrink-0">
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-600 dark:text-gray-400 px-2.5 py-1.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg font-medium mr-1">
            <span>{wordCount.toLocaleString()}w</span>
          </div>

          <button
            onClick={onOpenSprintModal}
            title="Writing Sprint"
            className={`p-1.5 sm:p-2 rounded-lg font-medium text-xs transition-all ${
              isSprintActive
                ? "bg-amber-500 text-white animate-pulse"
                : "bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/30"
            }`}
          >
            <Flame className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenFocusMode}
            title="Focus Mode"
            className="hidden sm:flex items-center justify-center p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-all"
          >
            <Maximize className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenAIPartner}
            title="AI Writing Partner"
            className="p-1.5 sm:p-2 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30"
          >
            <Wand2 className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleComments}
            title="Comments"
            className="p-1.5 sm:p-2 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30"
          >
            <MessageSquare className="w-4 h-4" />
          </button>

          <button
            onClick={onManualSave}
            disabled={saveStatus === "saving" || !hasUnsavedChanges}
            title="Save Now"
            className="hidden sm:flex items-center justify-center p-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 disabled:opacity-40"
          >
            <Save className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenMobileMenu}
            className="p-1.5 sm:p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 ml-0.5 sm:ml-1"
            title="All Tools"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

