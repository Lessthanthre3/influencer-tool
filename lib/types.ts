import { z } from "zod";

export const PhotoAnalysisSchema = z.object({
  score: z.number().min(1).max(10),
  verdict: z.string(),
  editSuggestions: z.array(z.string()),
  captions: z.object({
    casual: z.string(),
    professional: z.string(),
    witty: z.string(),
  }),
  hashtags: z.array(z.string()),
  bestTime: z.string(),
});

export type PhotoAnalysis = z.infer<typeof PhotoAnalysisSchema>;

export interface Photo {
  id: string;
  blobUrl: string;
  filename: string;
  analysis: PhotoAnalysis | null;
  selectedCaption: string | null;
  posted: boolean;
  postedAt: string | null;
  tweetId: string | null;
}

export interface Batch {
  batchId: string;
  createdAt: string;
  photos: Photo[];
}

export interface TwitterSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  username: string;
  profileImageUrl: string;
}
