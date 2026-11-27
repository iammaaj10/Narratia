"use client";

import { useRouter, useParams } from "next/navigation";
import dynamic from "next/dynamic";
import CommentsPanel from "./components/CommentsPanel";
import RichTextEditor from "./components/RichTextEditor";
import { usePhaseEditor } from "@/features/editor/hooks/usePhaseEditor";
import EditorHeader from "@/features/editor/components/EditorHeader";
import MobileToolsDrawer from "@/features/editor/components/MobileToolsDrawer";
import EditPhaseModal from "@/features/editor/components/EditPhaseModal";
import {
  AlertCircle,
  FileText,
  MessageSquare,
  X,
  BookMarked,
} from "lucide-react";

const VersionHistory = dynamic(() => import("./components/VersionHistory"), { ssr: false });
const AIWritingPartner = dynamic(() => import("./components/AIWritingPartner"), { ssr: false });
const FocusModeEditor = dynamic(() => import("./components/FocusModeEditor"), { ssr: false });
const StoryWiki = dynamic(() => import("./components/StoryWiki"), { ssr: false });
const WritingSprintModal = dynamic(() => import("./components/WritingSprintModal"), { ssr: false });

export default function WritingEditorPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.projectId as string;
  const moduleId = params.moduleId as string;
  const phaseId = params.phaseId as string;

  const {
    phase,
    module,
    content,
    loading,
    saveStatus,
    canEdit,
    wordCount,
    charCount,
    currentUserId,
    showComments,
    setShowComments,
    isOwner,
    showVersionHistory,
    setShowVersionHistory,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    showAIPartner,
    setShowAIPartner,
    fullStoryContext,
    showFocusMode,
    setShowFocusMode,
    showWiki,
    setShowWiki,
    showSprintModal,
    setShowSprintModal,
    isSprintActive,
    setIsSprintActive,
    sprintTimeLeft,
    setSprintTimeLeft,
    sprintWordsWritten,
    setSprintWordsWritten,
    isSyncingMemory,
    isTeam,
    modulePhases,
    collaborators,
    lastSavedContentRef,
    showEditPhaseModal,
    setShowEditPhaseModal,
    editPhaseTitle,
    setEditPhaseTitle,
    editPhaseDescription,
    setEditPhaseDescription,
    savingPhaseInfo,
    saveContent,
    handleContentChange,
    handleManualSave,
    handleRestoreVersion,
    handleMemorySync,
    handleOpenAIPartner,
    handleSwitchPhase,
    openEditPhaseModal,
    handleSavePhaseInfo,
  } = usePhaseEditor({ projectId, moduleId, phaseId });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 px-4">
        <div className="text-center">
          <FileText className="w-12 h-12 text-purple-400 animate-pulse mx-auto mb-4" />
          <div className="text-gray-400">Loading editor...</div>
        </div>
      </div>
    );
  }

  if (!phase || !canEdit) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 px-4">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Access Denied</h2>
          <p className="text-gray-400 mb-6">
            You don&apos;t have permission to edit this phase.
          </p>
          <button
            onClick={() => router.push(`/dashboard/${projectId}/module/${moduleId}`)}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all"
          >
            Go Back to Module
          </button>
        </div>
      </div>
    );
  }

  const hasUnsavedChanges = content !== lastSavedContentRef.current;

  return (
    <div id="phase-page-root" className="flex flex-col flex-1 h-full min-h-0 -m-5 sm:-m-6 bg-[#13121a]">
      <MobileToolsDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        wordCount={wordCount}
        charCount={charCount}
        saveStatus={saveStatus}
        canEdit={canEdit}
        isSprintActive={isSprintActive}
        sprintTimeLeft={sprintTimeLeft}
        showWiki={showWiki}
        showComments={showComments}
        isSyncingMemory={isSyncingMemory}
        hasUnsavedChanges={hasUnsavedChanges}
        projectId={projectId}
        onEditSceneInfo={openEditPhaseModal}
        onOpenSprint={() => setShowSprintModal(true)}
        onOpenFocus={() => setShowFocusMode(true)}
        onOpenAIPartner={handleOpenAIPartner}
        onToggleWiki={() => {
          setShowWiki(!showWiki);
          setShowComments(false);
        }}
        onToggleComments={() => {
          setShowComments(!showComments);
          setShowWiki(false);
        }}
        onMemorySync={handleMemorySync}
        onOpenVersionHistory={() => setShowVersionHistory(true)}
        onManualSave={handleManualSave}
      />

      <EditorHeader
        projectId={projectId}
        phaseId={phaseId}
        phase={phase}
        module={module}
        isTeam={isTeam}
        modulePhases={modulePhases}
        canEdit={canEdit}
        collaborators={collaborators}
        wordCount={wordCount}
        charCount={charCount}
        saveStatus={saveStatus}
        isSprintActive={isSprintActive}
        sprintTimeLeft={sprintTimeLeft}
        sprintWordsWritten={sprintWordsWritten}
        isSyncingMemory={isSyncingMemory}
        showWiki={showWiki}
        hasUnsavedChanges={hasUnsavedChanges}
        onBack={() => {
          if (hasUnsavedChanges) {
            saveContent();
          }
          router.push(`/dashboard/${projectId}/module/${moduleId}`);
        }}
        onSwitchPhase={handleSwitchPhase}
        onOpenEditPhaseModal={openEditPhaseModal}
        onOpenSprintModal={() => setShowSprintModal(true)}
        onOpenFocusMode={() => setShowFocusMode(true)}
        onOpenAIPartner={handleOpenAIPartner}
        onMemorySync={handleMemorySync}
        onToggleWiki={() => {
          setShowWiki(!showWiki);
          setShowComments(false);
        }}
        onToggleComments={() => {
          setShowComments(!showComments);
          setShowWiki(false);
        }}
        onOpenVersionHistory={() => setShowVersionHistory(true)}
        onManualSave={handleManualSave}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Phase Description */}
      {phase.description && (
        <div className="px-2 sm:px-4 md:px-6 py-1.5 sm:py-2 flex-shrink-0">
          <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20">
            <p className="text-xs sm:text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
              <strong className="font-semibold">Description:</strong>{" "}
              {phase.description}
            </p>
          </div>
        </div>
      )}

      {/* Main Editor & Side Panels Container */}
      <div className="flex-1 flex min-h-0 bg-white dark:bg-[#13121a]">
        <div className="flex-1 min-w-0 h-full">
          <RichTextEditor
            content={content}
            onChange={handleContentChange}
            placeholder="Start writing your story..."
          />
        </div>

        {/* Story Wiki Panel - Desktop */}
        {showWiki && !showComments && (
          <div className="hidden lg:block w-80 sticky top-[106px] h-[calc(100vh-106px)] border-l border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#16151f] overflow-y-auto p-4 flex-shrink-0 z-20">
            <StoryWiki projectId={projectId} onClose={() => setShowWiki(false)} />
          </div>
        )}

        {/* Comments Panel - Desktop */}
        {showComments && (
          <div className="hidden lg:block w-80 sticky top-[106px] h-[calc(100vh-106px)] border-l border-slate-200/80 dark:border-white/[0.08] bg-white dark:bg-[#16151f] overflow-y-auto flex-shrink-0 z-20">
            <CommentsPanel
              phaseId={phaseId}
              currentUserId={currentUserId}
              isOwner={isOwner}
              projectId={projectId}
              moduleId={moduleId}
              phaseTitle={phase?.title || ""}
              assignedTo={phase?.assigned_to || null}
              onClose={() => setShowComments(false)}
            />
          </div>
        )}
      </div>

      {/* Comments Panel - Mobile Overlay */}
      {showComments && (
        <div className="lg:hidden fixed inset-0 z-[100] bg-slate-950/95 dark:bg-[#0e0d14]/98 backdrop-blur-xl flex flex-col">
          <div className="sticky top-0 bg-slate-900 dark:bg-[#181724] border-b border-slate-700/80 dark:border-white/10 pt-14 pb-4 px-4 flex items-center justify-between z-10 shadow-lg">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-bold text-white">Comments & Feedback</h3>
            </div>
            <button
              onClick={() => setShowComments(false)}
              className="px-3.5 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 border border-purple-500/40 transition-all cursor-pointer flex items-center gap-1 text-xs font-semibold shadow-md"
              title="Close Comments"
            >
              <X className="w-5 h-5" />
              <span>Close</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <CommentsPanel
              phaseId={phaseId}
              currentUserId={currentUserId}
              isOwner={isOwner}
              projectId={projectId}
              moduleId={moduleId}
              phaseTitle={phase?.title || ""}
              assignedTo={phase?.assigned_to || null}
            />
          </div>
        </div>
      )}

      {/* Story Wiki Panel - Mobile Overlay */}
      {showWiki && (
        <div className="lg:hidden fixed inset-0 z-[100] bg-slate-950/95 dark:bg-[#0e0d14]/98 backdrop-blur-xl flex flex-col">
          <div className="sticky top-0 bg-slate-900 dark:bg-[#181724] border-b border-slate-700/80 dark:border-white/10 pt-14 pb-4 px-4 flex items-center justify-between z-10 shadow-lg">
            <div className="flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Story Wiki</h3>
            </div>
            <button
              onClick={() => setShowWiki(false)}
              className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 transition-all cursor-pointer flex items-center gap-1 text-xs font-semibold shadow-md"
              title="Close Story Wiki"
            >
              <X className="w-5 h-5" />
              <span>Close</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <StoryWiki projectId={projectId} />
          </div>
        </div>
      )}

      {showVersionHistory && (
        <VersionHistory
          phaseId={phaseId}
          currentUserId={currentUserId}
          isOwner={isOwner}
          onRestore={handleRestoreVersion}
          onClose={() => setShowVersionHistory(false)}
        />
      )}

      {showAIPartner && (
        <AIWritingPartner
          phaseId={phaseId}
          phaseTitle={phase?.title || ""}
          currentContent={content}
          fullStoryContext={fullStoryContext}
          onClose={() => setShowAIPartner(false)}
        />
      )}

      {showFocusMode && (
        <FocusModeEditor
          content={content}
          onChange={handleContentChange}
          onExit={() => setShowFocusMode(false)}
          wordCount={wordCount}
          charCount={charCount}
        />
      )}

      <WritingSprintModal
        isOpen={showSprintModal}
        onClose={() => setShowSprintModal(false)}
        currentWordCount={wordCount}
        onSprintStateChange={(active, timeLeft, wordsAdded) => {
          setIsSprintActive(active);
          setSprintTimeLeft(timeLeft);
          setSprintWordsWritten(wordsAdded);
        }}
      />

      <EditPhaseModal
        isOpen={showEditPhaseModal}
        title={editPhaseTitle}
        description={editPhaseDescription}
        saving={savingPhaseInfo}
        onTitleChange={setEditPhaseTitle}
        onDescriptionChange={setEditPhaseDescription}
        onClose={() => setShowEditPhaseModal(false)}
        onSubmit={handleSavePhaseInfo}
      />
    </div>
  );
}
