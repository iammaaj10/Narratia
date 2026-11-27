"use client";

import { Camera, Loader2 } from "lucide-react";
import type { CreatorProfile } from "@/lib/social/socialClient";
import type { EditProfileForm } from "../types";

interface EditProfileModalProps {
  isOpen: boolean;
  isLight: boolean;
  creator: CreatorProfile;
  editForm: EditProfileForm;
  updatingProfile: boolean;
  uploadingProfilePhoto: boolean;
  onFormChange: (form: EditProfileForm) => void;
  onPhotoClick: () => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function EditProfileModal({
  isOpen,
  isLight,
  creator,
  editForm,
  updatingProfile,
  uploadingProfilePhoto,
  onFormChange,
  onPhotoClick,
  onClose,
  onSubmit,
}: EditProfileModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className={`w-full max-w-lg rounded-3xl p-6 sm:p-8 border shadow-2xl ${
          isLight ? "bg-white border-slate-200 text-slate-900" : "bg-[#0c0d12] border-white/10 text-white"
        }`}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/10 mb-6">
          <h2 className="text-xl font-bold outfit">Edit Author Profile</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-sm">
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 text-xs">
          {/* Profile Photo Upload Field */}
          <div className="p-3 rounded-2xl border border-indigo-500/20 bg-indigo-500/[0.04] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {creator.avatar_url ? (
                <img
                  src={creator.avatar_url}
                  className="w-12 h-12 rounded-xl object-cover border border-white/10"
                  alt="Profile preview"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-purple-600/20 text-purple-300 flex items-center justify-center font-bold text-sm">
                  {creator.username.substring(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                <div className="font-bold text-xs outfit">Profile Picture</div>
                <div className="text-[11px] text-slate-400">JPG, PNG, WebP up to 4MB</div>
              </div>
            </div>

            <button
              type="button"
              onClick={onPhotoClick}
              disabled={uploadingProfilePhoto}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer disabled:opacity-50"
            >
              {uploadingProfilePhoto ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Camera className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                </>
              )}
            </button>
          </div>

          <div>
            <label className="block font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Author Bio
            </label>
            <textarea
              rows={3}
              value={editForm.bio}
              onChange={(e) => onFormChange({ ...editForm, bio: e.target.value })}
              placeholder="Tell readers about your stories, writing genres, and lore universe..."
              className={`w-full px-4 py-2.5 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                isLight ? "bg-slate-50 border-slate-200 text-slate-900" : "bg-white/[0.03] border-white/10 text-white"
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Twitter / X Handle
              </label>
              <input
                type="text"
                value={editForm.twitter_handle}
                onChange={(e) => onFormChange({ ...editForm, twitter_handle: e.target.value })}
                placeholder="@username"
                className={`w-full px-3 py-2 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isLight ? "bg-slate-50 border-slate-200 text-slate-900" : "bg-white/[0.03] border-white/10 text-white"
                }`}
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Discord Tag
              </label>
              <input
                type="text"
                value={editForm.discord_handle}
                onChange={(e) => onFormChange({ ...editForm, discord_handle: e.target.value })}
                placeholder="username#0000"
                className={`w-full px-3 py-2 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isLight ? "bg-slate-50 border-slate-200 text-slate-900" : "bg-white/[0.03] border-white/10 text-white"
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Personal Website URL
            </label>
            <input
              type="url"
              value={editForm.website_url}
              onChange={(e) => onFormChange({ ...editForm, website_url: e.target.value })}
              placeholder="https://yourwebsite.com"
              className={`w-full px-4 py-2.5 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                isLight ? "bg-slate-50 border-slate-200 text-slate-900" : "bg-white/[0.03] border-white/10 text-white"
              }`}
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <input
              type="checkbox"
              id="collabToggle"
              checked={editForm.open_for_collaboration}
              onChange={(e) =>
                onFormChange({ ...editForm, open_for_collaboration: e.target.checked })
              }
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <label
              htmlFor="collabToggle"
              className={`font-semibold cursor-pointer ${isLight ? "text-slate-700" : "text-slate-300"}`}
            >
              Open for Collaboration Requests
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updatingProfile}
              className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-500/20"
            >
              {updatingProfile ? "Saving..." : "Save Profile Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

