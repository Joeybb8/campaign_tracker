"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import type { CampaignFormData, Campaign } from "@/types";

interface CampaignFormProps {
  campaign?: Campaign;
  onSubmit: (data: CampaignFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function CampaignForm({
  campaign,
  onSubmit,
  onCancel,
  isLoading,
}: CampaignFormProps) {
  const [formData, setFormData] = useState<CampaignFormData>({
    name: campaign?.name || "",
    description: campaign?.description || "",
    startDate: campaign?.startDate
      ? new Date(campaign.startDate)
      : new Date(),
    endDate: campaign?.endDate ? new Date(campaign.endDate) : undefined,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Campaign name is required";
    }

    if (formData.endDate && formData.endDate < formData.startDate) {
      newErrors.endDate = "End date must be after start date";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Campaign Name *"
        placeholder="Summer Tour 2024"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        error={errors.name}
        disabled={isLoading}
      />

      <Textarea
        label="Description"
        placeholder="Describe your campaign..."
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
        rows={3}
        disabled={isLoading}
      />

      <Input
        label="Start Date *"
        type="date"
        value={formData.startDate.toISOString().split("T")[0]}
        onChange={(e) =>
          setFormData({ ...formData, startDate: new Date(e.target.value) })
        }
        error={errors.startDate}
        disabled={isLoading}
      />

      <Input
        label="End Date (Optional)"
        type="date"
        value={
          formData.endDate ? formData.endDate.toISOString().split("T")[0] : ""
        }
        onChange={(e) =>
          setFormData({
            ...formData,
            endDate: e.target.value ? new Date(e.target.value) : undefined,
          })
        }
        error={errors.endDate}
        disabled={isLoading}
      />

      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? "Saving..." : campaign ? "Update Campaign" : "Create Campaign"}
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
