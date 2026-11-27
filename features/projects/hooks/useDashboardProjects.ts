import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { getCachedUser } from "@/lib/auth/cache";

export type DashboardProject = {
  id: string;
  title: string;
  description: string | null;
  is_team: boolean;
  owner_id: string;
  archived: boolean;
  is_public: boolean;
  slug: string | null;
  created_at: string;
  updated_at: string;
};

export type SortOption = "newest" | "oldest" | "name-asc" | "name-desc";
export type FilterOption = "all" | "solo" | "team";

export function useDashboardProjects() {
  const [projects, setProjects] = useState<DashboardProject[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<DashboardProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<string>("");

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");
  const [showArchived, setShowArchived] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [projects, searchQuery, sortBy, filterBy, showArchived]);

  const loadProjects = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await getCachedUser();

    if (!user) return;

    setCurrentUserId(user.id);
    const userEmail = user.email?.toLowerCase() || "";

    const { data: ownedProjects } = await supabase
      .from("projects")
      .select(
        "id, title, description, is_team, owner_id, archived, is_public, slug, created_at, updated_at"
      )
      .eq("owner_id", user.id);

    const { data: memberProjects } = await supabase
      .from("project_members")
      .select(
        `
        project:projects (
          id,
          title,
          description,
          is_team,
          owner_id,
          archived,
          is_public,
          slug,
          created_at,
          updated_at
        )
      `
      )
      .or(`user_id.eq.${user.id},invited_email.eq.${userEmail}`)
      .eq("status", "accepted")
      .not("role", "in", "(viewer,reader)");

    const { data: collabProjects } = await supabase
      .from("collaboration_requests")
      .select(
        `
        project:projects (
          id,
          title,
          description,
          is_team,
          owner_id,
          archived,
          is_public,
          slug,
          created_at,
          updated_at
        )
      `
      )
      .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
      .eq("status", "accepted");

    const teamProjects =
      memberProjects?.map((m: any) => m.project).filter(Boolean) ?? [];

    const collabStories =
      collabProjects?.map((c: any) => c.project).filter(Boolean) ?? [];

    const allProjects = [
      ...(ownedProjects ?? []),
      ...teamProjects,
      ...collabStories,
    ].filter(
      (p, index, self) => p && index === self.findIndex((x) => x && x.id === p.id)
    );

    setProjects(allProjects);
    setLoading(false);
  };

  const applyFilters = () => {
    let filtered = [...projects];

    filtered = filtered.filter((p) =>
      showArchived ? p.archived : !p.archived
    );

    if (filterBy === "solo") {
      filtered = filtered.filter((p) => !p.is_team);
    } else if (filterBy === "team") {
      filtered = filtered.filter((p) => p.is_team);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query)
      );
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case "oldest":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case "name-asc":
          return a.title.localeCompare(b.title);
        case "name-desc":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    setFilteredProjects(filtered);
  };

  const toggleArchive = async (
    projectId: string,
    currentArchived: boolean,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();

    const { error } = await supabase
      .from("projects")
      .update({ archived: !currentArchived })
      .eq("id", projectId);

    if (error) {
      console.error("❌ Archive error:", error);
      alert("Failed to update project");
      return;
    }

    setProjects(
      projects.map((p) =>
        p.id === projectId ? { ...p, archived: !currentArchived } : p
      )
    );
  };

  const deleteProject = async (
    projectId: string,
    projectTitle: string,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();

    if (
      !confirm(
        `Are you sure you want to delete "${projectTitle}"? This action cannot be undone and will delete all modules and phases.`
      )
    ) {
      return;
    }

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", projectId);

    if (error) {
      console.error("❌ Delete error:", error);
      alert(`Failed to delete project: ${error.message}`);
      return;
    }

    setProjects(projects.filter((p) => p.id !== projectId));
  };

  const togglePublish = async (projectId: string, currentPublic: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = !currentPublic;
    const project = projects.find((p) => p.id === projectId);
    let finalSlug = project?.slug;

    if (nextState && !finalSlug && project) {
      finalSlug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") || projectId;
    }

    const { error } = await supabase
      .from("projects")
      .update({ is_public: nextState, slug: nextState ? finalSlug : project?.slug })
      .eq("id", projectId);

    if (error) {
      console.error("❌ Failed to update publish status:", error);
      alert(`Failed to update status in database: ${error.message}`);
      return;
    }

    setProjects(
      projects.map((p) =>
        p.id === projectId ? { ...p, is_public: nextState, slug: finalSlug ?? null } : p
      )
    );
  };

  return {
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
  };
}

