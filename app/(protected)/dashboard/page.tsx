"use client";

import { useRouter } from "next/navigation";
import {
  Wand2,
  Loader2,
  PlusCircle,
  Search,
  Filter,
  Archive,
  ArchiveRestore,
  SortAsc,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  useDashboardProjects,
  type FilterOption,
  type SortOption,
} from "@/features/projects/hooks/useDashboardProjects";
import DashboardEmptyState from "@/features/projects/components/DashboardEmptyState";
import ProjectCard from "@/features/projects/components/ProjectCard";

export default function DashboardPage() {
  const router = useRouter();
  const {
    projects,
    filteredProjects,
    loading,
    currentUserId,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    filterBy,
    setFilterBy,
    showArchived,
    setShowArchived,
    toggleArchive,
    deleteProject,
    togglePublish,
  } = useDashboardProjects();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        <Loader2 className="w-10 h-10 text-purple-500 animate-spin mb-4" />
        <div className="text-gray-400 font-medium">Loading your stories...</div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <DashboardEmptyState
        onAIGenerator={() => router.push("/dashboard/outline-generator")}
        onCreateBlank={() => router.push("/dashboard/new-project")}
      />
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">Your Stories</h1>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-gray-400">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 font-medium">
              {filteredProjects.length} {filteredProjects.length === 1 ? "Story" : "Stories"}
            </span>
            {showArchived && (
              <span className="px-2.5 py-0.5 rounded-full bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-500/20 font-semibold">
                Viewing Archived
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => router.push("/dashboard/outline-generator")}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/20 rounded-xl font-semibold border border-blue-200 dark:border-blue-500/20 transition-all group"
          >
            <Wand2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">AI Outline</span>
            <span className="sm:hidden">AI</span>
          </button>

          <button
            onClick={() => router.push("/dashboard/new-project")}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-500 dark:bg-purple-500 dark:hover:bg-purple-400 text-white rounded-xl font-medium shadow-lg shadow-purple-500/20 transition-all group"
          >
            <PlusCircle className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            <span>New Story</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col lg:flex-row gap-3 p-2 rounded-2xl bg-slate-200/50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.07] backdrop-blur-md">
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-gray-400" />
          <input
            type="text"
            placeholder="Search your stories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.07] border border-slate-200/80 dark:border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/50 shadow-sm transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 custom-scrollbar">
          <div className="relative min-w-[130px]">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 dark:text-gray-400 pointer-events-none" />
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value as FilterOption)}
              className="w-full bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.07] border border-slate-200/80 dark:border-white/[0.08] rounded-xl pl-8 pr-8 py-2.5 text-xs font-semibold text-slate-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/40 appearance-none cursor-pointer shadow-sm transition-all"
            >
              <option value="all" className="dark:bg-[#1a1921] dark:text-white">All Types</option>
              <option value="solo" className="dark:bg-[#1a1921] dark:text-white">Solo Only</option>
              <option value="team" className="dark:bg-[#1a1921] dark:text-white">Team Only</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 dark:text-gray-500 text-[10px]">▼</div>
          </div>

          <div className="relative min-w-[140px]">
            <SortAsc className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 dark:text-gray-400 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.07] border border-slate-200/80 dark:border-white/[0.08] rounded-xl pl-8 pr-8 py-2.5 text-xs font-semibold text-slate-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/40 appearance-none cursor-pointer shadow-sm transition-all"
            >
              <option value="newest" className="dark:bg-[#1a1921] dark:text-white">Newest First</option>
              <option value="oldest" className="dark:bg-[#1a1921] dark:text-white">Oldest First</option>
              <option value="name-asc" className="dark:bg-[#1a1921] dark:text-white">Name (A-Z)</option>
              <option value="name-desc" className="dark:bg-[#1a1921] dark:text-white">Name (Z-A)</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 dark:text-gray-500 text-[10px]">▼</div>
          </div>

          <button
            onClick={() => setShowArchived(!showArchived)}
            className={`flex items-center justify-center gap-2 px-3.5 py-2.5 min-w-[120px] rounded-xl text-xs font-semibold border shadow-sm transition-all ${
              showArchived
                ? "bg-orange-500/15 text-orange-600 dark:text-orange-300 border-orange-500/30"
                : "bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:hover:bg-white/[0.07] text-slate-700 dark:text-gray-300 border-slate-200/80 dark:border-white/[0.08]"
            }`}
          >
            {showArchived ? <ArchiveRestore className="w-3.5 h-3.5" /> : <Archive className="w-3.5 h-3.5" />}
            {showArchived ? "Active" : "Archived"}
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20 rounded-3xl border border-dashed border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0c0c1b]"
        >
          <div className="w-16 h-16 bg-slate-200 dark:bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400 dark:text-gray-500" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">No stories found</h3>
          <p className="text-slate-500 dark:text-gray-400">
            Try adjusting your search or filters to find what you&apos;re looking for.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isOwner={project.owner_id === currentUserId}
              onOpen={() => router.push(`/dashboard/${project.id}`)}
              onTogglePublish={(e) => togglePublish(project.id, project.is_public, e)}
              onToggleArchive={(e) => toggleArchive(project.id, project.archived, e)}
              onDelete={(e) => deleteProject(project.id, project.title, e)}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
