import { type ClassValue, clsx } from "clsx";

/**
 * Merge class names (utility for Tailwind)
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format a date for display
 */
export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Format a date range for display
 */
export function formatDateRange(startDate: number, endDate?: number): string {
  const start = formatDate(startDate);
  if (!endDate) {
    return `${start} - Ongoing`;
  }
  const end = formatDate(endDate);
  return `${start} - ${end}`;
}

/**
 * Get Instagram post ID from URL
 */
export function getInstagramPostId(url: string): string | null {
  const match = url.match(/instagram\.com\/(?:[^/]+\/)?(p|reel)\/([^/?]+)/);
  return match ? match[2] : null;
}

/**
 * Validate Instagram URL
 */
export function isValidInstagramUrl(url: string): boolean {
  return /instagram\.com\/(?:[^/]+\/)?(p|reel)\/[^/?]+/.test(url);
}
