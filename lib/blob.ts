import { put, list } from "@vercel/blob";
import type { Batch } from "./types";

const BATCH_PREFIX = "batches/";

export async function createBatch(batch: Batch): Promise<void> {
  await put(`${BATCH_PREFIX}${batch.batchId}.json`, JSON.stringify(batch), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
  });
}

export async function getBatch(batchId: string): Promise<Batch | null> {
  try {
    const blobList = await list({ prefix: `${BATCH_PREFIX}${batchId}.json` });
    if (blobList.blobs.length === 0) return null;
    const res = await fetch(blobList.blobs[0].url);
    return res.json();
  } catch {
    return null;
  }
}

export async function updateBatch(batch: Batch): Promise<void> {
  await createBatch(batch);
}

export async function listBatches(): Promise<
  { batchId: string; createdAt: string; photoCount: number }[]
> {
  const blobList = await list({ prefix: BATCH_PREFIX });
  const batches = await Promise.all(
    blobList.blobs
      .filter((b) => b.pathname.endsWith(".json"))
      .map(async (b) => {
        const res = await fetch(b.url);
        const data: Batch = await res.json();
        return {
          batchId: data.batchId,
          createdAt: data.createdAt,
          photoCount: data.photos.length,
        };
      })
  );
  return batches.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
