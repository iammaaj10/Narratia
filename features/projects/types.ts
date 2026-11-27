export type Project = {
  id: string;
  title: string;
  description: string | null;
  is_team: boolean;
  owner_id: string;
  is_public: boolean;
  slug: string | null;
  view_count: number;
};

export type ProjectMember = {
  id: string;
  role: string;
  profiles: {
    username: string;
    avatar_url: string | null;
  } | null;
};

export type ProjectModule = {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
};

export type ModuleInfo = {
  id: string;
  title: string;
  description: string | null;
  project_id: string;
};

export type ModulePhase = {
  id: string;
  title: string;
  description: string | null;
  assigned_to: string | null;
  content: string;
  created_at: string;
  profiles: {
    username: string;
    avatar_url: string | null;
  } | null;
};

export type TeamMember = {
  user_id: string;
  profiles: {
    id: string;
    username: string;
    avatar_url: string | null;
  } | null;
};

