"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function UploadZone() {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const uploadFiles = useCallback(
    async (files: FileList | File[]) => {
      const fileArray = Array.from(files).filter((f) =>
        ["image/jpeg", "image/png", "image/webp"].includes(f.type)
      );

      if (fileArray.length === 0) return;
      if (fileArray.length > 50) {
        alert("Max 50 photos per batch");
        return;
      }

      setUploading(true);

      const formData = new FormData();
      fileArray.forEach((f) => formData.append("files", f));

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();

        if (!res.ok) {
          alert(data.error || "Upload failed");
          return;
        }

        router.push(`/gallery/${data.batchId}`);
      } catch {
        alert("Upload failed — check your connection");
      } finally {
        setUploading(false);
      }
    },
    [router]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      if (e.dataTransfer.files) uploadFiles(e.dataTransfer.files);
    },
    [uploadFiles]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) uploadFiles(e.target.files);
    },
    [uploadFiles]
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => document.getElementById("file-input")?.click()}
      className={`
        relative overflow-hidden rounded-2xl border-2 border-dashed p-12 sm:p-16 text-center transition-all cursor-pointer
        ${
          dragOver
            ? "border-blue-500 bg-blue-500/5 scale-[1.01]"
            : "border-muted-foreground/20 hover:border-muted-foreground/40 hover:bg-muted/30"
        }
        ${uploading ? "pointer-events-none opacity-50" : ""}
      `}
    >
      {/* Subtle gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-violet-500/5 pointer-events-none" />

      <input
        id="file-input"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileSelect}
      />

      <div className="relative">
        {uploading ? (
          <div className="space-y-3">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="text-lg font-medium">Uploading...</div>
            <div className="text-sm text-muted-foreground">
              Processing your photos
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-muted/50 flex items-center justify-center text-3xl">
              📸
            </div>
            <div>
              <div className="text-lg font-semibold mb-1">
                Drop your photos here
              </div>
              <div className="text-sm text-muted-foreground">
                JPG, PNG, WebP · up to 10MB each · max 50 photos
              </div>
            </div>
            <Button variant="outline" className="mt-2">
              Select Photos
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
