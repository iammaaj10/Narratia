import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import {
  fetchCreatorProfile,
  toggleFollowUser,
  fetchUserFollowers,
  fetchUserFollowing,
  CreatorProfile,
  FollowerUser,
} from "@/lib/social/socialClient";
import type { EditProfileForm, StoryCard } from "../types";

export function useCreatorProfile(rawUsername: string) {
  const router = useRouter();

  const [creator, setCreator] = useState<CreatorProfile | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [stories, setStories] = useState<StoryCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  // Followers & Following Modal State
  const [isFollowersModalOpen, setIsFollowersModalOpen] = useState(false);
  const [followersModalTab, setFollowersModalTab] = useState<"followers" | "following">("followers");
  const [followersList, setFollowersList] = useState<FollowerUser[]>([]);
  const [followingList, setFollowingList] = useState<FollowerUser[]>([]);
  const [loadingFollowersData, setLoadingFollowersData] = useState(false);

  // Tab State for profile owner
  const [activeTab, setActiveTab] = useState<"public" | "private">("public");

  // Edit Profile Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState<EditProfileForm>({
    bio: "",
    twitter_handle: "",
    discord_handle: "",
    website_url: "",
    open_for_collaboration: true,
  });
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const profileImageInputRef = useRef<HTMLInputElement>(null);
  const [uploadingProfilePhoto, setUploadingProfilePhoto] = useState(false);

  // Collab Pitch Modal State
  const [selectedCollabStory, setSelectedCollabStory] = useState<{ id: string; title: string } | null>(null);

  const isSelf = Boolean(currentUser && creator && currentUser.id === creator.id);

  useEffect(() => {
    loadCreatorData();
  }, [rawUsername]);

  const loadCreatorData = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      setCurrentUser(user);

      let profile = await fetchCreatorProfile(rawUsername, user?.id);

      if (!profile && user) {
        const { data: selfProfile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (selfProfile) {
          const storedUsername = selfProfile.username?.toLowerCase() ?? "";
          const urlUsername = rawUsername.toLowerCase();
          const authUsername = (user.user_metadata?.username as string | undefined)?.toLowerCase() ?? "";

          const isOwnProfile =
            (storedUsername && storedUsername === urlUsername) ||
            (!selfProfile.username && authUsername && authUsername === urlUsername) ||
            rawUsername === user.id;

          if (isOwnProfile) {
            const nameToSet = selfProfile.username || authUsername || rawUsername;
            if (!selfProfile.username && nameToSet !== user.id) {
              await supabase
                .from("profiles")
                .update({ username: nameToSet.trim() })
                .eq("id", user.id);
            }
            profile = {
              ...selfProfile,
              username: nameToSet !== user.id ? nameToSet : (selfProfile.username || "Author"),
              followers_count: 0,
              following_count: 0,
              is_following: false,
            };
          }
        }
      }

      if (!profile) {
        setLoading(false);
        return;
      }

      setCreator(profile);
      setIsFollowing(profile.is_following || false);
      setFollowersCount(profile.followers_count || 0);
      setFollowingCount(profile.following_count || 0);

      setEditForm({
        bio: profile.bio || "",
        twitter_handle: profile.twitter_handle || "",
        discord_handle: profile.discord_handle || "",
        website_url: profile.website_url || "",
        open_for_collaboration: profile.open_for_collaboration ?? true,
      });

      const targetUserId = user && (user.id === profile.id || user.email?.split("@")[0].toLowerCase() === rawUsername.toLowerCase())
        ? user.id
        : profile.id;

      if (targetUserId) {
        const isSelfProfile = Boolean(user && user.id === targetUserId);
        let userProjects: any[] = [];

        if (isSelfProfile) {
          const { data } = await supabase
            .from("projects")
            .select("id, title, slug, description, genre, is_public, view_count, like_count, created_at")
            .eq("owner_id", targetUserId)
            .order("created_at", { ascending: false });
          userProjects = data || [];
        } else {
          const { data: publicProjects } = await supabase
            .from("projects")
            .select("id, title, slug, description, genre, is_public, view_count, like_count, created_at")
            .eq("owner_id", targetUserId)
            .eq("is_public", true)
            .order("created_at", { ascending: false });

          userProjects = publicProjects || [];

          if (user) {
            const rEmail = user.email?.toLowerCase() || "";
            const { data: rProfile } = await supabase
              .from("profiles")
              .select("username")
              .eq("id", user.id)
              .maybeSingle();

            const rName = rProfile?.username || "";
            const rNameLower = rName.toLowerCase();

            const conditions = [`user_id.eq."${user.id}"`];
            if (rEmail) conditions.push(`invited_email.eq."${rEmail}"`);
            if (rName) conditions.push(`invited_email.eq."${rName}"`);
            if (rNameLower && rNameLower !== rName) conditions.push(`invited_email.eq."${rNameLower}"`);

            const { data: memberRows } = await supabase
              .from("project_members")
              .select("project_id")
              .eq("status", "accepted")
              .or(conditions.join(","));

            if (memberRows && memberRows.length > 0) {
              const allowedIds = Array.from(new Set(memberRows.map((m) => m.project_id))).filter(Boolean);

              if (allowedIds.length > 0) {
                const { data: allowedPrivateProjects } = await supabase
                  .from("projects")
                  .select("id, title, slug, description, genre, is_public, view_count, like_count, created_at")
                  .eq("owner_id", targetUserId)
                  .eq("is_public", false)
                  .in("id", allowedIds);

                if (allowedPrivateProjects && allowedPrivateProjects.length > 0) {
                  const existingIds = new Set(userProjects.map((p: any) => p.id));
                  for (const p of allowedPrivateProjects) {
                    if (!existingIds.has(p.id)) {
                      userProjects.push(p);
                    }
                  }
                }
              }
            }
          }
        }

        setStories(userProjects);
      }
    } catch (err) {
      console.error("Error loading creator data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleProfilePhotoUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Only images are allowed");
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      alert("Image must be under 4MB");
      return;
    }

    setUploadingProfilePhoto(true);

    try {
      let finalUrl: string | null = null;

      try {
        const fileExt = file.name.split(".").pop();
        const fileName = `avatar_${Date.now()}.${fileExt}`;
        const filePath = `${creator?.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(filePath, file, { cacheControl: "3600", upsert: true });

        if (!uploadError) {
          const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(filePath);
          finalUrl = urlData.publicUrl;
        }
      } catch (storageErr) {
        console.warn("Storage upload fallback:", storageErr);
      }

      if (!finalUrl) {
        finalUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      if (creator?.id) {
        const { error } = await supabase.from("profiles").update({ avatar_url: finalUrl }).eq("id", creator.id);
        if (error) throw error;
        setCreator((prev) => (prev ? { ...prev, avatar_url: finalUrl } : null));
        alert("Profile picture updated successfully!");
      }
    } catch (err: any) {
      console.error("Failed to update profile photo:", err);
      alert("Failed to update profile photo: " + (err.message || err));
    } finally {
      setUploadingProfilePhoto(false);
    }
  };

  const openFollowModal = async (initialTab: "followers" | "following") => {
    if (!creator) return;
    setFollowersModalTab(initialTab);
    setIsFollowersModalOpen(true);
    setLoadingFollowersData(true);

    try {
      const [followers, following] = await Promise.all([
        fetchUserFollowers(creator.id),
        fetchUserFollowing(creator.id),
      ]);
      setFollowersList(followers);
      setFollowingList(following);
    } catch (err) {
      console.error("Error fetching followers/following list:", err);
    } finally {
      setLoadingFollowersData(false);
    }
  };

  const handleFollowToggle = async () => {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    if (!creator) return;

    const nextState = !isFollowing;
    setIsFollowing(nextState);
    setFollowersCount((prev) => (nextState ? prev + 1 : Math.max(0, prev - 1)));

    try {
      await toggleFollowUser(creator.id, currentUser.id);
    } catch {
      setIsFollowing(!nextState);
      setFollowersCount((prev) => (nextState ? Math.max(0, prev - 1) : prev + 1));
      alert("Could not update follow status. Please try again.");
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !creator) return;

    setUpdatingProfile(true);

    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          bio: editForm.bio.trim(),
          twitter_handle: editForm.twitter_handle.trim() || null,
          discord_handle: editForm.discord_handle.trim() || null,
          website_url: editForm.website_url.trim() || null,
          open_for_collaboration: editForm.open_for_collaboration,
        })
        .eq("id", currentUser.id);

      if (error) throw error;

      setCreator((prev) =>
        prev
          ? {
              ...prev,
              bio: editForm.bio.trim(),
              twitter_handle: editForm.twitter_handle.trim() || null,
              discord_handle: editForm.discord_handle.trim() || null,
              website_url: editForm.website_url.trim() || null,
              open_for_collaboration: editForm.open_for_collaboration,
            }
          : null
      );

      setIsEditModalOpen(false);
    } catch (err) {
      console.error("Failed to update profile:", err);
      alert("Failed to update profile. Please try again.");
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handlePublishToggle = async (story: StoryCard) => {
    try {
      const nextPublicState = !story.is_public;

      let finalSlug = story.slug;
      if (nextPublicState && !finalSlug) {
        finalSlug = story.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") || story.id;
      }

      await supabase
        .from("projects")
        .update({
          is_public: nextPublicState,
          slug: nextPublicState ? finalSlug : story.slug,
        })
        .eq("id", story.id);

      setStories((prev) =>
        prev.map((s) =>
          s.id === story.id ? { ...s, is_public: nextPublicState, slug: finalSlug } : s
        )
      );
    } catch (err) {
      console.error("Error publishing story:", err);
    }
  };

  return {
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
  };
}

