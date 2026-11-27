"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { notificationHelpers } from "@/lib/notifications/createNotification";
import type { TeamMember } from "../types";

interface EditPhaseInfoModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  assignedTo: string | null;
  teamMembers: TeamMember[];
  saving: boolean;
  onTitleChange: (val: string) => void;
  onDescriptionChange: (val: string) => void;
  onAssignedToChange: (val: string | null) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function EditPhaseInfoModal({
  isOpen,
  title,
  description,
  assignedTo,
  teamMembers,
  saving,
  onTitleChange,
  onDescriptionChange,
  onAssignedToChange,
  onClose,
  onSubmit,
}: EditPhaseInfoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white dark:bg-[#181724] rounded-2xl p-6 w-full max-w-lg shadow-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white outfit">Edit Phase / Scene</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
          >
            ✕
          </button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 outfit">
              Phase Title <span className="text-pink-500">*</span>
            </label>
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0c0c14] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 font-medium"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 outfit">
              Description / Scene Goal
            </label>
            <textarea
              value={description}
              onChange={(e) => onDescriptionChange(e.target.value)}
              placeholder="Outline the scene goals, characters present, or plot beats for this phase..."
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0c0c14] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 min-h-[90px] resize-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 outfit">
              Assign Writer / Collaborator
            </label>
            <select
              value={assignedTo || ""}
              onChange={(e) => onAssignedToChange(e.target.value || null)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0c0c14] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
            >
              <option value="">Unassigned (All Collaborators Can Edit)</option>
              {teamMembers.map((m) => (
                <option key={m.user_id} value={m.user_id}>
                  ✍️ {m.profiles?.username || m.user_id}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 outfit"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !title.trim()}
              className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md transition-all disabled:opacity-50 outfit flex items-center justify-center gap-2"
            >
              {saving ? "Saving..." : "Save Phase Info"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function CreatePhaseModal({
  moduleId,
  projectId,
  teamMembers,
  onClose,
  onSuccess,
}: {
  moduleId: string;
  projectId: string;
  teamMembers: TeamMember[];
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) {
      alert("Phase title is required");
      return;
    }

    setLoading(true);

    const { data: newPhase, error } = await supabase
      .from("phases")
      .insert({
        module_id: moduleId,
        title: title.trim(),
        description: description.trim() || null,
        assigned_to: assignedTo || null,
        content: "",
      })
      .select()
      .single();

    if (error) {
      console.error("❌ Phase creation error:", error);
      alert(`Failed to create phase: ${error.message}`);
      setLoading(false);
      return;
    }

    if (assignedTo && newPhase) {
      await notificationHelpers.phaseAssignment(
        assignedTo,
        title.trim(),
        projectId,
        moduleId,
        newPhase.id
      );
    }

    setLoading(false);
    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-white/10 p-6 sm:p-8 max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6">
          Create New Phase
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
              Phase Title *
            </label>
            <input
              type="text"
              placeholder="e.g., Episode 1, Chapter 1"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-2.5 sm:py-3 text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
              Description
            </label>
            <textarea
              placeholder="Brief description of this phase"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-2.5 sm:py-3 text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 min-h-[80px] resize-none"
            />
          </div>

          {teamMembers.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                Assign Writer (Optional)
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-2.5 sm:py-3 text-sm sm:text-base text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
              >
                <option value="">Unassigned</option>
                {teamMembers.map((member) => {
                  if (!member.profiles) return null;
                  return (
                    <option key={member.user_id} value={member.user_id}>
                      {member.profiles.username}
                    </option>
                  );
                })}
              </select>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 sm:py-3 rounded-xl border border-slate-300 dark:border-white/10 text-sm sm:text-base text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-all font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={loading}
            className="flex-1 px-4 py-2.5 sm:py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base font-semibold shadow-md transition-all disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Phase"}
          </button>
        </div>
      </div>
    </div>
  );
}

