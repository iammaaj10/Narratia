"use client";

import {
  Archive,
  ArchiveRestore,
  Clock,
  Globe,
  MoreVertical,
  Trash2,
  User,
  Users,
} from "lucide-react";
import type { DashboardProject } from "../hooks/useDashboardProjects";

interface ProjectCardProps {
  project: DashboardProject;
  isOwner: boolean;
  onOpen: () => void;
  onTogglePublish: (e: React.MouseEvent) => void;
  onToggleArchive: (e: React.MouseEvent) => void;
  onDelete: (e: React.MouseEvent) => void;
}

export default function ProjectCard({
  project,
  isOwner,
  onOpen,
  onTogglePublish,
  onToggleArchive,
  onDelete,
}: ProjectCardProps) {
  return (
    <div
      onClick={onOpen}
      className={`group relative cursor-pointer flex flex-col h-[280px] p-6 sm:p-7 rounded-3xl border transition-all duration-300 overflow-hidden hover:-translate-y-1 ${
        project.archived
          ? "bg-slate-50 dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.05] opacity-60"
          : "bg-white dark:bg-white/[0.03] hover:bg-slate-50/80 dark:hover:bg-white/[0.06] border-slate-200/80 dark:border-white/[0.08] hover:border-purple-500/50 dark:hover:border-purple-500/40 shadow-sm hover:shadow-xl dark:shadow-none"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative z-10 flex items-start justify-between mb-4">
        <div className="flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-bold uppercase tracking-wider ${
              project.is_team
                ? "bg-blue-500/10 text-blue-600 dark:text-blue-300 border border-blue-500/20"
                : "bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20"
            }`}
          >
            {project.is_team ? <Users className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
            {project.is_team ? "Team" : "Solo"}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold uppercase tracking-wider ${
              project.is_public
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20"
                : "bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            {project.is_public ? "Public" : "Private"}
          </span>
          {isOwner && project.is_team && (
            <span className="inline-flex items-center px-3 py-1 rounded-xl text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20">
              Owner
            </span>
          )}
        </div>

        {isOwner && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 dark:bg-black/60 backdrop-blur-md rounded-xl p-1 border border-slate-200 dark:border-white/10 shadow-md">
            <button
              onClick={onTogglePublish}
              className={`p-1.5 rounded-lg transition-all ${
                project.is_public
                  ? "text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/10"
                  : "text-slate-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-300 hover:bg-emerald-500/10"
              }`}
              title={project.is_public ? "Unpublish from Community" : "🚀 Publish to Community"}
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              onClick={onToggleArchive}
              className="p-1.5 rounded-lg text-slate-500 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-300 hover:bg-orange-500/10 transition-all"
              title={project.archived ? "Unarchive" : "Archive"}
            >
              {project.archived ? <ArchiveRestore className="w-4 h-4" /> : <Archive className="w-4 h-4" />}
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 rounded-lg text-slate-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/10 transition-all"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="relative z-10 flex-1 flex flex-col pt-1">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
          {project.description || "No synopsis provided. Click to start writing."}
        </p>
      </div>

      <div className="relative z-10 mt-4 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-xs font-medium text-slate-500 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-gray-500" />
          Updated {new Date(project.updated_at || project.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
        </div>
        <div className="w-7 h-7 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
          <MoreVertical className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

