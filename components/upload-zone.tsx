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
        border-2 border-dashed rounded-xl p-16 text-center transition-colors cursor-pointer
        ${
          dragOver
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/25 hover:border-muted-foreground/50"
        }
        ${uploading ? "pointer-events-none opacity-50" : ""}
      `}
    >
      <input
        id="file-input"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileSelect}
      />

      {uploading ? (
        <div>
          <div className="text-lg font-medium mb-2">Uploading...</div>
          <div className="text-sm text-muted-foreground">
            Processing your photos
          </div>
        </div>
      ) : (
        <div>
          <div className="text-4xl mb-4">📸</div>
          <div className="text-lg font-medium mb-2">
            Drop your photos here
          </div>
          <div className="text-sm text-muted-foreground mb-4">
            or click to browse — JPG, PNG, WebP up to 10MB each (max 50)
          </div>
          <Button variant="outline">Select Photos</Button>
        </div>
      )}
    </div>
  );
}
