import { getIronSession, IronSession } from "iron-session";
import { cookies } from "next/headers";
import type { TwitterSession } from "./types";

export interface SessionData {
  twitter?: TwitterSession;
  oauthState?: string;
  oauthCodeVerifier?: string;
}

export async function getSession(): Promise<IronSession<SessionData>> {
  const cookieStore = await cookies();
  return getIronSession<SessionData>(cookieStore, {
    password: process.env.SESSION_SECRET!,
    cookieName: "influencer-tool-session",
    cookieOptions: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      sameSite: "lax" as const,
    },
  });
}
