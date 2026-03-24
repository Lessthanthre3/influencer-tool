import { NextRequest, NextResponse } from "next/server";
import { getBatch, updateBatch } from "@/lib/blob";
import { analyzePhoto } from "@/lib/ai";

export const maxDuration = 300;

export async function POST(req: NextRequest) {
  const { batchId } = await req.json();

  const batch = await getBatch(batchId);
  if (!batch) {
    return NextResponse.json({ error: "Batch not found" }, { status: 404 });
  }

  const unanalyzed = batch.photos.filter((p) => !p.analysis);

  if (unanalyzed.length === 0) {
    return NextResponse.json({ message: "All photos already analyzed", batch });
  }

  for (const photo of unanalyzed) {
    try {
      photo.analysis = await analyzePhoto(photo.blobUrl);
    } catch (err) {
      console.error(`Failed to analyze ${photo.filename}:`, err);
    }
  }

  batch.photos.sort(
    (a, b) => (b.analysis?.score ?? 0) - (a.analysis?.score ?? 0)
  );

  await updateBatch(batch);

  return NextResponse.json(batch);
}
