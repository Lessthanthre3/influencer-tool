import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { getUserClient, refreshAccessToken } from "@/lib/twitter";
import { getBatch, updateBatch } from "@/lib/blob";

export async function POST(req: NextRequest) {
  const session = await getSession();

  if (!session.twitter) {
    return NextResponse.json(
      { error: "Twitter not connected" },
      { status: 401 }
    );
  }

  // Refresh token if expired
  if (Date.now() > session.twitter.expiresAt) {
    try {
      const refreshed = await refreshAccessToken(session.twitter.refreshToken);
      session.twitter.accessToken = refreshed.accessToken;
      session.twitter.refreshToken = refreshed.refreshToken;
      session.twitter.expiresAt = refreshed.expiresAt;
      await session.save();
    } catch {
      delete session.twitter;
      await session.save();
      return NextResponse.json(
        { error: "Twitter session expired — please reconnect" },
        { status: 401 }
      );
    }
  }

  const { batchId, photoId } = await req.json();

  const batch = await getBatch(batchId);
  if (!batch)
    return NextResponse.json({ error: "Batch not found" }, { status: 404 });

  const photo = batch.photos.find((p) => p.id === photoId);
  if (!photo)
    return NextResponse.json({ error: "Photo not found" }, { status: 404 });
  if (!photo.selectedCaption)
    return NextResponse.json(
      { error: "No caption selected" },
      { status: 400 }
    );
  if (photo.posted)
    return NextResponse.json({ error: "Already posted" }, { status: 400 });

  try {
    const client = getUserClient(session.twitter.accessToken);

    // Download image from Vercel Blob
    const imageRes = await fetch(photo.blobUrl);
    const imageBuffer = Buffer.from(await imageRes.arrayBuffer());

    // Upload media via v1.1 (twitter-api-v2 handles this)
    const mediaId = await client.v1.uploadMedia(imageBuffer, {
      mimeType: imageRes.headers.get("content-type") || "image/jpeg",
    });

    // Create tweet with media
    const tweet = await client.v2.tweet({
      text: photo.selectedCaption,
      media: { media_ids: [mediaId] },
    });

    // Update batch
    photo.posted = true;
    photo.postedAt = new Date().toISOString();
    photo.tweetId = tweet.data.id;
    await updateBatch(batch);

    return NextResponse.json({
      tweetId: tweet.data.id,
      url: `https://twitter.com/i/status/${tweet.data.id}`,
    });
  } catch (err: unknown) {
    console.error("Twitter post error:", err);
    const message =
      err instanceof Error ? err.message : "Failed to post to Twitter";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
