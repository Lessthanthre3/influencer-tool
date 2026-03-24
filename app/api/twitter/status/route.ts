import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET() {
  const session = await getSession();

  if (!session.twitter) {
    return NextResponse.json({ connected: false });
  }

  return NextResponse.json({
    connected: true,
    username: session.twitter.username,
    profileImageUrl: session.twitter.profileImageUrl,
  });
}
