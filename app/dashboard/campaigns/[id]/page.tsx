"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { db, id } from "@/lib/instantdb";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { CampaignAnalyticsDisplay } from "@/components/campaigns/CampaignAnalytics";
import { CampaignForm } from "@/components/campaigns/CampaignForm";
import { PostTable } from "@/components/posts/PostTable";
import { calculateCampaignAnalytics } from "@/lib/analytics";
import { formatDateRange } from "@/lib/utils";
import type { Campaign, Post, CampaignFormData, PostFormData } from "@/types";

export default function CampaignDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { user } = db.useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Query campaign and its posts
  const { isLoading, error, data } = db.useQuery({
    campaigns: {
      $: {
        where: {
          id: params.id,
        },
      },
    },
    posts: {
      $: {
        where: {
          campaignId: params.id,
        },
      },
    },
  } as any);

  const campaign = (data as any)?.campaigns?.[0] as Campaign | undefined;
  const posts = ((data as any)?.posts || []) as Post[];

  const handleEditCampaign = (formData: CampaignFormData) => {
    if (!campaign) return;

    (db.transact as any)([
      (db.tx as any).campaigns[campaign.id].update({
        name: formData.name,
        description: formData.description || "",
        startDate: formData.startDate.getTime(),
        endDate: formData.endDate?.getTime(),
      }),
    ]);

    setIsEditModalOpen(false);
  };

  const handleDeleteCampaign = () => {
    if (!campaign) return;

    // Delete all posts first
    const deletePosts = posts.map((post) => (db.tx as any).posts[post.id].delete());
    
    // Then delete the campaign
    (db.transact as any)([...deletePosts, (db.tx as any).campaigns[campaign.id].delete()]);

    router.push("/dashboard");
  };

  const handleAddPost = (formData: PostFormData) => {
    (db.transact as any)([
      (db.tx as any).posts[id()].update({
        campaignId: params.id,
        url: formData.url,
        platform: "instagram",
        views: formData.views,
        likes: formData.likes,
        comments: formData.comments,
        shares: formData.shares,
        postDate: formData.postDate.getTime(),
        createdAt: Date.now(),
      }),
    ]);
  };

  const handleEditPost = (postId: string, formData: PostFormData) => {
    (db.transact as any)([
      (db.tx as any).posts[postId].update({
        url: formData.url,
        views: formData.views,
        likes: formData.likes,
        comments: formData.comments,
        shares: formData.shares,
        postDate: formData.postDate.getTime(),
      }),
    ]);
  };

  const handleDeletePost = (postId: string) => {
    (db.transact as any)([(db.tx as any).posts[postId].delete()]);
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading campaign...</p>
      </div>
    );
  }

  if (error || !campaign) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">
          {error?.message || "Campaign not found"}
        </p>
        <Button onClick={() => router.push("/dashboard")} className="mt-4">
          Back to Dashboard
        </Button>
      </div>
    );
  }

  // Check if user owns this campaign
  if (campaign.userId !== user?.id) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">You don't have access to this campaign</p>
        <Button onClick={() => router.push("/dashboard")} className="mt-4">
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const analytics = calculateCampaignAnalytics(posts);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => router.push("/dashboard")}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">
              {campaign.name}
            </h1>
            <p className="text-gray-600 mt-1">
              {formatDateRange(campaign.startDate, campaign.endDate)}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsEditModalOpen(true)}
            >
              Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setIsDeleteModalOpen(true)}
            >
              Delete
            </Button>
          </div>
        </div>

        {campaign.description && (
          <p className="text-gray-700">{campaign.description}</p>
        )}
      </div>

      {/* Analytics */}
      <CampaignAnalyticsDisplay analytics={analytics} />

      {/* Posts */}
      <PostTable
        posts={posts}
        onAddPost={handleAddPost}
        onEditPost={handleEditPost}
        onDeletePost={handleDeletePost}
      />

      {/* Edit Campaign Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Campaign"
      >
        <CampaignForm
          campaign={campaign}
          onSubmit={handleEditCampaign}
          onCancel={() => setIsEditModalOpen(false)}
        />
      </Modal>

      {/* Delete Campaign Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Campaign"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete this campaign? This will also delete
            all associated posts. This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button
              variant="danger"
              onClick={handleDeleteCampaign}
              className="flex-1"
            >
              Delete Campaign
            </Button>
            <Button
              variant="secondary"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
