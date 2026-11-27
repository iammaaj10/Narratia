"use client";

import { useParams, useRouter } from "next/navigation";
import {
  Users,
  Crown,
  UserX,
  Clock,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Shield,
} from "lucide-react";
import { useTeamManagement } from "@/features/projects/hooks/useTeamManagement";
import TransferOwnershipModal from "@/features/projects/components/TransferOwnershipModal";

function getActivityText(actionType: string, details: any): string {
  switch (actionType) {
    case "member_removed":
      return `removed ${details?.email || "a member"}`;
    case "role_changed":
      return `changed ${details?.email || "a member"}'s role to ${details?.new_role}`;
    case "invite_cancelled":
      return `cancelled invitation for ${details?.email}`;
    case "ownership_transferred":
      return `transferred ownership to ${details?.new_owner}`;
    case "member_left":
      return "left the project";
    default:
      return actionType;
  }
}

export default function TeamManagementPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.projectId as string;

  const {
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
  } = useTeamManagement(projectId);

  if (loading) {
    return (
      <div className="p-12">
        <div className="text-gray-400">Loading team...</div>
      </div>
    );
  }

  return (
    <div className="p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <button
            onClick={() => router.push(`/dashboard/${projectId}`)}
            className="flex items-center gap-2 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Project
          </button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Team Management</h1>
              <p className="text-slate-600 dark:text-gray-400">{project?.title}</p>
            </div>

            {isOwner && (
              <button
                onClick={() => setShowTransferModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-500/20 text-orange-800 dark:text-orange-300 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-500/30 border border-orange-200 dark:border-transparent transition-all font-medium text-sm"
              >
                <Shield className="w-4 h-4" />
                Transfer Ownership
              </button>
            )}
          </div>
        </div>

        {/* Team Members */}
        <div className="bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-md dark:shadow-none rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Team Members</h2>
            <span className="text-sm text-slate-500 dark:text-gray-400">({members.length})</span>
          </div>

          <div className="space-y-3">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200/80 dark:border-white/10"
              >
                <div className="flex items-center gap-4">
                  {member.profiles?.avatar_url ? (
                    <img
                      src={member.profiles.avatar_url}
                      className="w-12 h-12 rounded-full border border-slate-200 dark:border-transparent"
                      alt={member.profiles.username}
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center">
                      <span className="text-purple-700 dark:text-purple-300 font-semibold">
                        {member.profiles?.username?.[0]?.toUpperCase() || member.invited_email[0].toUpperCase()}
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-slate-900 dark:text-white font-medium">
                        {member.profiles?.username || member.invited_email}
                      </p>
                      {member.role === "owner" && <Crown className="w-4 h-4 text-amber-500 dark:text-yellow-400" />}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-gray-400">
                      <span className="capitalize">{member.role}</span>
                      <span>•</span>
                      {member.status === "accepted" ? (
                        <span className="flex items-center gap-1 text-emerald-600 dark:text-green-400 font-medium">
                          <CheckCircle className="w-3 h-3" />
                          Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-amber-600 dark:text-yellow-400 font-medium">
                          <Clock className="w-3 h-3" />
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {isOwner && member.role !== "owner" && (
                  <div className="flex items-center gap-2">
                    {member.status === "accepted" && (
                      <select
                        value={member.role}
                        onChange={(e) =>
                          changeRole(member.id, e.target.value, member.profiles?.username || member.invited_email)
                        }
                        className="bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-slate-800 dark:text-gray-300"
                      >
                        <option value="editor">Editor</option>
                        <option value="viewer">Viewer</option>
                      </select>
                    )}

                    {member.status === "pending" && (
                      <button
                        onClick={() => cancelInvite(member.id, member.invited_email)}
                        className="p-2 text-amber-600 dark:text-yellow-400 hover:bg-amber-100 dark:hover:bg-yellow-500/10 rounded-lg transition-all"
                        title="Cancel Invitation"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={() => removeMember(member.id, member.profiles?.username || member.invited_email)}
                      className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-lg transition-all"
                      title="Remove Member"
                    >
                      <UserX className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Activity Log */}
        <div className="bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-md dark:shadow-none rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Activity Log</h2>
          </div>

          <div className="space-y-2">
            {activityLog.length === 0 ? (
              <p className="text-slate-500 dark:text-gray-400 text-center py-8">No activity yet</p>
            ) : (
              activityLog.map((activity) => (
                <div
                  key={activity.id}
                  className="p-3 bg-slate-50 dark:bg-white/5 border border-slate-200/50 dark:border-transparent rounded-lg text-sm"
                >
                  <p className="text-slate-700 dark:text-gray-300">
                    <span className="font-medium text-slate-900 dark:text-white">
                      {activity.profiles?.username || "Someone"}
                    </span>{" "}
                    {getActivityText(activity.action_type, activity.action_details)}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-gray-500 mt-1">
                    {new Date(activity.created_at).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <TransferOwnershipModal
        isOpen={showTransferModal}
        members={members}
        transferTo={transferTo}
        onTransferToChange={setTransferTo}
        onClose={() => setShowTransferModal(false)}
        onConfirm={transferOwnership}
      />
    </div>
  );
}
