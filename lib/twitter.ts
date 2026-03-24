import { TwitterApi } from "twitter-api-v2";

export function getAuthClient() {
  return new TwitterApi({
    clientId: process.env.TWITTER_CLIENT_ID!,
    clientSecret: process.env.TWITTER_CLIENT_SECRET!,
  });
}

export function getUserClient(accessToken: string) {
  return new TwitterApi(accessToken);
}

export async function refreshAccessToken(refreshToken: string) {
  const client = getAuthClient();
  const result = await client.refreshOAuth2Token(refreshToken);
  return {
    accessToken: result.accessToken,
    refreshToken: result.refreshToken!,
    expiresAt: Date.now() + (result.expiresIn ?? 7200) * 1000,
  };
}
