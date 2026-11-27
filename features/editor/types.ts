export type Phase = {
  id: string;
  title: string;
  description: string | null;
  content: string;
  assigned_to: string | null;
  module_id: string;
  updated_at: string;
};

export type Module = {
  title: string;
  project_id: string;
};

export type SaveStatus = "idle" | "saving" | "saved" | "error";

export type PhaseSummary = {
  id: string;
  title: string;
};

