"use client";

import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  BookOpen,
  Users,
  PlusCircle,
  FolderOpen,
  ArrowLeft,
  Share2,
  Loader2,
  ChevronRight,
  Settings,
  Calendar,
  Edit,
  Trash2,
  Shield,
  Network,
} from "lucide-react";
import ExportModal from "./module/[moduleId]/phase/[phaseId]/components/ExportModal";
import ShareSettingsModal from "../components/ShareSettingsModal";
import { useProjectDetail } from "@/features/projects/hooks/useProjectDetail";
import {
  EditProjectModal,
  EditModuleModal,
  CreateModuleModal,
} from "@/features/projects/components/ProjectModals";

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.projectId as string;

  const {
    project,
    members,
    modules,
    loading,
    isOwner,
    showCreateModule,
    setShowCreateModule,
    showExportModal,
    setShowExportModal,
    showShareSettings,
    setShowShareSettings,
    showEditProjectModal,
    setShowEditProjectModal,
    editTitle,
    setEditTitle,
    editDescription,
    setEditDescription,
    savingProject,
    showEditModuleModal,
    setShowEditModuleModal,
    editingModule,
    editModuleTitle,
    setEditModuleTitle,
    editModuleDescription,
    setEditModuleDescription,
    savingModule,
    loadProjectData,
    handleSaveProjectInfo,
    openEditProjectModal,
    openEditModuleModal,
    handleSaveModuleInfo,
    handleDeleteModule,
  } = useProjectDetail(projectId);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Loader2 className="w-10 h-10 text-purple-500 animate-spin mb-4" />
        <div className="text-gray-400 font-medium">Loading project details...</div>
      </div>
    );
  }

  if (!project) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-12">
      <EditProjectModal
        isOpen={showEditProjectModal}
        title={editTitle}
        description={editDescription}
        saving={savingProject}
        onTitleChange={setEditTitle}
        onDescriptionChange={setEditDescription}
        onClose={() => setShowEditProjectModal(false)}
        onSubmit={handleSaveProjectInfo}
      />

      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <button
          onClick={() => router.push("/dashboard")}
          className="group flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="flex-1">
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center border border-purple-200 dark:border-white/10">
                <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="inline-flex px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-gray-300">
                {project.is_team ? "Team Project" : "Solo Project"}
              </div>
              {project.is_public && (
                <div className="inline-flex px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Public
                </div>
              )}
            </motion.div>

            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
                {project.title}
              </h1>
              {isOwner && (
                <button
                  onClick={openEditProjectModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/20 hover:bg-purple-100 dark:hover:bg-purple-500/20 transition-all text-xs font-bold outfit cursor-pointer shrink-0 mt-1 shadow-sm"
                  title="Edit Story Title & Synopsis"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Story Info</span>
                </button>
              )}
            </motion.div>

            {project.description ? (
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-slate-600 dark:text-gray-400 text-base lg:text-lg max-w-3xl leading-relaxed">
                {project.description}
              </motion.p>
            ) : isOwner ? (
              <button
                onClick={openEditProjectModal}
                className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center gap-1.5 pt-1"
              >
                + Add story premise & synopsis
              </button>
            ) : null}
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-wrap items-center gap-3 shrink-0">
            {isOwner && (
              <button
                onClick={() => router.push(`/dashboard/${projectId}/team`)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-sm font-semibold text-slate-800 dark:text-white shadow-sm transition-all group"
                title="Manage story collaborators and roles"
              >
                <Users className="w-4 h-4 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
                <span>Team & Collaborators</span>
              </button>
            )}

            {isOwner && (
              <button
                onClick={() => setShowShareSettings(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold text-white shadow-md shadow-emerald-500/25 transition-all group outfit"
              >
                <Share2 className="w-4 h-4 text-emerald-200 group-hover:scale-110 transition-transform" />
                {project.is_public ? "Manage Community Link 🌐" : "Publish to Community 🌐"}
              </button>
            )}

            <button
              onClick={() => setShowExportModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-sm font-semibold text-slate-800 dark:text-white shadow-sm transition-all group"
            >
              <Download className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
              Export
            </button>

            <button
              onClick={() => router.push(`/dashboard/${projectId}/settings`)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 shadow-sm transition-all"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Team Members Section */}
        {project.is_team && members.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-black/20 shadow-md dark:shadow-none"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Collaborators</h2>
                <span className="px-2 py-0.5 rounded-full bg-purple-100 dark:bg-white/10 text-xs font-semibold text-purple-700 dark:text-gray-300">
                  {members.length}
                </span>
              </div>
              {isOwner && (
                <button
                  onClick={() => router.push(`/dashboard/${projectId}/team`)}
                  className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold"
                >
                  Manage
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {members.map((member) => {
                if (!member.profiles) return null;
                return (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-default group"
                  >
                    {member.profiles.avatar_url ? (
                      <img
                        src={member.profiles.avatar_url}
                        className="w-8 h-8 rounded-full border border-slate-200 dark:border-white/20"
                        alt={member.profiles.username}
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-inner">
                        <span className="text-white text-xs font-bold">
                          {member.profiles.username[0].toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                        {member.profiles.username}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-gray-400 capitalize">
                        {member.role}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Quick Access Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          onClick={() => router.push(`/dashboard/${projectId}/characters`)}
          className="group cursor-pointer p-5 rounded-2xl border border-purple-200 dark:border-purple-500/20 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-500/[0.06] dark:to-indigo-500/[0.04] hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-500/40 transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center border border-purple-200 dark:border-purple-500/30 group-hover:scale-110 transition-transform">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">Character Profiles</h2>
                <p className="text-sm text-slate-500 dark:text-gray-400">View and manage your story&apos;s cast of characters</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 dark:text-gray-500 group-hover:text-purple-600 dark:group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38 }}
          onClick={() => router.push(`/dashboard/${projectId}/continuity`)}
          className="group cursor-pointer p-5 rounded-2xl border border-orange-200 dark:border-orange-500/20 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-500/[0.06] dark:to-red-500/[0.04] hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-500/40 transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center border border-orange-200 dark:border-orange-500/30 group-hover:scale-110 transition-transform">
                <Shield className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-300 transition-colors">Continuity Checker</h2>
                <p className="text-sm text-slate-500 dark:text-gray-400">AI-powered plot hole detection across all chapters</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 dark:text-gray-500 group-hover:text-orange-600 dark:group-hover:text-orange-400 group-hover:translate-x-1 transition-all" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.39 }}
          onClick={() => router.push(`/dashboard/${projectId}/relationship-map`)}
          className="group cursor-pointer p-5 rounded-2xl border border-teal-200 dark:border-teal-500/20 bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-500/[0.06] dark:to-emerald-500/[0.04] hover:shadow-lg hover:border-teal-300 dark:hover:border-teal-500/40 transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-500/20 flex items-center justify-center border border-teal-200 dark:border-teal-500/30 group-hover:scale-110 transition-transform">
                <Network className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">Relationship Map</h2>
                <p className="text-sm text-slate-500 dark:text-gray-400">Interactive node graph of character connections</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 dark:text-gray-500 group-hover:text-teal-600 dark:group-hover:text-teal-400 group-hover:translate-x-1 transition-all" />
          </div>
        </motion.div>

        {/* Story Modules Section */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center border border-blue-200 dark:border-blue-500/20">
                <FolderOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Story Modules</h2>
                <p className="text-sm text-slate-600 dark:text-gray-400">Organize your story into acts, chapters, or scenes.</p>
              </div>
            </div>

            {isOwner && (
              <button
                onClick={() => setShowCreateModule(true)}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-purple-500 hover:bg-purple-400 text-white rounded-xl font-medium shadow-lg shadow-purple-500/25 transition-all group"
              >
                <PlusCircle className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                <span>New Module</span>
              </button>
            )}
          </div>

          {modules.length === 0 ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-20 rounded-3xl border border-dashed border-slate-300 dark:border-white/20 bg-slate-50/50 dark:bg-white/[0.01]"
            >
              <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 transform rotate-3 border border-slate-200 dark:border-transparent">
                <FolderOpen className="w-10 h-10 text-slate-400 dark:text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                No modules created yet
              </h3>
              <p className="text-slate-600 dark:text-gray-400 mb-8 max-w-sm mx-auto">
                Break your story down into manageable chunks. Start by creating your first module.
              </p>
              {isOwner && (
                <button
                  onClick={() => setShowCreateModule(true)}
                  className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-500 dark:to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-purple-500/25 transition-all hover:scale-105"
                >
                  Create First Module
                </button>
              )}
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence>
                {modules.map((module, index) => (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ y: -4 }}
                    key={module.id}
                    onClick={() => router.push(`/dashboard/${projectId}/module/${module.id}`)}
                    className="group cursor-pointer flex flex-col h-48 p-6 rounded-3xl bg-white dark:bg-white/[0.03] hover:bg-slate-50/80 dark:hover:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.08] hover:border-purple-400 dark:hover:border-purple-500/40 shadow-md hover:shadow-xl dark:shadow-none transition-all overflow-hidden relative"
                  >
                    <div className="flex items-start justify-between mb-3 z-10">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-white/5 flex items-center justify-center border border-purple-200 dark:border-white/10 group-hover:bg-purple-100 dark:group-hover:bg-purple-500/20 group-hover:border-purple-300 dark:group-hover:border-purple-500/30 transition-colors">
                        <FolderOpen className="w-5 h-5 text-purple-600 dark:text-gray-400 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        {isOwner && (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openEditModuleModal(module);
                              }}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-300 hover:bg-purple-50 dark:hover:bg-white/10 transition-all"
                              title="Edit Module Title & Description"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteModule(module.id);
                              }}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                              title="Delete Module"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                          <ChevronRight className="w-4 h-4 text-slate-600 dark:text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 z-10">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors line-clamp-1">
                        {module.title}
                      </h3>
                      {module.description ? (
                        <p className="text-sm text-slate-600 dark:text-gray-400 line-clamp-2">
                          {module.description}
                        </p>
                      ) : (
                        <p className="text-sm text-slate-400 dark:text-gray-500 italic">
                          No description
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-gray-500 font-medium z-10">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-gray-500" />
                      {new Date(module.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {showCreateModule && (
          <CreateModuleModal
            projectId={projectId}
            onClose={() => setShowCreateModule(false)}
            onSuccess={() => {
              setShowCreateModule(false);
              loadProjectData();
            }}
          />
        )}
      </AnimatePresence>

      <EditModuleModal
        isOpen={showEditModuleModal && !!editingModule}
        title={editModuleTitle}
        description={editModuleDescription}
        saving={savingModule}
        onTitleChange={setEditModuleTitle}
        onDescriptionChange={setEditModuleDescription}
        onClose={() => setShowEditModuleModal(false)}
        onSubmit={handleSaveModuleInfo}
      />

      {showExportModal && project && (
        <ExportModal
          projectId={projectId}
          projectTitle={project.title}
          onClose={() => setShowExportModal(false)}
        />
      )}

      {showShareSettings && project && (
        <ShareSettingsModal
          projectId={projectId}
          project={project}
          onClose={() => setShowShareSettings(false)}
          onUpdate={() => loadProjectData()}
        />
      )}
    </motion.div>
  );
}
