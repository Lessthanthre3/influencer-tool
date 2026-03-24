"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScoreBadge } from "./score-badge";
import { CaptionPicker } from "./caption-picker";
import type { Photo } from "@/lib/types";

interface PhotoDetailProps {
  photo: Photo | null;
  open: boolean;
  onClose: () => void;
  onUpdate: (photoId: string, caption: string) => void;
  onPost: (photoId: string) => void;
  onRemove: (photoId: string) => void;
  twitterConnected: boolean;
  posting: boolean;
}

export function PhotoDetail({
  photo,
  open,
  onClose,
  onUpdate,
  onPost,
  onRemove,
  twitterConnected,
  posting,
}: PhotoDetailProps) {
  if (!photo) return null;

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto p-0">
        {/* Image header */}
        <div className="relative">
          <img
            src={photo.blobUrl}
            alt={photo.filename}
            className="w-full aspect-[4/3] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="px-6 pb-6 -mt-8 relative space-y-5">
          <SheetHeader>
            <SheetTitle className="text-base">{photo.filename}</SheetTitle>
          </SheetHeader>

          {photo.analysis && (
            <>
              {/* Score + verdict */}
              <div className="flex items-start gap-3">
                <ScoreBadge score={photo.analysis.score} />
                <p className="text-sm text-muted-foreground flex-1 leading-relaxed">
                  {photo.analysis.verdict}
                </p>
              </div>

              {/* Edit suggestions */}
              {photo.analysis.editSuggestions.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Edit Suggestions
                  </div>
                  <div className="space-y-2">
                    {photo.analysis.editSuggestions.map((s, i) => (
                      <div
                        key={i}
                        className="flex gap-2.5 text-sm bg-amber-500/10 border border-amber-500/20 rounded-lg p-3"
                      >
                        <span className="text-amber-400 shrink-0">→</span>
                        <span className="text-muted-foreground">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Separator />

              {/* Captions */}
              <CaptionPicker
                analysis={photo.analysis}
                selectedCaption={photo.selectedCaption}
                onSelect={(caption) => onUpdate(photo.id, caption)}
              />

              {/* Posting info */}
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Best time:{" "}
                  <span className="font-medium text-foreground">
                    {photo.analysis.bestTime}
                  </span>
                </span>
                <span className="font-mono">
                  {photo.analysis.hashtags.slice(0, 3).join(" ")}
                </span>
              </div>

              <Separator />

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  onClick={() => onPost(photo.id)}
                  disabled={
                    !twitterConnected ||
                    !photo.selectedCaption ||
                    photo.posted ||
                    posting
                  }
                  className={`flex-1 gap-2 ${
                    photo.posted
                      ? "bg-emerald-600 hover:bg-emerald-600"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {photo.posted ? (
                    <>
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                      Posted
                    </>
                  ) : posting ? (
                    "Posting..."
                  ) : !twitterConnected ? (
                    "Connect Twitter First"
                  ) : (
                    <>
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                      Post to Twitter
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => onRemove(photo.id)}
                  className="shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </Button>
              </div>

              {photo.tweetId && (
                <a
                  href={`https://twitter.com/i/status/${photo.tweetId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs text-blue-400 hover:underline"
                >
                  View live tweet →
                </a>
              )}
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
