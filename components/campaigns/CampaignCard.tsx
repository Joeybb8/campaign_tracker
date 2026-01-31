import Link from "next/link";
import type { Campaign } from "@/types";
import { formatDateRange } from "@/lib/utils";
import { formatNumber, formatPercentage } from "@/lib/analytics";

interface CampaignCardProps {
  campaign: Campaign;
  totalViews: number;
  totalEngagementRate: number;
  postCount: number;
}

export function CampaignCard({
  campaign,
  totalViews,
  totalEngagementRate,
  postCount,
}: CampaignCardProps) {
  return (
    <Link href={`/dashboard/campaigns/${campaign.id}`}>
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {campaign.name}
            </h3>
            <p className="text-sm text-gray-500">
              {formatDateRange(campaign.startDate, campaign.endDate)}
            </p>
          </div>
          <div className="flex items-center text-gray-400">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>

        {campaign.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {campaign.description}
          </p>
        )}

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 mb-1">Posts</p>
            <p className="text-lg font-semibold text-gray-900">{postCount}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Views</p>
            <p className="text-lg font-semibold text-gray-900">
              {formatNumber(totalViews)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Engagement</p>
            <p className="text-lg font-semibold text-gray-900">
              {formatPercentage(totalEngagementRate)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
