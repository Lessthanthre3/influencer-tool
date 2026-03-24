import { generateText, Output } from "ai";
import { PhotoAnalysisSchema, type PhotoAnalysis } from "./types";

export async function analyzePhoto(
  imageUrl: string
): Promise<PhotoAnalysis> {
  const { output } = await generateText({
    model: "openai/gpt-5.4",
    output: Output.object({ schema: PhotoAnalysisSchema }),
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            image: new URL(imageUrl),
          },
          {
            type: "text",
            text: `You are an expert social media content strategist specializing in Twitter/X.

Analyze this photo for an influencer who wants to maximize engagement on Twitter.

Return a JSON object with:
- score (1 to 10): Overall "should you post this?" rating. 8+ is great content, 5 to 7 is decent, below 5 skip it.
- verdict: One sentence explaining the score (what makes it good or bad).
- editSuggestions: Array of specific, actionable edit suggestions in plain English. If the photo is great as-is, return an empty array. Examples: "Crop tighter on the subject", "The background is cluttered", "Slightly overexposed — lower the brightness".
- captions: Three Twitter caption options (max 280 chars each):
  - casual: Conversational, relatable, first-person
  - professional: Clean, brand-friendly, polished
  - witty: Personality-driven, clever, engagement bait
- hashtags: 3 to 5 relevant hashtags (include the #)
- bestTime: Best time to post this type of content on Twitter (e.g., "Tuesday 9-11am", "Weekday evenings 6-8pm")

Be honest about quality. Not every photo is worth posting.`,
          },
        ],
      },
    ],
  });

  return output;
}
