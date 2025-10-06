// Represents a single social media link
export interface SocialMediaLink {
  id?: number;
  platform: string;
  url: string;
}

// Represents a single team member
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  profile_image: string;
  social_media_links: SocialMediaLink[];
  'created-at'?: string;
  'updated-at'?: string;
}

export interface TeamMemberRequest {
  name: string;
  role: string;
  bio: string;
  profile_image: string;
  social_media_links: SocialMediaLink[];
}

// Represents the pagination/meta object
export interface TeamMembersMeta {
  total: number;
  page: number;
  last_page: number;
}

// Represents the API response
export interface TeamMembersResponse {
  status: string; 
  data: TeamMember[];
  meta: TeamMembersMeta;
}
