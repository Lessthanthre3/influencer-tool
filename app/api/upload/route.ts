import { put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import { createBatch } from "@/lib/blob";
import type { Batch, Photo } from "@/lib/types";

const MAX_FILES = 50;
const MAX_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const files = formData.getAll("files") as File[];

  if (files.length === 0) {
    return NextResponse.json({ error: "No files provided" }, { status: 400 });
  }
  if (files.length > MAX_FILES) {
    return NextResponse.json(
      { error: `Max ${MAX_FILES} files per batch` },
      { status: 400 }
    );
  }

  const batchId = uuid();
  const photos: Photo[] = [];

  for (const file of files) {
    if (!ALLOWED_TYPES.includes(file.type)) continue;
    if (file.size > MAX_SIZE) continue;

    const photoId = uuid();
    const blob = await put(
      `photos/${batchId}/${photoId}-${file.name}`,
      file,
      { access: "public", contentType: file.type }
    );

    photos.push({
      id: photoId,
      blobUrl: blob.url,
      filename: file.name,
      analysis: null,
      selectedCaption: null,
      posted: false,
      postedAt: null,
      tweetId: null,
    });
  }

  if (photos.length === 0) {
    return NextResponse.json(
      { error: "No valid images found" },
      { status: 400 }
    );
  }

  const batch: Batch = {
    batchId,
    createdAt: new Date().toISOString(),
    photos,
  };

  await createBatch(batch);

  return NextResponse.json({ batchId, photoCount: photos.length });
}
