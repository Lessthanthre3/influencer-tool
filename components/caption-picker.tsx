"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import type { PhotoAnalysis } from "@/lib/types";

interface CaptionPickerProps {
  analysis: PhotoAnalysis;
  selectedCaption: string | null;
  onSelect: (caption: string) => void;
}

const TONES = ["casual", "professional", "witty"] as const;

export function CaptionPicker({
  analysis,
  selectedCaption,
  onSelect,
}: CaptionPickerProps) {
  const [editedCaption, setEditedCaption] = useState(selectedCaption || "");
  const [activeTone, setActiveTone] = useState<string | null>(null);

  const selectCaption = (tone: (typeof TONES)[number]) => {
    const caption = `${analysis.captions[tone]} ${analysis.hashtags.join(" ")}`;
    setEditedCaption(caption);
    setActiveTone(tone);
    onSelect(caption);
  };

  return (
    <div className="space-y-3">
      <div className="text-sm font-medium">Caption Options</div>
      <div className="grid gap-2">
        {TONES.map((tone) => (
          <button
            key={tone}
            onClick={() => selectCaption(tone)}
            className={`text-left p-3 rounded-lg border text-sm transition-colors ${
              activeTone === tone
                ? "border-primary bg-primary/10"
                : "border-border hover:border-muted-foreground/50"
            }`}
          >
            <div className="font-medium capitalize mb-1">{tone}</div>
            <div className="text-muted-foreground">
              {analysis.captions[tone]}
            </div>
          </button>
        ))}
      </div>
      <div className="space-y-1">
        <div className="text-sm font-medium">Edit Caption</div>
        <Textarea
          value={editedCaption}
          onChange={(e) => {
            setEditedCaption(e.target.value);
            onSelect(e.target.value);
          }}
          placeholder="Select a caption above or write your own..."
          rows={3}
        />
        <div className="text-xs text-muted-foreground text-right">
          {editedCaption.length}/280
        </div>
      </div>
    </div>
  );
}
