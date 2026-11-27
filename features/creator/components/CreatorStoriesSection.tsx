"use client";

import type { StoryCard } from "../types";

interface CreatorStoriesSectionProps {
  isLight: boolean;
  isSelf: boolean;
  activeTab: "public" | "private";
  stories: StoryCard[];
  onTabChange: (tab: "public" | "private") => void;
  onPublishToggle: (story: StoryCard) => void;
  onRequestCollab: (story: { id: string; title: string }) => void;
  onCreateFirstStory: () => void;
  onOpenStory: (story: StoryCard) => void;
}

export default function CreatorStoriesSection({
  isLight,
  isSelf,
  activeTab,
  stories,
  onTabChange,
  onPublishToggle,
  onRequestCollab,
  onCreateFirstStory,
  onOpenStory,
}: CreatorStoriesSectionProps) {
  const publicStories = stories.filter((s) => s.is_public);
  const privateStories = stories.filter((s) => !s.is_public);
  const displayedStories =
    isSelf || privateStories.length > 0
      ? activeTab === "public"
        ? publicStories
        : privateStories
      : publicStories;

  return (
    <div className={`pt-8 border-t space-y-6 ${isLight ? "border-slate-200" : "border-white/10"}`}>
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className={`text-xl font-bold outfit ${isLight ? "text-slate-900" : "text-white"}`}>
          {isSelf ? "Story Management & Portfolio" : "Author Manuscripts"}
        </h2>

        {isSelf || privateStories.length > 0 ? (
          <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
            <button
              onClick={() => onTabChange("public")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "public"
                  ? "bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              🌐 Community Public ({publicStories.length})
            </button>
            <button
              onClick={() => onTabChange("private")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "private"
                  ? "bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              🔒 Private Manuscripts ({privateStories.length})
            </button>
          </div>
        ) : (
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            {publicStories.length} Published
          </span>
        )}
      </div>

      {/* Stories Grid */}
      {displayedStories.length === 0 ? (
        <div
          className={`text-center py-12 rounded-3xl border border-dashed space-y-3 ${
            isLight ? "bg-white border-slate-200" : "bg-[#0b0c10]/60 border-white/10"
          }`}
        >
          <div className="text-3xl">
            {isSelf && activeTab === "public" ? "🌐" : "📖"}
          </div>
          <h3 className={`text-base font-bold outfit ${isLight ? "text-slate-900" : "text-white"}`}>
            {isSelf && activeTab === "public" && privateStories.length > 0
              ? "No public stories available"
              : "No manuscripts available"}
          </h3>
          <p className={`text-xs max-w-md mx-auto leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
            {isSelf ? (
              activeTab === "public" && privateStories.length > 0 ? (
                `No public stories available yet. You have ${privateStories.length} private manuscript(s) in your workspace. Switch to 'Private Manuscripts' tab to publish them to the community!`
              ) : (
                "You haven't created any stories yet. Start writing your first manuscript!"
              )
            ) : (
              "No public stories available. This author has not published any manuscripts to the community yet."
            )}
          </p>
          {isSelf && (
            <div className="pt-2 flex justify-center gap-3">
              {activeTab === "public" && privateStories.length > 0 ? (
                <button
                  onClick={() => onTabChange("private")}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-500 transition-all outfit shadow-md shadow-indigo-500/20"
                >
                  Publish Private Manuscript
                </button>
              ) : (
                <button
                  onClick={onCreateFirstStory}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-500 transition-all outfit shadow-md shadow-indigo-500/20"
                >
                  + Create First Story
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedStories.map((story) => (
            <div
              key={story.id}
              className={`p-6 rounded-2xl border backdrop-blur-md transition-all flex flex-col justify-between ${
                isLight ? "bg-white border-slate-200 shadow-sm hover:shadow-md" : "bg-[#0b0c10]/90 border-white/10"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
                    {story.genre || "Fiction"}
                  </span>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span>👁️ {story.view_count || 0}</span>
                    <span>❤️ {story.like_count || 0}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <h3 className={`font-bold text-lg outfit truncate pr-2 ${isLight ? "text-slate-900" : "text-white"}`}>
                    {story.title}
                  </h3>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border font-mono ${
                      story.is_public
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                        : "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20"
                    }`}
                  >
                    {story.is_public ? "🌐 Public" : "🔒 Private"}
                  </span>
                </div>

                <p className={`text-xs leading-relaxed line-clamp-2 ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                  {story.description || "No description provided."}
                </p>
              </div>

              <div
                className={`pt-5 mt-5 border-t flex items-center justify-between gap-3 ${
                  isLight ? "border-slate-100" : "border-white/10"
                }`}
              >
                {isSelf ? (
                  <button
                    onClick={() => onPublishToggle(story)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all outfit ${
                      story.is_public
                        ? "border border-rose-500/30 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                        : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm"
                    }`}
                  >
                    {story.is_public ? "Unpublish" : "🚀 Publish to Community"}
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      onRequestCollab({
                        id: story.id,
                        title: story.title,
                      })
                    }
                    className="px-3.5 py-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold text-xs hover:bg-indigo-500/20 transition-all"
                  >
                    🤝 Request Collab
                  </button>
                )}

                <button
                  onClick={() => onOpenStory(story)}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-sm transition-all ml-auto outfit"
                >
                  {isSelf ? "Open Workspace" : "Read Story"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

