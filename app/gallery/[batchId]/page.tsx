"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PhotoGrid } from "@/components/photo-grid";
import { PhotoDetail } from "@/components/photo-detail";
import type { Batch, Photo } from "@/lib/types";

export default function GalleryPage() {
  const { batchId } = useParams<{ batchId: string }>();
  const [batch, setBatch] = useState<Batch | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [twitterConnected, setTwitterConnected] = useState(false);
  const [posting, setPosting] = useState(false);

  const fetchBatch = useCallback(async () => {
    const res = await fetch(`/api/batch/${batchId}`);
    if (res.ok) {
      const data: Batch = await res.json();
      setBatch(data);

      // Auto-analyze if photos haven't been analyzed yet
      const hasUnanalyzed = data.photos.some((p) => !p.analysis);
      if (hasUnanalyzed) {
        setAnalyzing(true);
        try {
          const analyzeRes = await fetch("/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ batchId }),
          });
          if (analyzeRes.ok) {
            const updated: Batch = await analyzeRes.json();
            setBatch(updated);
          }
        } finally {
          setAnalyzing(false);
        }
      }
    }
    setLoading(false);
  }, [batchId]);

  useEffect(() => {
    fetchBatch();
    fetch("/api/twitter/status")
      .then((r) => r.json())
      .then((s) => setTwitterConnected(s.connected))
      .catch(() => {});
  }, [fetchBatch]);

  const updateCaption = async (photoId: string, caption: string) => {
    await fetch(`/api/batch/${batchId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photoId, selectedCaption: caption }),
    });
    setBatch((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        photos: prev.photos.map((p) =>
          p.id === photoId ? { ...p, selectedCaption: caption } : p
        ),
      };
    });
  };

  const postToTwitter = async (photoId: string) => {
    setPosting(true);
    try {
      const res = await fetch("/api/twitter/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ batchId, photoId }),
      });
      if (res.ok) {
        const data = await res.json();
        const now = new Date().toISOString();
        setBatch((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            photos: prev.photos.map((p) =>
              p.id === photoId
                ? { ...p, posted: true, postedAt: now, tweetId: data.tweetId }
                : p
            ),
          };
        });
        setSelectedPhoto((prev) =>
          prev?.id === photoId
            ? { ...prev, posted: true, postedAt: now, tweetId: data.tweetId }
            : prev
        );
      } else {
        const err = await res.json();
        alert(err.error || "Failed to post");
      }
    } finally {
      setPosting(false);
    }
  };

  const removePhoto = async (photoId: string) => {
    await fetch(`/api/batch/${batchId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photoId, remove: true }),
    });
    setBatch((prev) => {
      if (!prev) return prev;
      return { ...prev, photos: prev.photos.filter((p) => p.id !== photoId) };
    });
    setSelectedPhoto(null);
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-muted-foreground">Loading...</div>
    );
  }
  if (!batch) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Batch not found
      </div>
    );
  }

  const hasUnanalyzed = batch.photos.some((p) => !p.analysis);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Your Photos</h1>
          <p className="text-sm text-muted-foreground">
            {batch.photos.length} photos
            {analyzing && " — analyzing..."}
          </p>
        </div>
        {hasUnanalyzed && !analyzing && (
          <Button
            onClick={() => {
              setAnalyzing(true);
              fetch("/api/analyze", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ batchId }),
              })
                .then((r) => r.json())
                .then((data) => setBatch(data))
                .finally(() => setAnalyzing(false));
            }}
          >
            Analyze Photos
          </Button>
        )}
        {analyzing && (
          <div className="text-sm text-muted-foreground animate-pulse">
            AI is analyzing your photos...
          </div>
        )}
      </div>

      <PhotoGrid photos={batch.photos} onSelect={setSelectedPhoto} />

      <PhotoDetail
        photo={selectedPhoto}
        open={!!selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
        onUpdate={updateCaption}
        onPost={postToTwitter}
        onRemove={removePhoto}
        twitterConnected={twitterConnected}
        posting={posting}
      />
    </div>
  );
}
