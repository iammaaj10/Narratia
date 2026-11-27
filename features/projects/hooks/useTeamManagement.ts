import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export type TeamMemberRecord = {
  id: string;
  user_id: string | null;
  invited_email: string;
  role: string;
  status: string;
  created_at: string;
  profiles: {
    username: string;
    avatar_url: string | null;
  } | null;
};

export type TeamActivityLog = {
  id: string;
  action_type: string;
  action_details: any;
  created_at: string;
  profiles: {
    username: string;
  } | null;
};

export function useTeamManagement(projectId: string) {
  const router = useRouter();

  const [project, setProject] = useState<any>(null);
  const [members, setMembers] = useState<TeamMemberRecord[]>([]);
  const [activityLog, setActivityLog] = useState<TeamActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [currentUserId, setCurrentUserId] = useState("");
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferTo, setTransferTo] = useState("");

  useEffect(() => {
    loadData();
  }, [projectId]);

  const loadData = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    setCurrentUserId(user.id);

    const { data: projectData } = await supabase
      .from("projects")
      .select("*")
      .eq("id", projectId)
      .single();

    if (!projectData) {
      alert("Project not found");
      router.push("/dashboard");
      return;
    }

    setProject(projectData);
    setIsOwner(projectData.owner_id === user.id);

    if (projectData.owner_id !== user.id) {
      alert("Only the project owner can manage the team");
      router.push(`/dashboard/${projectId}`);
      return;
    }

    const { data: memberRecords } = await supabase
      .from("project_members")
      .select("id, user_id, invited_email, role, status, created_at")
      .eq("project_id", projectId)
      .order("created_at", { ascending: true });

    if (memberRecords) {
      const userIds = memberRecords.filter((m) => m.user_id).map((m) => m.user_id);

      if (userIds.length > 0) {
        const { data: profilesData } = await supabase
          .from("profiles")
          .select("id, username, avatar_url")
          .in("id", userIds);

        const combined = memberRecords.map((member) => ({
          ...member,
          profiles: member.user_id
            ? profilesData?.find((p) => p.id === member.user_id) || null
            : null,
        }));

        setMembers(combined as TeamMemberRecord[]);
      } else {
        setMembers(memberRecords as TeamMemberRecord[]);
      }
    }

    const { data: activityData } = await supabase
      .from("project_activity")
      .select("id, action_type, action_details, created_at, user_id")
      .eq("project_id", projectId)
      .order("created_at", { ascending: false })
      .limit(20);

    if (activityData) {
      const activityUserIds = activityData.filter((a) => a.user_id).map((a) => a.user_id);

      if (activityUserIds.length > 0) {
        const { data: activityProfiles } = await supabase
          .from("profiles")
          .select("id, username")
          .in("id", activityUserIds);

        const combinedActivity = activityData.map((activity: any) => ({
          ...activity,
          profiles: activity.user_id
            ? activityProfiles?.find((p) => p.id === activity.user_id) || null
            : null,
        }));

        setActivityLog(combinedActivity);
      } else {
        setActivityLog(activityData as any);
      }
    }

    setLoading(false);
  };

  const removeMember = async (memberId: string, memberEmail: string) => {
    if (!confirm(`Are you sure you want to remove ${memberEmail} from this project?`)) {
      return;
    }

    const { error } = await supabase.from("project_members").delete().eq("id", memberId);
    if (error) {
      alert("Failed to remove member");
      return;
    }

    await supabase.rpc("log_project_activity", {
      p_project_id: projectId,
      p_user_id: currentUserId,
      p_action_type: "member_removed",
      p_action_details: { email: memberEmail },
    });

    loadData();
  };

  const changeRole = async (memberId: string, newRole: string, email: string) => {
    const { error } = await supabase
      .from("project_members")
      .update({ role: newRole })
      .eq("id", memberId);

    if (error) {
      alert("Failed to change role");
      return;
    }

    await supabase.rpc("log_project_activity", {
      p_project_id: projectId,
      p_user_id: currentUserId,
      p_action_type: "role_changed",
      p_action_details: { email, new_role: newRole },
    });

    loadData();
  };

  const cancelInvite = async (memberId: string, email: string) => {
    if (!confirm(`Cancel invitation for ${email}?`)) return;

    const { error } = await supabase.from("project_members").delete().eq("id", memberId);
    if (error) {
      alert("Failed to cancel invitation");
      return;
    }

    await supabase.rpc("log_project_activity", {
      p_project_id: projectId,
      p_user_id: currentUserId,
      p_action_type: "invite_cancelled",
      p_action_details: { email },
    });

    loadData();
  };

  const transferOwnership = async () => {
    if (!transferTo) {
      alert("Please select a new owner");
      return;
    }

    if (!confirm("Are you sure? You will lose owner privileges. This cannot be undone!")) {
      return;
    }

    const { error: projectError } = await supabase
      .from("projects")
      .update({ owner_id: transferTo })
      .eq("id", projectId);

    if (projectError) {
      alert("Failed to transfer ownership");
      return;
    }

    await supabase
      .from("project_members")
      .update({ role: "editor" })
      .eq("project_id", projectId)
      .eq("user_id", currentUserId);

    await supabase
      .from("project_members")
      .update({ role: "owner" })
      .eq("project_id", projectId)
      .eq("user_id", transferTo);

    const newOwner = members.find((m) => m.user_id === transferTo);
    await supabase.rpc("log_project_activity", {
      p_project_id: projectId,
      p_user_id: currentUserId,
      p_action_type: "ownership_transferred",
      p_action_details: {
        new_owner: newOwner?.profiles?.username || newOwner?.invited_email,
      },
    });

    alert("Ownership transferred successfully!");
    router.push(`/dashboard/${projectId}`);
  };

  return {
    project,
    members,
    activityLog,
    loading,
    isOwner,
    showTransferModal,
    setShowTransferModal,
    transferTo,
    setTransferTo,
    removeMember,
    changeRole,
    cancelInvite,
    transferOwnership,
  };
}

