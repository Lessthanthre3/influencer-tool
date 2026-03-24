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
  {
    key: "casual" as const,
    label: "Casual",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    key: "professional" as const,
    label: "Professional",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: "witty" as const,
    label: "Witty",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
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
            <div className="flex items-center gap-1.5 mb-1 text-muted-foreground">
              {icon}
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
