import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useRealtimeCollab } from "@/app/(protected)/dashboard/[projectId]/module/[moduleId]/phase/[phaseId]/components/useRealtimeCollab";
import { savePhaseMemory, extractAndSaveEntities } from "@/lib/ai/storyMemory";
import type { Module, Phase, PhaseSummary, SaveStatus } from "../types";

interface UsePhaseEditorParams {
  projectId: string;
  moduleId: string;
  phaseId: string;
}

const stripHTML = (html: string): string => {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .trim();
};

export function usePhaseEditor({ projectId, moduleId, phaseId }: UsePhaseEditorParams) {
  const router = useRouter();

  const [phase, setPhase] = useState<Phase | null>(null);
  const [module, setModule] = useState<Module | null>(null);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [canEdit, setCanEdit] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [currentUserId, setCurrentUserId] = useState<string>("");
  const [showComments, setShowComments] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [lastVersionSave, setLastVersionSave] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAIPartner, setShowAIPartner] = useState(false);
  const [fullStoryContext, setFullStoryContext] = useState("");
  const [showFocusMode, setShowFocusMode] = useState(false);
  const [showWiki, setShowWiki] = useState(false);
  const [showSprintModal, setShowSprintModal] = useState(false);
  const [isSprintActive, setIsSprintActive] = useState(false);
  const [sprintTimeLeft, setSprintTimeLeft] = useState("");
  const [sprintWordsWritten, setSprintWordsWritten] = useState(0);
  const [isSyncingMemory, setIsSyncingMemory] = useState(false);
  const [isTeam, setIsTeam] = useState(false);
  const [modulePhases, setModulePhases] = useState<PhaseSummary[]>([]);
  const [currentUsername, setCurrentUsername] = useState("");
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState<string | null>(null);

  // Edit Phase Title & Description Modal State
  const [showEditPhaseModal, setShowEditPhaseModal] = useState(false);
  const [editPhaseTitle, setEditPhaseTitle] = useState("");
  const [editPhaseDescription, setEditPhaseDescription] = useState("");
  const [savingPhaseInfo, setSavingPhaseInfo] = useState(false);

  const remoteUpdateHandlerRef = useRef<(content: string, senderId: string) => void>(() => {});
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedContentRef = useRef("");
  const isSavingRef = useRef(false);

  const updateCounts = (html: string) => {
    const plainText = html.replace(/<[^>]*>/g, " ");
    const words = plainText
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0);
    setWordCount(words.length);
    setCharCount(plainText.length);
  };

  useEffect(() => {
    loadPhaseData();

    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [phaseId]);

  const loadPhaseData = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      setCurrentUserId(user.id);

      const { data: profileData } = await supabase
        .from("profiles")
        .select("username, avatar_url")
        .eq("id", user.id)
        .maybeSingle();

      if (profileData) {
        setCurrentUsername(profileData.username || "Unknown");
        setCurrentAvatarUrl(profileData.avatar_url || null);
      }

      const { data: phaseData, error: phaseError } = await supabase
        .from("phases")
        .select("*")
        .eq("id", phaseId)
        .single();

      if (phaseError || !phaseData) {
        console.error("❌ Phase error:", phaseError);
        alert("Failed to load phase");
        router.push(`/dashboard/${projectId}/module/${moduleId}`);
        return;
      }

      setPhase(phaseData);

      let loadedContent = phaseData.content || "";

      if (!loadedContent.trim() || loadedContent.trim() === "<p></p>") {
        const { data: latestVersion } = await supabase
          .from("phase_versions")
          .select("content, word_count")
          .eq("phase_id", phaseId)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (latestVersion?.content && latestVersion.content.trim()) {
          console.log("📦 Phase content was empty, restored from version history.");
          loadedContent = latestVersion.content;

          await supabase
            .from("phases")
            .update({
              content: loadedContent,
              updated_at: new Date().toISOString(),
            })
            .eq("id", phaseId);
        }
      }

      setContent(loadedContent);
      lastSavedContentRef.current = loadedContent;
      updateCounts(loadedContent);

      const { data: moduleData } = await supabase
        .from("modules")
        .select("title, project_id")
        .eq("id", moduleId)
        .single();

      if (moduleData) {
        setModule(moduleData);
      }

      const { data: projectData } = await supabase
        .from("projects")
        .select("owner_id, is_team")
        .eq("id", projectId)
        .single();

      if (projectData) {
        const teamMode = Boolean(projectData.is_team);
        setIsTeam(teamMode);

        const ownerCheck = projectData.owner_id === user.id;
        const isAssigned = phaseData.assigned_to === user.id;
        let isAcceptedCollaborator = false;

        if (!teamMode) {
          const { data: allPhases } = await supabase
            .from("phases")
            .select("id, title")
            .eq("module_id", moduleId)
            .order("created_at", { ascending: true });

          setModulePhases(allPhases || []);
        } else {
          setModulePhases([]);
        }

        if (!ownerCheck && !isAssigned) {
          const { data: member } = await supabase
            .from("project_members")
            .select("role")
            .eq("project_id", projectId)
            .eq("user_id", user.id)
            .eq("status", "accepted")
            .maybeSingle();

          if (member) {
            const role = (member.role || "").toLowerCase();
            isAcceptedCollaborator = !["viewer", "reader", "beta_reader"].includes(role);
          }

          if (!isAcceptedCollaborator) {
            const { data: collab } = await supabase
              .from("collaboration_requests")
              .select("id")
              .eq("project_id", projectId)
              .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
              .eq("status", "accepted")
              .maybeSingle();

            if (collab) {
              isAcceptedCollaborator = true;
            }
          }
        }

        setIsOwner(ownerCheck);
        setCanEdit(ownerCheck || isAssigned || isAcceptedCollaborator);
      }
    } catch (err) {
      console.error("❌ Error loading phase:", err);
      alert("An error occurred while loading the editor");
    } finally {
      setLoading(false);
    }
  };

  remoteUpdateHandlerRef.current = (remoteContent: string) => {
    setContent(remoteContent);
    updateCounts(remoteContent);
    lastSavedContentRef.current = remoteContent;
  };

  const stableRemoteHandler = useCallback(
    (remoteContent: string, senderId: string) => remoteUpdateHandlerRef.current(remoteContent, senderId),
    []
  );

  const { collaborators, broadcastContent } = useRealtimeCollab({
    phaseId,
    currentUserId,
    currentUsername,
    currentAvatarUrl,
    onRemoteContentUpdate: stableRemoteHandler,
    enabled: isTeam,
  });

  const saveContent = async (contentToSave?: string) => {
    if (isSavingRef.current) {
      return;
    }

    const finalContent = contentToSave !== undefined ? contentToSave : content;

    if (finalContent === lastSavedContentRef.current) {
      return;
    }

    isSavingRef.current = true;
    setSaveStatus("saving");

    const plainText = finalContent.replace(/<[^>]*>/g, " ");
    const previousPlainText = lastSavedContentRef.current.replace(/<[^>]*>/g, " ");

    const previousWordCount = previousPlainText
      .trim()
      .split(/\s+/)
      .filter((w: string) => w.length > 0).length;

    const currentWordCount = plainText
      .trim()
      .split(/\s+/)
      .filter((w: string) => w.length > 0).length;

    const wordsAdded = Math.max(0, currentWordCount - previousWordCount);

    try {
      const { data: updatedRows, error } = await supabase
        .from("phases")
        .update({
          content: finalContent,
          updated_at: new Date().toISOString(),
        })
        .eq("id", phaseId)
        .select("id");

      if (error) {
        console.error("❌ Save error:", error);
        setSaveStatus("error");
        setTimeout(() => setSaveStatus("idle"), 3000);
        return;
      }

      const updateSucceeded = updatedRows && updatedRows.length > 0;

      if (!updateSucceeded) {
        console.warn("⚠️ Phase update returned 0 rows (likely RLS). Trying module-scoped update...");
        const { data: retryRows, error: retryError } = await supabase
          .from("phases")
          .update({
            content: finalContent,
            updated_at: new Date().toISOString(),
          })
          .eq("id", phaseId)
          .eq("module_id", phase?.module_id || moduleId)
          .select("id");

        if (retryError) {
          console.error("❌ Retry save error:", retryError);
        }

        const retrySucceeded = retryRows && retryRows.length > 0;
        if (!retrySucceeded) {
          console.warn("⚠️ Phase update still blocked by RLS. Content saved to version history only.");
        }
      }

      if (currentWordCount > 0) {
        await supabase.from("phase_versions").insert({
          phase_id: phaseId,
          content: finalContent,
          word_count: currentWordCount,
          created_by: currentUserId,
        });
        setLastVersionSave(Date.now());
      }

      lastSavedContentRef.current = finalContent;
      setSaveStatus("saved");

      if (wordsAdded > 0) {
        try {
          await supabase.rpc("track_writing_session", {
            p_user_id: currentUserId,
            p_phase_id: phaseId,
            p_words_written: wordsAdded,
          });
        } catch (sessionErr) {
          console.error("⚠️ Failed to track session:", sessionErr);
        }
      }

      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch (err) {
      console.error("❌ Unexpected save error:", err);
      setSaveStatus("error");
      setTimeout(() => setSaveStatus("idle"), 3000);
    } finally {
      isSavingRef.current = false;
    }
  };

  const handleContentChange = (value: string) => {
    setContent(value);
    updateCounts(value);
    broadcastContent(value);

    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }

    autoSaveTimeoutRef.current = setTimeout(() => {
      saveContent(value);
    }, 3000);
  };

  const handleManualSave = () => {
    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }
    saveContent();
  };

  const handleRestoreVersion = (versionContent: string) => {
    setContent(versionContent);
    updateCounts(versionContent);
    saveContent(versionContent);
    setShowVersionHistory(false);
  };

  const handleMemorySync = async () => {
    if (!phase || !content || isSyncingMemory) return;
    setIsSyncingMemory(true);
    try {
      await Promise.all([
        savePhaseMemory(projectId, phaseId, phase.title, content),
        extractAndSaveEntities(projectId, phaseId, phase.title, content),
      ]);
      setShowWiki(true);
    } catch (err) {
      console.error("❌ Memory sync failed:", err);
    } finally {
      setIsSyncingMemory(false);
    }
  };

  const loadFullStoryContext = async () => {
    try {
      const { data: allModules } = await supabase
        .from("modules")
        .select("id, title")
        .eq("project_id", projectId)
        .order("created_at", { ascending: true });

      if (!allModules) return "";

      let context = "";

      for (const mod of allModules) {
        const { data: modulePh } = await supabase
          .from("phases")
          .select("title, content")
          .eq("module_id", mod.id)
          .order("created_at", { ascending: true });

        if (modulePh) {
          context += `\n\n=== ${mod.title} ===\n`;
          modulePh.forEach((p) => {
            context += `\n${p.title}:\n${stripHTML(p.content)}\n`;
          });
        }
      }

      return context;
    } catch (err) {
      console.error("Error loading context:", err);
      return "";
    }
  };

  const handleOpenAIPartner = async () => {
    const context = await loadFullStoryContext();
    setFullStoryContext(context);
    setShowAIPartner(true);
    setIsMobileMenuOpen(false);
  };

  const handleSwitchPhase = (targetPhaseId: string) => {
    if (!targetPhaseId || targetPhaseId === phaseId) return;
    if (content !== lastSavedContentRef.current) {
      saveContent();
    }
    router.push(`/dashboard/${projectId}/module/${moduleId}/phase/${targetPhaseId}`);
  };

  const openEditPhaseModal = () => {
    if (!phase) return;
    setEditPhaseTitle(phase.title);
    setEditPhaseDescription(phase.description || "");
    setShowEditPhaseModal(true);
  };

  const handleSavePhaseInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phase || !editPhaseTitle.trim()) return;
    setSavingPhaseInfo(true);

    try {
      const { error } = await supabase
        .from("phases")
        .update({
          title: editPhaseTitle.trim(),
          description: editPhaseDescription.trim() || null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", phase.id);

      if (error) throw error;

      setPhase((prev) =>
        prev
          ? {
              ...prev,
              title: editPhaseTitle.trim(),
              description: editPhaseDescription.trim() || null,
            }
          : null
      );
      setShowEditPhaseModal(false);
    } catch (err: any) {
      alert("Failed to update phase info: " + (err.message || err));
    } finally {
      setSavingPhaseInfo(false);
    }
  };

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (content !== lastSavedContentRef.current) {
        e.preventDefault();
        e.returnValue = "You have unsaved changes.";
        saveContent();
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      if (content !== lastSavedContentRef.current) {
        saveContent();
      }
    };
  }, [content]);

  return {
    phase,
    module,
    content,
    loading,
    saveStatus,
    canEdit,
    wordCount,
    charCount,
    currentUserId,
    showComments,
    setShowComments,
    isOwner,
    showVersionHistory,
    setShowVersionHistory,
    lastVersionSave,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    showAIPartner,
    setShowAIPartner,
    fullStoryContext,
    showFocusMode,
    setShowFocusMode,
    showWiki,
    setShowWiki,
    showSprintModal,
    setShowSprintModal,
    isSprintActive,
    setIsSprintActive,
    sprintTimeLeft,
    setSprintTimeLeft,
    sprintWordsWritten,
    setSprintWordsWritten,
    isSyncingMemory,
    isTeam,
    modulePhases,
    collaborators,
    lastSavedContentRef,
    showEditPhaseModal,
    setShowEditPhaseModal,
    editPhaseTitle,
    setEditPhaseTitle,
    editPhaseDescription,
    setEditPhaseDescription,
    savingPhaseInfo,
    saveContent,
    handleContentChange,
    handleManualSave,
    handleRestoreVersion,
    handleMemorySync,
    handleOpenAIPartner,
    handleSwitchPhase,
    openEditPhaseModal,
    handleSavePhaseInfo,
  };
}

