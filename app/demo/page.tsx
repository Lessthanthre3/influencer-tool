"use client";

import { useState } from "react";
import { PhotoGrid } from "@/components/photo-grid";
import { PhotoDetail } from "@/components/photo-detail";
import type { Batch, Photo } from "@/lib/types";

const DEMO_BATCH: Batch = {
  batchId: "demo",
  createdAt: new Date().toISOString(),
  photos: [
    {
      id: "1",
      blobUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
      filename: "portrait-golden-hour.jpg",
      analysis: {
        score: 9,
        verdict: "Stunning golden hour portrait — sharp focus, beautiful warm tones, great eye contact",
        editSuggestions: [],
        captions: {
          casual: "Golden hour hits different when the vibes are right",
          professional: "Embracing the warmth of natural light — there's nothing quite like the golden hour",
          witty: "The sun did all the work, I just showed up and looked pretty",
        },
        hashtags: ["#goldenhour", "#portrait", "#naturallight", "#vibes", "#contentcreator"],
        bestTime: "Thursday 6-8pm",
      },
      selectedCaption: null,
      posted: false,
      postedAt: null,
      tweetId: null,
    },
    {
      id: "2",
      blobUrl: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=600&fit=crop",
      filename: "lifestyle-coffee.jpg",
      analysis: {
        score: 8,
        verdict: "Clean lifestyle shot — good composition, warm tones, relatable subject matter",
        editSuggestions: [
          "Slightly boost the contrast to make the coffee cup pop more",
        ],
        captions: {
          casual: "That first sip hits different on a Monday morning",
          professional: "Starting the week with intention and a perfect brew",
          witty: "My personality is 70% coffee and 30% pretending to be productive",
        },
        hashtags: ["#coffee", "#mondaymood", "#lifestyle", "#morningroutine"],
        bestTime: "Monday 8-10am",
      },
      selectedCaption: null,
      posted: false,
      postedAt: null,
      tweetId: null,
    },
    {
      id: "3",
      blobUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=600&fit=crop",
      filename: "mountain-landscape.jpg",
      analysis: {
        score: 9,
        verdict: "Breathtaking landscape — dramatic lighting, strong composition with leading lines, vibrant colours",
        editSuggestions: [],
        captions: {
          casual: "Sometimes you just gotta stop and take it all in",
          professional: "Where the earth meets the sky — moments like these remind you why you explore",
          witty: "My therapist said go outside more. I think I overdid it.",
        },
        hashtags: ["#mountains", "#landscape", "#adventure", "#travel", "#nature"],
        bestTime: "Sunday 10am-12pm",
      },
      selectedCaption: null,
      posted: false,
      postedAt: null,
      tweetId: null,
    },
    {
      id: "4",
      blobUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=600&fit=crop",
      filename: "fashion-portrait.jpg",
      analysis: {
        score: 7,
        verdict: "Solid fashion shot — good model pose and styling, but background is slightly distracting",
        editSuggestions: [
          "Crop tighter to eliminate the cluttered background on the right",
          "Bump up the shadows slightly — face is a touch underexposed",
        ],
        captions: {
          casual: "Felt cute, might delete later (jk this one's staying)",
          professional: "Style is a way to say who you are without having to speak",
          witty: "My outfit cost less than your Uber but you'd never know",
        },
        hashtags: ["#fashion", "#ootd", "#style", "#portrait"],
        bestTime: "Wednesday 5-7pm",
      },
      selectedCaption: null,
      posted: false,
      postedAt: null,
      tweetId: null,
    },
    {
      id: "5",
      blobUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop",
      filename: "food-overhead.jpg",
      analysis: {
        score: 8,
        verdict: "Excellent food photography — perfect overhead angle, vibrant colors, appetizing presentation",
        editSuggestions: [
          "Consider a slight warmth boost to make the colours feel more inviting",
        ],
        captions: {
          casual: "No filter needed when the food looks THIS good",
          professional: "The art of plating — where culinary meets creative",
          witty: "I eat with my eyes first and my stomach... also first",
        },
        hashtags: ["#foodie", "#foodphotography", "#yum", "#instafood"],
        bestTime: "Tuesday 11am-1pm",
      },
      selectedCaption: null,
      posted: false,
      postedAt: null,
      tweetId: null,
    },
    {
      id: "6",
      blobUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&h=600&fit=crop",
      filename: "blurry-selfie.jpg",
      analysis: {
        score: 4,
        verdict: "Motion blur and poor lighting — this one won't perform well on the timeline",
        editSuggestions: [
          "This photo is too blurry to salvage — consider reshooting in better lighting",
          "If you want to keep it, convert to black & white to hide the colour noise",
        ],
        captions: {
          casual: "Living life in motion (literally, this photo is blurry)",
          professional: "Every moment tells a story — even the imperfect ones",
          witty: "My photographer (me) needs to be fired immediately",
        },
        hashtags: ["#candid", "#reallife", "#unfiltered"],
        bestTime: "Skip this one",
      },
      selectedCaption: null,
      posted: false,
      postedAt: null,
      tweetId: null,
    },
    {
      id: "7",
      blobUrl: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&h=600&fit=crop",
      filename: "sunset-field.jpg",
      analysis: {
        score: 6,
        verdict: "Nice sunset but the composition is a bit flat — no strong focal point to draw the eye",
        editSuggestions: [
          "Crop to rule of thirds — the horizon is dead centre which feels static",
          "Boost the orange and pink tones in the sky to make it pop",
        ],
        captions: {
          casual: "Chasing sunsets is never a waste of time",
          professional: "Nature's daily masterpiece — no two sunsets are ever the same",
          witty: "The sky really said 'watch this' and then delivered",
        },
        hashtags: ["#sunset", "#nature", "#goldenhour", "#landscape"],
        bestTime: "Friday 7-9pm",
      },
      selectedCaption: null,
      posted: false,
      postedAt: null,
      tweetId: null,
    },
    {
      id: "8",
      blobUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=600&fit=crop",
      filename: "studio-headshot.jpg",
      analysis: {
        score: 10,
        verdict: "Perfect studio headshot — razor-sharp focus, clean background, professional lighting, strong expression",
        editSuggestions: [],
        captions: {
          casual: "New headshot just dropped — what do we think?",
          professional: "Investing in yourself starts with how you present yourself to the world",
          witty: "LinkedIn said I need a professional photo. LinkedIn wasn't ready.",
        },
        hashtags: ["#headshot", "#portrait", "#professional", "#branding"],
        bestTime: "Tuesday 9-11am",
      },
      selectedCaption: null,
      posted: true,
      postedAt: "2026-03-24T14:30:00Z",
      tweetId: "1234567890",
    },
  ],
};

export default function DemoPage() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Your Photos</h1>
          <p className="text-sm text-muted-foreground">
            8 photos · AI analysis complete
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
            Demo Mode
          </div>
        </div>
      </div>

      <PhotoGrid photos={DEMO_BATCH.photos} onSelect={setSelectedPhoto} />

      <PhotoDetail
        photo={selectedPhoto}
        open={!!selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
        onUpdate={() => {}}
        onPost={() => {}}
        onRemove={() => {}}
        twitterConnected={true}
        posting={false}
      />
    </div>
  );
}
