import type { Post, CampaignAnalytics, PostWithEngagement } from "@/types";

/**
 * Calculate engagement rate for a single post
 * Formula: (likes + comments + shares) / views × 100
 */
export function calculateEngagementRate(post: Post): number {
  if (post.views === 0) return 0;
  
  const totalEngagement = post.likes + post.comments + post.shares;
  return (totalEngagement / post.views) * 100;
}

/**
 * Add engagement rate to a post
 */
export function enrichPostWithEngagement(post: Post): PostWithEngagement {
  return {
    ...post,
    engagementRate: calculateEngagementRate(post),
  };
}

/**
 * Calculate analytics for a campaign based on its posts
 */
export function calculateCampaignAnalytics(posts: Post[]): CampaignAnalytics {
  if (posts.length === 0) {
    return {
      totalViews: 0,
      totalEngagement: 0,
      averageEngagementRate: 0,
      totalEngagementRate: 0,
      postCount: 0,
    };
  }

  // Calculate totals
  const totalViews = posts.reduce((sum, post) => sum + post.views, 0);
  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = posts.reduce((sum, post) => sum + post.comments, 0);
  const totalShares = posts.reduce((sum, post) => sum + post.shares, 0);
  const totalEngagement = totalLikes + totalComments + totalShares;

  // Calculate total engagement rate
  const totalEngagementRate = totalViews > 0 
    ? (totalEngagement / totalViews) * 100 
    : 0;

  // Calculate average engagement rate (mean of individual post rates)
  const postEngagementRates = posts.map(calculateEngagementRate);
  const averageEngagementRate = 
    postEngagementRates.reduce((sum, rate) => sum + rate, 0) / posts.length;

  return {
    totalViews,
    totalEngagement,
    averageEngagementRate,
    totalEngagementRate,
    postCount: posts.length,
  };
}

/**
 * Format number for display (e.g., 1234 -> 1.2K, 1234567 -> 1.2M)
 */
export function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + "M";
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1) + "K";
  }
  return num.toString();
}

/**
 * Format percentage for display
 */
export function formatPercentage(num: number): string {
  return num.toFixed(2) + "%";
}
