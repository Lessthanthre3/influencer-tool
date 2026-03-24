"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import type { PhotoAnalysis } from "@/lib/types";

interface CaptionPickerProps {
  analysis: PhotoAnalysis;
  selectedCaption: string | null;
  onSelect: (caption: string) => void;
}

const TONES = [
  { key: "casual" as const, label: "Casual", icon: "😎" },
  { key: "professional" as const, label: "Professional", icon: "💼" },
  { key: "witty" as const, label: "Witty", icon: "⚡" },
];

export function CaptionPicker({
  analysis,
  selectedCaption,
  onSelect,
}: CaptionPickerProps) {
  const [editedCaption, setEditedCaption] = useState(selectedCaption || "");
  const [activeTone, setActiveTone] = useState<string | null>(null);

  const selectCaption = (tone: "casual" | "professional" | "witty") => {
    const caption = `${analysis.captions[tone]} ${analysis.hashtags.join(" ")}`;
    setEditedCaption(caption);
    setActiveTone(tone);
    onSelect(caption);
  };

  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Caption Options
      </div>
      <div className="grid gap-2">
        {TONES.map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => selectCaption(key)}
            className={`text-left p-3 rounded-xl border text-sm transition-all duration-150 ${
              activeTone === key
                ? "border-blue-500/50 bg-blue-500/10 ring-1 ring-blue-500/30"
                : "border-border hover:border-muted-foreground/30 hover:bg-muted/30"
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs">{icon}</span>
              <span className="font-medium text-xs uppercase tracking-wide">
                {label}
              </span>
            </div>
            <div className="text-muted-foreground leading-relaxed">
              {analysis.captions[key]}
            </div>
          </button>
        ))}
      </div>
      <div className="space-y-1.5">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Edit Caption
        </div>
        <Textarea
          value={editedCaption}
          onChange={(e) => {
            setEditedCaption(e.target.value);
            onSelect(e.target.value);
          }}
          placeholder="Select a caption above or write your own..."
          rows={3}
          className="resize-none text-sm"
        />
        <div
          className={`text-[10px] text-right font-mono ${
            editedCaption.length > 280
              ? "text-red-400"
              : "text-muted-foreground"
          }`}
        >
          {editedCaption.length}/280
        </div>
      </div>
    </div>
  );
}
