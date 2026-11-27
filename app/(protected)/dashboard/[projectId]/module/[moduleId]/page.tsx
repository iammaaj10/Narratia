"use client";

import { useRouter, useParams } from "next/navigation";
import {
  ArrowLeft,
  PlusCircle,
  FileText,
  User,
  Edit,
  Trash2,
  Film,
  Heart,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useModuleDetail } from "@/features/projects/hooks/useModuleDetail";
import { EditModuleModal } from "@/features/projects/components/ProjectModals";
import { EditPhaseInfoModal, CreatePhaseModal } from "@/features/projects/components/ModuleModals";

export default function ModuleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.projectId as string;
  const moduleId = params.moduleId as string;

  const {
    module,
    phases,
    teamMembers,
    loading,
    isOwner,
    showCreatePhase,
    setShowCreatePhase,
    showEditModuleModal,
    setShowEditModuleModal,
    editModuleTitle,
    setEditModuleTitle,
    editModuleDescription,
    setEditModuleDescription,
    savingModule,
    showEditPhaseModal,
    setShowEditPhaseModal,
    editingPhase,
    editPhaseTitle,
    setEditPhaseTitle,
    editPhaseDescription,
    setEditPhaseDescription,
    editPhaseAssignedTo,
    setEditPhaseAssignedTo,
    savingPhase,
    loadModuleData,
    openEditModuleModal,
    handleSaveModuleInfo,
    openEditPhaseModal,
    handleSavePhaseInfo,
    deletePhase,
  } = useModuleDetail(projectId, moduleId);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-slate-500 dark:text-gray-400 font-medium">Loading module...</div>
      </div>
    );
  }

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-slate-500 dark:text-gray-400 font-medium">Module not found</div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <button
          onClick={() => router.push(`/dashboard/${projectId}`)}
          className="group flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors self-start"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Project
        </button>

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-4">
          <div className="flex-1">
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center border border-purple-200 dark:border-white/10 shadow-sm dark:shadow-none">
                <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="inline-flex px-3 py-1 rounded-full bg-purple-50 dark:bg-white/5 border border-purple-200 dark:border-white/10 text-xs font-semibold text-purple-700 dark:text-gray-300">
                Story Module
              </div>
            </motion.div>

            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
                {module.title}
              </h1>
              {isOwner && (
                <button
                  onClick={openEditModuleModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/20 hover:bg-purple-100 dark:hover:bg-purple-500/20 transition-all text-xs font-bold outfit cursor-pointer shrink-0 mt-1 shadow-sm"
                  title="Edit Module Title & Description"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Module Info</span>
                </button>
              )}
            </motion.div>

            {module.description ? (
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-slate-600 dark:text-gray-400 text-base lg:text-lg max-w-3xl leading-relaxed">
                {module.description}
              </motion.p>
            ) : isOwner ? (
              <button
                onClick={openEditModuleModal}
                className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center gap-1.5 pt-1"
              >
                + Add module description
              </button>
            ) : null}
          </div>
        </div>

        {/* Phases Section */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center border border-purple-200 dark:border-purple-500/20">
                <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Phases / Episodes</h2>
                <p className="text-sm text-slate-600 dark:text-gray-400">Manage the individual scenes of this module.</p>
              </div>
            </div>

            {isOwner && (
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {phases.length > 0 && (
                  <button
                    onClick={() => router.push(`/dashboard/${projectId}/module/${moduleId}/emotions`)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-400 hover:bg-pink-100 dark:hover:bg-pink-500/20 rounded-xl font-medium border border-pink-200 dark:border-pink-500/20 transition-all group shadow-sm dark:shadow-none"
                  >
                    <Heart className="w-4 h-4 group-hover:scale-110 transition-transform text-pink-600 dark:text-pink-400" />
                    <span className="hidden sm:inline">Heatmap</span>
                  </button>
                )}

                {phases.length > 0 && (
                  <button
                    onClick={() => router.push(`/dashboard/${projectId}/module/${moduleId}/screenplay`)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 rounded-xl font-medium border border-cyan-200 dark:border-cyan-500/20 transition-all group shadow-sm dark:shadow-none"
                  >
                    <Film className="w-4 h-4 group-hover:scale-110 transition-transform text-cyan-600 dark:text-cyan-400" />
                    <span className="hidden sm:inline">Screenplay</span>
                  </button>
                )}

                <button
                  onClick={() => setShowCreatePhase(true)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-500 dark:bg-purple-500 dark:hover:bg-purple-400 text-white rounded-xl font-medium shadow-lg shadow-purple-500/20 transition-all group"
                >
                  <PlusCircle className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                  <span>New Phase</span>
                </button>
              </div>
            )}
          </div>

          {phases.length === 0 ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-20 rounded-3xl border border-dashed border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]"
            >
              <div className="w-20 h-20 bg-slate-200 dark:bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 transform rotate-3 border border-slate-300 dark:border-transparent">
                <FileText className="w-10 h-10 text-slate-400 dark:text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                No phases created yet
              </h3>
              <p className="text-slate-600 dark:text-gray-400 mb-8 max-w-sm mx-auto">
                Break your story down into manageable scenes or chapters.
              </p>
              {isOwner && (
                <button
                  onClick={() => setShowCreatePhase(true)}
                  className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-semibold shadow-lg shadow-purple-500/25 transition-all hover:scale-105"
                >
                  Create First Phase
                </button>
              )}
            </motion.div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {phases.map((phase, index) => (
                  <motion.div
                    key={phase.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: 0.05 * index }}
                    onClick={() => router.push(`/dashboard/${projectId}/module/${moduleId}/phase/${phase.id}`)}
                    className="group cursor-pointer relative p-5 sm:p-6 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] hover:bg-slate-50/80 dark:hover:bg-white/[0.06] hover:border-purple-400 dark:hover:border-purple-500/40 shadow-sm hover:shadow-xl dark:shadow-none transition-all overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-[40px] pointer-events-none group-hover:bg-purple-500/10 transition-colors rounded-full" />

                    <div className="relative z-10 flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-gray-400 group-hover:bg-purple-100 dark:group-hover:bg-purple-500/20 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                          {index + 1}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                          {phase.title}
                        </h3>
                      </div>

                      {phase.description && (
                        <p className="text-sm text-slate-600 dark:text-gray-400 truncate pl-11 mb-3">
                          {phase.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-4 pl-11">
                        {phase.profiles && (
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-gray-400 bg-slate-100 dark:bg-black/20 border border-slate-200 dark:border-transparent px-2 py-1 rounded-md">
                            <User className="w-3.5 h-3.5" />
                            <span className="truncate">{phase.profiles.username}</span>
                          </div>
                        )}

                        <div className="text-xs font-medium text-slate-600 dark:text-gray-400 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-transparent px-2 py-1 rounded-md">
                          {phase.content
                            ? `${phase.content.split(" ").filter((w) => w.length > 0).length} words`
                            : "No content yet"}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-2 self-end sm:self-auto bg-slate-100/90 dark:bg-black/50 backdrop-blur-md rounded-xl p-1 border border-slate-200 dark:border-white/10 shadow-sm">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditPhaseModal(phase);
                        }}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-500/20 transition-all cursor-pointer"
                        title="Edit Phase Title & Details"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit Details</span>
                      </button>

                      {isOwner && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deletePhase(phase.id);
                          }}
                          className="p-2 rounded-lg text-slate-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/20 transition-all"
                          title="Delete Phase"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>

      {showCreatePhase && (
        <CreatePhaseModal
          moduleId={moduleId}
          projectId={projectId}
          teamMembers={teamMembers}
          onClose={() => setShowCreatePhase(false)}
          onSuccess={() => {
            setShowCreatePhase(false);
            loadModuleData();
          }}
        />
      )}

      <EditModuleModal
        isOpen={showEditModuleModal}
        title={editModuleTitle}
        description={editModuleDescription}
        saving={savingModule}
        onTitleChange={setEditModuleTitle}
        onDescriptionChange={setEditModuleDescription}
        onClose={() => setShowEditModuleModal(false)}
        onSubmit={handleSaveModuleInfo}
      />

      <EditPhaseInfoModal
        isOpen={showEditPhaseModal && !!editingPhase}
        title={editPhaseTitle}
        description={editPhaseDescription}
        assignedTo={editPhaseAssignedTo}
        teamMembers={teamMembers}
        saving={savingPhase}
        onTitleChange={setEditPhaseTitle}
        onDescriptionChange={setEditPhaseDescription}
        onAssignedToChange={setEditPhaseAssignedTo}
        onClose={() => setShowEditPhaseModal(false)}
        onSubmit={handleSavePhaseInfo}
      />
    </motion.div>
  );
}
