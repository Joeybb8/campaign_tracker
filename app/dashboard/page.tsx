"use client";

import { useState } from "react";
import { db, id } from "@/lib/instantdb";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { CampaignCard } from "@/components/campaigns/CampaignCard";
import { CampaignForm } from "@/components/campaigns/CampaignForm";
import { calculateCampaignAnalytics } from "@/lib/analytics";
import type { CampaignFormData, Campaign, Post } from "@/types";

export default function DashboardPage() {
  const { user } = db.useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Query campaigns and posts
  const { isLoading, error, data } = db.useQuery({
    campaigns: {
      $: {
        where: {
          userId: user?.id,
        },
      },
    },
    posts: {},
  } as any);

  const campaigns = ((data as any)?.campaigns || []) as Campaign[];
  const posts = ((data as any)?.posts || []) as Post[];

  const handleCreateCampaign = (formData: CampaignFormData) => {
    if (!user) return;

    (db.transact as any)([
      (db.tx as any).campaigns[id()]
        .update({
          name: formData.name,
          description: formData.description || "",
          startDate: formData.startDate.getTime(),
          endDate: formData.endDate?.getTime(),
          createdAt: Date.now(),
          userId: user.id,
        })
    ]);

    setIsModalOpen(false);
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading campaigns...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Error loading campaigns: {error.message}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Campaigns</h1>
          <p className="text-gray-600 mt-1">
            Track and analyze your campaign performance
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          New Campaign
        </Button>
      </div>

      {campaigns.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <svg
            className="w-16 h-16 text-gray-400 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No campaigns yet
          </h3>
          <p className="text-gray-600 mb-6">
            Get started by creating your first campaign
          </p>
          <Button onClick={() => setIsModalOpen(true)}>
            Create Your First Campaign
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => {
            const campaignPosts = posts.filter(
              (post) => post.campaignId === campaign.id
            );
            const analytics = calculateCampaignAnalytics(campaignPosts);

            return (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                totalViews={analytics.totalViews}
                totalEngagementRate={analytics.totalEngagementRate}
                postCount={analytics.postCount}
              />
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Campaign"
      >
        <CampaignForm
          onSubmit={handleCreateCampaign}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
