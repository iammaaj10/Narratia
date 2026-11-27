"use client";

import { AlertTriangle } from "lucide-react";
import type { TeamMemberRecord } from "../hooks/useTeamManagement";

interface TransferOwnershipModalProps {
  isOpen: boolean;
  members: TeamMemberRecord[];
  transferTo: string;
  onTransferToChange: (val: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export default function TransferOwnershipModal({
  isOpen,
  members,
  transferTo,
  onTransferToChange,
  onClose,
  onConfirm,
}: TransferOwnershipModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl border border-white/10 p-8 max-w-md w-full">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-orange-400" />
          <h3 className="text-2xl font-bold text-white">Transfer Ownership</h3>
        </div>

        <div className="space-y-4 mb-6">
          <p className="text-gray-300">
            Transfer project ownership to another team member. You will become an editor.
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">New Owner</label>
            <select
              value={transferTo}
              onChange={(e) => onTransferToChange(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
            >
              <option value="">Select member...</option>
              {members
                .filter((m) => m.status === "accepted" && m.role !== "owner" && m.user_id)
                .map((m) => (
                  <option key={m.id} value={m.user_id!}>
                    {m.profiles?.username || m.invited_email}
                  </option>
                ))}
            </select>
          </div>

          <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
            <p className="text-sm text-orange-300">
              ⚠️ Warning: This action cannot be undone. The new owner will have full control of the project.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={!transferTo}
            className="flex-1 px-4 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all disabled:opacity-50"
          >
            Transfer
          </button>
        </div>
      </div>
    </div>
  );
}

