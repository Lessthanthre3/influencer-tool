import { NextRequest, NextResponse } from "next/server";
import { getAuthClient } from "@/lib/twitter";
import { getSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:7001";

  const session = await getSession();

  if (
    !code ||
    !state ||
    state !== session.oauthState ||
    !session.oauthCodeVerifier
  ) {
    return NextResponse.redirect(`${appUrl}?error=auth_failed`);
  }

  try {
    const client = getAuthClient();
    const result = await client.loginWithOAuth2({
      code,
      codeVerifier: session.oauthCodeVerifier,
      redirectUri: `${appUrl}/api/twitter/callback`,
    });

    const userClient = result.client;
    const me = await userClient.v2.me({
      "user.fields": ["profile_image_url"],
    });

    session.twitter = {
      accessToken: result.accessToken,
      refreshToken: result.refreshToken!,
      expiresAt: Date.now() + (result.expiresIn ?? 7200) * 1000,
      username: me.data.username,
      profileImageUrl: me.data.profile_image_url || "",
    };
    delete session.oauthState;
    delete session.oauthCodeVerifier;
    await session.save();

    return NextResponse.redirect(appUrl);
  } catch (err) {
    console.error("Twitter OAuth error:", err);
    return NextResponse.redirect(`${appUrl}?error=auth_failed`);
  }
}
