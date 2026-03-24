import { NextResponse } from "next/server";
import { getAuthClient } from "@/lib/twitter";
import { getSession } from "@/lib/session";

export async function GET() {
  const client = getAuthClient();
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:7001";

  const { url, codeVerifier, state } = client.generateOAuth2AuthLink(
    `${appUrl}/api/twitter/callback`,
    {
      scope: ["tweet.read", "tweet.write", "users.read", "offline.access"],
    }
  );

  const session = await getSession();
  session.oauthState = state;
  session.oauthCodeVerifier = codeVerifier;
  await session.save();

  return NextResponse.redirect(url);
}
