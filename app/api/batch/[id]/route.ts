import { NextRequest, NextResponse } from "next/server";
import { getBatch, updateBatch } from "@/lib/blob";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const batch = await getBatch(id);
  if (!batch)
    return NextResponse.json({ error: "Batch not found" }, { status: 404 });
  return NextResponse.json(batch);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const batch = await getBatch(id);
  if (!batch)
    return NextResponse.json({ error: "Batch not found" }, { status: 404 });

  const updates = await req.json();

  if (updates.photoId && updates.selectedCaption !== undefined) {
    const photo = batch.photos.find((p) => p.id === updates.photoId);
    if (photo) photo.selectedCaption = updates.selectedCaption;
  }

  if (updates.photoId && updates.remove) {
    batch.photos = batch.photos.filter((p) => p.id !== updates.photoId);
  }

  await updateBatch(batch);
  return NextResponse.json(batch);
}
