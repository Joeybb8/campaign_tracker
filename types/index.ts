// Campaign type definition
export interface Campaign {
  id: string;
  name: string;
  description?: string;
  startDate: number; // Unix timestamp
  endDate?: number; // Unix timestamp (optional)
  createdAt: number;
  userId: string;
}

// Post type definition
export interface Post {
  id: string;
  campaignId: string;
  url: string;
  platform: "instagram";
  views: number;
  likes: number;
  comments: number;
  shares: number;
  postDate: number; // Unix timestamp
  createdAt: number;
}

// Analytics types
export interface CampaignAnalytics {
  totalViews: number;
  totalEngagement: number;
  averageEngagementRate: number;
  totalEngagementRate: number;
  postCount: number;
}

export interface PostWithEngagement extends Post {
  engagementRate: number;
}

// Form types
export interface CampaignFormData {
  name: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
}

export interface PostFormData {
  url: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  postDate: Date;
}
