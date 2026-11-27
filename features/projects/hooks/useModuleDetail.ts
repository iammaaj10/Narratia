import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import type { ModuleInfo, ModulePhase, TeamMember } from "../types";

export function useModuleDetail(projectId: string, moduleId: string) {
  const router = useRouter();

  const [module, setModule] = useState<ModuleInfo | null>(null);
  const [phases, setPhases] = useState<ModulePhase[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [showCreatePhase, setShowCreatePhase] = useState(false);

  const [showEditModuleModal, setShowEditModuleModal] = useState(false);
  const [editModuleTitle, setEditModuleTitle] = useState("");
  const [editModuleDescription, setEditModuleDescription] = useState("");
  const [savingModule, setSavingModule] = useState(false);

  const [showEditPhaseModal, setShowEditPhaseModal] = useState(false);
  const [editingPhase, setEditingPhase] = useState<ModulePhase | null>(null);
  const [editPhaseTitle, setEditPhaseTitle] = useState("");
  const [editPhaseDescription, setEditPhaseDescription] = useState("");
  const [editPhaseAssignedTo, setEditPhaseAssignedTo] = useState<string | null>(null);
  const [savingPhase, setSavingPhase] = useState(false);

  useEffect(() => {
    loadModuleData();
  }, [moduleId]);

  const loadModuleData = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: moduleData, error: moduleError } = await supabase
        .from("modules")
        .select("*")
        .eq("id", moduleId)
        .single();

      if (moduleError) {
        console.error("❌ Module error:", moduleError);
        alert("Failed to load module");
        router.push(`/dashboard/${projectId}`);
        return;
      }

      setModule(moduleData);

      const { data: projectData } = await supabase
        .from("projects")
        .select("owner_id, is_team")
        .eq("id", projectId)
        .single();

      if (projectData) {
        setIsOwner(projectData.owner_id === user.id);

        const { data: membersData } = await supabase
          .from("project_members")
          .select("user_id")
          .eq("project_id", projectId)
          .eq("status", "accepted")
          .not("user_id", "is", null);

        const { data: collabData } = await supabase
          .from("collaboration_requests")
          .select("sender_id, recipient_id")
          .eq("project_id", projectId)
          .eq("status", "accepted");

        const memberIds = membersData?.map((m) => m.user_id).filter(Boolean) || [];
        const collabIds = collabData?.flatMap((c) => [c.sender_id, c.recipient_id]).filter(Boolean) || [];
        const allUserIds = Array.from(new Set([projectData.owner_id, ...memberIds, ...collabIds]));

        if (allUserIds.length > 0) {
          const { data: profilesData } = await supabase
            .from("profiles")
            .select("id, username, avatar_url")
            .in("id", allUserIds);

          if (profilesData) {
            const combined = profilesData.map((profile) => ({
              user_id: profile.id,
              profiles: profile,
            }));
            setTeamMembers(combined as TeamMember[]);
          }
        }
      }

      const { data: phasesData } = await supabase
        .from("phases")
        .select(
          `
          id,
          title,
          description,
          assigned_to,
          content,
          created_at,
          profiles (
            username,
            avatar_url
          )
        `
        )
        .eq("module_id", moduleId)
        .order("created_at", { ascending: true });

      setPhases((phasesData || []) as unknown as ModulePhase[]);
    } catch (err) {
      console.error("❌ Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const openEditModuleModal = () => {
    if (!module) return;
    setEditModuleTitle(module.title);
    setEditModuleDescription(module.description || "");
    setShowEditModuleModal(true);
  };

  const handleSaveModuleInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!module || !editModuleTitle.trim()) return;
    setSavingModule(true);

    try {
      const { error } = await supabase
        .from("modules")
        .update({
          title: editModuleTitle.trim(),
          description: editModuleDescription.trim() || null,
        })
        .eq("id", module.id);

      if (error) throw error;

      setModule((prev) =>
        prev ? { ...prev, title: editModuleTitle.trim(), description: editModuleDescription.trim() || null } : null
      );
      setShowEditModuleModal(false);
    } catch (err: any) {
      alert("Failed to update module info: " + (err.message || err));
    } finally {
      setSavingModule(false);
    }
  };

  const openEditPhaseModal = (phaseToEdit: ModulePhase) => {
    setEditingPhase(phaseToEdit);
    setEditPhaseTitle(phaseToEdit.title);
    setEditPhaseDescription(phaseToEdit.description || "");
    setEditPhaseAssignedTo(phaseToEdit.assigned_to);
    setShowEditPhaseModal(true);
  };

  const handleSavePhaseInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPhase || !editPhaseTitle.trim()) return;
    setSavingPhase(true);

    try {
      const { error } = await supabase
        .from("phases")
        .update({
          title: editPhaseTitle.trim(),
          description: editPhaseDescription.trim() || null,
          assigned_to: editPhaseAssignedTo || null,
        })
        .eq("id", editingPhase.id);

      if (error) throw error;

      await loadModuleData();
      setShowEditPhaseModal(false);
    } catch (err: any) {
      alert("Failed to update phase: " + (err.message || err));
    } finally {
      setSavingPhase(false);
    }
  };

  const deletePhase = async (phaseId: string) => {
    if (!confirm("Are you sure you want to delete this phase?")) return;

    const { error } = await supabase.from("phases").delete().eq("id", phaseId);

    if (error) {
      console.error("❌ Delete error:", error);
      alert(`Failed to delete phase: ${error.message}`);
      return;
    }

    setPhases(phases.filter((p) => p.id !== phaseId));
  };

  return {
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
  };
}

