"use client";

import { useParams, useRouter } from "next/navigation";
import { Camera, Loader2 } from "lucide-react";
import CollabRequestModal from "@/components/social/CollabRequestModal";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/components/ThemeProvider";
import { useCreatorProfile } from "@/features/creator/hooks/useCreatorProfile";
import CreatorStoriesSection from "@/features/creator/components/CreatorStoriesSection";
import EditProfileModal from "@/features/creator/components/EditProfileModal";
import FollowersModal from "@/features/creator/components/FollowersModal";

export default function CreatorProfilePage() {
  const params = useParams();
  const router = useRouter();
  const rawUsername = params.username as string;

  const { theme } = useTheme();
  const isLight = theme === "light";

  const {
    creator,
    currentUser,
    stories,
    loading,
    isSelf,
    isFollowing,
    followersCount,
    followingCount,
    isFollowersModalOpen,
    setIsFollowersModalOpen,
    followersModalTab,
    setFollowersModalTab,
    followersList,
    followingList,
    loadingFollowersData,
    activeTab,
    setActiveTab,
    isEditModalOpen,
    setIsEditModalOpen,
    editForm,
    setEditForm,
    updatingProfile,
    profileImageInputRef,
    uploadingProfilePhoto,
    selectedCollabStory,
    setSelectedCollabStory,
    handleProfilePhotoUpload,
    openFollowModal,
    handleFollowToggle,
    handleUpdateProfile,
    handlePublishToggle,
  } = useCreatorProfile(rawUsername);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isLight ? "bg-slate-50" : "bg-[#06070a]"}`}>
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!creator) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${isLight ? "bg-[#f8fafc] text-slate-900" : "bg-[#06070a] text-white"}`}>
        <div className="text-center max-w-sm space-y-4">
          <div className="text-5xl">🔍</div>
          <h1 className="text-2xl font-extrabold outfit">Creator Not Found</h1>
          <p className={`text-sm leading-relaxed ${isLight ? "text-slate-500" : "text-slate-400"}`}>
            No creator profile exists for <span className="font-mono font-semibold text-indigo-400">@{rawUsername}</span>.
            They may not have set up their profile yet.
          </p>
          <a
            href="/community"
            className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-500 transition-all outfit shadow-lg shadow-indigo-500/20"
          >
            Browse Community Stories
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isLight ? "bg-[#f8fafc] text-slate-900" : "bg-[#06070a] text-slate-100"}`}>
      {/* ── NAVBAR ── */}
      <nav
        className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors ${
          isLight ? "bg-white/90 border-slate-200 shadow-sm" : "bg-[#06070a]/90 border-white/10"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between">
          <a href="/community" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-sm text-white shadow-md outfit">
              N
            </div>
            <span className="font-bold text-xl tracking-tight outfit">Narratia Creators</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="/dashboard" className={`text-sm font-semibold hover:text-indigo-500 transition-colors ${isLight ? "text-slate-600" : "text-slate-300"}`}>
              Dashboard
            </a>
            <a href="/community" className={`text-sm font-semibold hover:text-indigo-500 transition-colors ${isLight ? "text-slate-600" : "text-slate-300"}`}>
              Community
            </a>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* ── PROFILE HEADER CONTENT ── */}
      <main className="max-w-5xl mx-auto px-6 py-8 sm:py-10 relative z-10 pb-20">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 pb-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
              <div
                onClick={() => isSelf && !uploadingProfilePhoto && profileImageInputRef.current?.click()}
                className={`relative group/creatoravatar overflow-hidden rounded-2xl ${isSelf ? "cursor-pointer" : ""}`}
                title={isSelf ? "Click to change profile picture" : creator.username}
              >
                {creator.avatar_url ? (
                  <img
                    src={creator.avatar_url}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md border border-white/10"
                    alt={creator.username}
                  />
                ) : (
                  <div
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex-shrink-0 flex items-center justify-center text-xl sm:text-2xl font-bold outfit shadow-md ${
                      isLight ? "bg-slate-900 text-white" : "bg-zinc-800 text-white border border-white/10"
                    }`}
                  >
                    {creator.username.substring(0, 2).toUpperCase()}
                  </div>
                )}

                {isSelf && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover/creatoravatar:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center text-white rounded-2xl">
                    {uploadingProfilePhoto ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Camera className="w-5 h-5 mb-0.5" />
                        <span className="text-[10px] font-bold outfit uppercase">Change</span>
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-1 sm:mb-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight outfit ${isLight ? "text-slate-900" : "text-white"}`}>
                    {creator.username}
                  </h1>
                  {creator.open_for_collaboration ? (
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        isLight ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                      }`}
                    >
                      Open to Collab
                    </span>
                  ) : (
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        isLight ? "bg-slate-100 border-slate-200 text-slate-600" : "bg-slate-500/10 border-slate-500/20 text-slate-400"
                      }`}
                    >
                      Private Profile
                    </span>
                  )}
                </div>
                <div className={`text-xs font-mono font-semibold ${isLight ? "text-slate-500" : "text-indigo-400"}`}>
                  @{creator.username}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:mb-1">
              {isSelf ? (
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className={`px-4 py-2 rounded-xl font-semibold text-xs border shadow-sm transition-all outfit flex items-center gap-1.5 ${
                    isLight
                      ? "bg-white border-slate-300 text-slate-800 hover:bg-slate-50"
                      : "bg-white/5 border-white/15 text-white hover:bg-white/10"
                  }`}
                >
                  ✏️ Edit Profile
                </button>
              ) : (
                <>
                  <button
                    onClick={handleFollowToggle}
                    className={`px-5 py-2 rounded-xl font-semibold text-xs transition-all shadow-sm outfit ${
                      isFollowing
                        ? "bg-slate-800 text-slate-200 border border-white/10 hover:bg-rose-600 hover:text-white"
                        : "bg-indigo-600 hover:bg-indigo-500 text-white"
                    }`}
                  >
                    {isFollowing ? "Following ✓" : "+ Follow Author"}
                  </button>

                  <button
                    onClick={() => router.push(`/dashboard/messages?recipient=${creator.id}`)}
                    className={`px-5 py-2 rounded-xl font-semibold text-xs border transition-all outfit ${
                      isLight ? "border-slate-300 hover:border-slate-400 bg-white text-slate-800" : "border-white/10 hover:border-white/20 bg-white/[0.04] text-white"
                    }`}
                  >
                    💬 Message
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="space-y-4 max-w-3xl pt-2">
            <p className={`text-sm sm:text-base leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
              {creator.bio || "No bio provided yet."}
            </p>

            {(creator.twitter_handle || creator.discord_handle || creator.website_url) && (
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                {creator.twitter_handle && (
                  <a href={`https://twitter.com/${creator.twitter_handle.replace("@", "")}`} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    🐦 {creator.twitter_handle}
                  </a>
                )}
                {creator.discord_handle && <span>🎮 {creator.discord_handle}</span>}
                {creator.website_url && (
                  <a href={creator.website_url} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate max-w-xs">
                    🔗 {creator.website_url}
                  </a>
                )}
              </div>
            )}

            <div className={`flex items-center gap-6 text-xs font-mono pt-3 border-t ${isLight ? "border-slate-200 text-slate-600" : "border-white/10 text-slate-400"}`}>
              <button
                onClick={() => openFollowModal("followers")}
                className="hover:text-indigo-500 transition-colors cursor-pointer group flex items-center gap-1"
              >
                <span className={`font-bold text-sm ${isLight ? "text-slate-900 group-hover:text-indigo-600" : "text-white group-hover:text-indigo-400"}`}>
                  {followersCount}
                </span>
                <span className="underline decoration-dotted underline-offset-4">Followers</span>
              </button>

              <button
                onClick={() => openFollowModal("following")}
                className="hover:text-indigo-500 transition-colors cursor-pointer group flex items-center gap-1"
              >
                <span className={`font-bold text-sm ${isLight ? "text-slate-900 group-hover:text-indigo-600" : "text-white group-hover:text-indigo-400"}`}>
                  {followingCount}
                </span>
                <span className="underline decoration-dotted underline-offset-4">Following</span>
              </button>
            </div>
          </div>

          <CreatorStoriesSection
            isLight={isLight}
            isSelf={isSelf}
            activeTab={activeTab}
            stories={stories}
            onTabChange={setActiveTab}
            onPublishToggle={handlePublishToggle}
            onRequestCollab={setSelectedCollabStory}
            onCreateFirstStory={() => router.push("/dashboard/new-project")}
            onOpenStory={(story) =>
              isSelf
                ? router.push(`/dashboard/${story.id}`)
                : router.push(`/story/${story.slug || story.id}`)
            }
          />
        </div>
      </main>

      <EditProfileModal
        isOpen={isEditModalOpen}
        isLight={isLight}
        creator={creator}
        editForm={editForm}
        updatingProfile={updatingProfile}
        uploadingProfilePhoto={uploadingProfilePhoto}
        onFormChange={setEditForm}
        onPhotoClick={() => profileImageInputRef.current?.click()}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleUpdateProfile}
      />

      {selectedCollabStory && (
        <CollabRequestModal
          isOpen={!!selectedCollabStory}
          onClose={() => setSelectedCollabStory(null)}
          projectId={selectedCollabStory.id}
          projectTitle={selectedCollabStory.title}
          recipientId={creator.id}
          senderId={currentUser?.id || ""}
        />
      )}

      <FollowersModal
        isOpen={isFollowersModalOpen}
        isLight={isLight}
        username={creator?.username}
        activeTab={followersModalTab}
        followersList={followersList}
        followingList={followingList}
        loading={loadingFollowersData}
        onTabChange={setFollowersModalTab}
        onClose={() => setIsFollowersModalOpen(false)}
      />

      <input
        ref={profileImageInputRef}
        type="file"
        hidden
        accept="image/jpeg,image/png,image/jpg,image/webp"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            handleProfilePhotoUpload(file);
          }
          e.target.value = "";
        }}
      />
    </div>
  );
}
