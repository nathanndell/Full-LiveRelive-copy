export interface SetlistItem {
  song: string;
  rating: number;
  notes: string;
  is_encore: boolean;
}

export interface Gig {
  id: string;
  user_id: string;
  artist_name: string;
  event_date: string;
  venue: string | null;
  city: string | null;
  setlist: SetlistItem[];
  notes: string | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
  media_items?: MediaItem[];
}

export interface MediaItem {
  id: string;
  gig_id: string;
  user_id: string;
  url: string;
  type: 'photo' | 'video';
  display_order: number;
  caption: string | null;
  tags: string[];
  created_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  username: string | null;
  avatar_url: string | null;
  theme_preference: 'light' | 'dark';
  has_completed_onboarding: boolean;
  created_at: string;
  updated_at: string;
}

export interface BucketListItem {
  id: string;
  user_id: string;
  artist_name: string;
  notes: string | null;
  desired_date: string | null;
  created_at: string;
}
