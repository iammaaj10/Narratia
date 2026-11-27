export interface StoryCard {
  id: string;
  title: string;
  slug: string | null;
  description: string | null;
  genre: string | null;
  is_public: boolean;
  view_count: number;
  like_count: number;
  created_at: string;
}

export interface EditProfileForm {
  bio: string;
  twitter_handle: string;
  discord_handle: string;
  website_url: string;
  open_for_collaboration: boolean;
}

