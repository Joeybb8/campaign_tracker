"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { PostFormData, Post } from "@/types";
import { isValidInstagramUrl } from "@/lib/utils";

interface PostFormProps {
  post?: Post;
  onSubmit: (data: PostFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function PostForm({ post, onSubmit, onCancel, isLoading }: PostFormProps) {
  const [formData, setFormData] = useState({
    url: post?.url || "",
    views: post?.views !== undefined ? post.views.toString() : "",
    likes: post?.likes !== undefined ? post.likes.toString() : "",
    comments: post?.comments !== undefined ? post.comments.toString() : "",
    shares: post?.shares !== undefined ? post.shares.toString() : "",
    postDate: post?.postDate ? new Date(post.postDate) : new Date(),
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: Record<string, string> = {};

    if (!formData.url.trim()) {
      newErrors.url = "Post URL is required";
    } else if (!isValidInstagramUrl(formData.url)) {
      newErrors.url = "Please enter a valid Instagram post URL";
    }

    const views = parseInt(formData.views) || 0;
    const likes = parseInt(formData.likes) || 0;
    const comments = parseInt(formData.comments) || 0;
    const shares = parseInt(formData.shares) || 0;

    if (views < 0) {
      newErrors.views = "Views must be 0 or greater";
    }

    if (likes < 0) {
      newErrors.likes = "Likes must be 0 or greater";
    }

    if (comments < 0) {
      newErrors.comments = "Comments must be 0 or greater";
    }

    if (shares < 0) {
      newErrors.shares = "Shares must be 0 or greater";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit({
      url: formData.url,
      views,
      likes,
      comments,
      shares,
      postDate: formData.postDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Instagram Post URL *"
        placeholder="https://www.instagram.com/p/..."
        value={formData.url}
        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
        error={errors.url}
        disabled={isLoading}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Views *"
          type="number"
          min="0"
          placeholder="0"
          value={formData.views}
          onChange={(e) =>
            setFormData({ ...formData, views: e.target.value })
          }
          error={errors.views}
          disabled={isLoading}
        />

        <Input
          label="Likes *"
          type="number"
          min="0"
          placeholder="0"
          value={formData.likes}
          onChange={(e) =>
            setFormData({ ...formData, likes: e.target.value })
          }
          error={errors.likes}
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Comments *"
          type="number"
          min="0"
          placeholder="0"
          value={formData.comments}
          onChange={(e) =>
            setFormData({
              ...formData,
              comments: e.target.value,
            })
          }
          error={errors.comments}
          disabled={isLoading}
        />

        <Input
          label="Shares *"
          type="number"
          min="0"
          placeholder="0"
          value={formData.shares}
          onChange={(e) =>
            setFormData({ ...formData, shares: e.target.value })
          }
          error={errors.shares}
          disabled={isLoading}
        />
      </div>

      <Input
        label="Post Date *"
        type="date"
        value={formData.postDate.toISOString().split("T")[0]}
        onChange={(e) =>
          setFormData({ ...formData, postDate: new Date(e.target.value) })
        }
        error={errors.postDate}
        disabled={isLoading}
      />

      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? "Saving..." : post ? "Update Post" : "Add Post"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
