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
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{photo.filename}</SheetTitle>
        </SheetHeader>

        <div className="space-y-4 mt-4">
          <img
            src={photo.blobUrl}
            alt={photo.filename}
            className="w-full rounded-lg"
          />

          {photo.analysis && (
            <>
              <div className="flex items-center gap-2">
                <ScoreBadge score={photo.analysis.score} />
                <span className="text-sm text-muted-foreground">
                  {photo.analysis.verdict}
                </span>
              </div>

              {photo.analysis.editSuggestions.length > 0 && (
                <div className="space-y-2">
                  <div className="text-sm font-medium">Edit Suggestions</div>
                  <ul className="space-y-1">
                    {photo.analysis.editSuggestions.map((s, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground flex gap-2"
                      >
                        <span className="text-amber-500 shrink-0">→</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Separator />

              <CaptionPicker
                analysis={photo.analysis}
                selectedCaption={photo.selectedCaption}
                onSelect={(caption) => onUpdate(photo.id, caption)}
              />

              <div className="text-xs text-muted-foreground">
                Best time to post:{" "}
                <span className="font-medium">
                  {photo.analysis.bestTime}
                </span>
              </div>

              <Separator />

              <div className="flex gap-2">
                <Button
                  onClick={() => onPost(photo.id)}
                  disabled={
                    !twitterConnected ||
                    !photo.selectedCaption ||
                    photo.posted ||
                    posting
                  }
                  className="flex-1"
                >
                  {photo.posted
                    ? "Posted"
                    : posting
                    ? "Posting..."
                    : !twitterConnected
                    ? "Connect Twitter First"
                    : "Post to Twitter"}
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => onRemove(photo.id)}
                >
                  ✕
                </Button>
              </div>

              {photo.tweetId && (
                <a
                  href={`https://twitter.com/i/status/${photo.tweetId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-400 hover:underline"
                >
                  View tweet →
                </a>
              )}
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
