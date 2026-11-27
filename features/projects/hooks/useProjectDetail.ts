import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import type { Project, ProjectMember, ProjectModule } from "../types";

export function useProjectDetail(projectId: string) {
  const router = useRouter();

  const [project, setProject] = useState<Project | null>(null);
  const [members, setMembers] = useState<ProjectMember[]>([]);
  const [modules, setModules] = useState<ProjectModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [showCreateModule, setShowCreateModule] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showShareSettings, setShowShareSettings] = useState(false);

  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [savingProject, setSavingProject] = useState(false);

  const [showEditModuleModal, setShowEditModuleModal] = useState(false);
  const [editingModule, setEditingModule] = useState<ProjectModule | null>(null);
  const [editModuleTitle, setEditModuleTitle] = useState("");
  const [editModuleDescription, setEditModuleDescription] = useState("");
  const [savingModule, setSavingModule] = useState(false);

  useEffect(() => {
    loadProjectData();
  }, [projectId]);

  const loadProjectData = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: projectData, error: projectError } = await supabase
        .from("projects")
        .select("id, title, description, is_team, owner_id, is_public, slug, view_count, created_at, updated_at")
        .eq("id", projectId)
        .single();

      if (projectError) {
        console.error("❌ Project error:", projectError);
        alert("Failed to load project");
        router.push("/dashboard");
        return;
      }

      setProject(projectData);
      const owner = projectData.owner_id === user.id;
      setIsOwner(owner);

      if (!owner) {
        const userEmail = user.email?.toLowerCase() || "";
        const { data: membership } = await supabase
          .from("project_members")
          .select("id")
          .eq("project_id", projectId)
          .or(`user_id.eq.${user.id}${userEmail ? `,invited_email.eq.${userEmail}` : ""}`)
          .eq("status", "accepted")
          .maybeSingle();

        const { data: collab } = await supabase
          .from("collaboration_requests")
          .select("id")
          .eq("project_id", projectId)
          .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
          .eq("status", "accepted")
          .maybeSingle();

        if (!membership && !collab) {
          console.warn("⚠️ Access denied: User is not owner, member, or accepted collaborator.");
          router.push("/dashboard");
          return;
        }

        if (!projectData.is_team) {
          await supabase
            .from("projects")
            .update({ is_team: true })
            .eq("id", projectId);
          projectData.is_team = true;
          setProject((prev) => (prev ? { ...prev, is_team: true } : null));
        }
      }

      if (projectData.is_team) {
        const { data: memberRecords } = await supabase
          .from("project_members")
          .select("id, role, user_id")
          .eq("project_id", projectId)
          .eq("status", "accepted")
          .not("user_id", "is", null);

        if (memberRecords && memberRecords.length > 0) {
          const userIds = memberRecords.map((m) => m.user_id);

          const { data: profilesData } = await supabase
            .from("profiles")
            .select("id, username, avatar_url")
            .in("id", userIds);

          const combined = memberRecords.map((member) => ({
            id: member.id,
            role: member.role,
            profiles: profilesData?.find((p) => p.id === member.user_id) || null,
          }));

          setMembers(combined as unknown as ProjectMember[]);
        }
      }

      const { data: modulesData } = await supabase
        .from("modules")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false });

      setModules(modulesData || []);
    } catch (err) {
      console.error("❌ Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProjectInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !editTitle.trim()) return;
    setSavingProject(true);

    try {
      const { error } = await supabase
        .from("projects")
        .update({
          title: editTitle.trim(),
          description: editDescription.trim() || null,
        })
        .eq("id", project.id);

      if (error) throw error;

      setProject((prev) =>
        prev ? { ...prev, title: editTitle.trim(), description: editDescription.trim() || null } : null
      );
      setShowEditProjectModal(false);
    } catch (err: any) {
      alert("Failed to update story info: " + (err.message || err));
    } finally {
      setSavingProject(false);
    }
  };

  const openEditProjectModal = () => {
    if (!project) return;
    setEditTitle(project.title);
    setEditDescription(project.description || "");
    setShowEditProjectModal(true);
  };

  const openEditModuleModal = (moduleToEdit: ProjectModule) => {
    setEditingModule(moduleToEdit);
    setEditModuleTitle(moduleToEdit.title);
    setEditModuleDescription(moduleToEdit.description || "");
    setShowEditModuleModal(true);
  };

  const handleSaveModuleInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingModule || !editModuleTitle.trim()) return;
    setSavingModule(true);

    try {
      const { error } = await supabase
        .from("modules")
        .update({
          title: editModuleTitle.trim(),
          description: editModuleDescription.trim() || null,
        })
        .eq("id", editingModule.id);

      if (error) throw error;

      await loadProjectData();
      setShowEditModuleModal(false);
    } catch (err: any) {
      alert("Failed to update module: " + (err.message || err));
    } finally {
      setSavingModule(false);
    }
  };

  const handleDeleteModule = async (moduleId: string) => {
    if (!confirm("Are you sure you want to delete this module and all its phases?")) return;
    try {
      const { error } = await supabase.from("modules").delete().eq("id", moduleId);
      if (error) throw error;
      await loadProjectData();
    } catch (err: any) {
      alert("Failed to delete module: " + (err.message || err));
    }
  };

  return {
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
  };
}

