"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PhotoCard } from "./photo-card";
import type { Photo } from "@/lib/types";

type Filter = "all" | "post" | "maybe" | "skip";

interface PhotoGridProps {
  photos: Photo[];
  onSelect: (photo: Photo) => void;
}

export function PhotoGrid({ photos, onSelect }: PhotoGridProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = photos.filter((p) => {
    if (!p.analysis) return filter === "all";
    if (filter === "post") return p.analysis.score >= 8;
    if (filter === "maybe") return p.analysis.score >= 5 && p.analysis.score < 8;
    if (filter === "skip") return p.analysis.score < 5;
    return true;
  });

  const counts = {
    all: photos.length,
    post: photos.filter((p) => p.analysis && p.analysis.score >= 8).length,
    maybe: photos.filter(
      (p) => p.analysis && p.analysis.score >= 5 && p.analysis.score < 8
    ).length,
    skip: photos.filter((p) => p.analysis && p.analysis.score < 5).length,
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {(["all", "post", "maybe", "skip"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(f)}
          >
            {f === "all"
              ? "All"
              : f === "post"
              ? "Post It"
              : f === "maybe"
              ? "Could Work"
              : "Skip"}{" "}
            ({counts[f]})
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            onClick={() => onSelect(photo)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No photos match this filter
        </div>
      )}
    </div>
  );
}
