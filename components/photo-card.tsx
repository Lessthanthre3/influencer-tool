import { Card } from "@/components/ui/card";
import { ScoreBadge } from "./score-badge";
import type { Photo } from "@/lib/types";

interface PhotoCardProps {
  photo: Photo;
  onClick: () => void;
}

export function PhotoCard({ photo, onClick }: PhotoCardProps) {
  return (
    <Card
      className="cursor-pointer overflow-hidden transition-all duration-200 hover:ring-2 hover:ring-primary/40 hover:scale-[1.02] group"
      onClick={onClick}
    >
      <div className="aspect-square relative overflow-hidden">
        <img
          src={photo.blobUrl}
          alt={photo.filename}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {photo.posted && (
          <div className="absolute top-2 right-2 bg-blue-500 text-white text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Posted
          </div>
        )}

        {/* Score + verdict at bottom of image */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          {photo.analysis ? (
            <div className="space-y-1">
              <ScoreBadge score={photo.analysis.score} />
              <p className="text-[11px] text-white/80 line-clamp-2 leading-tight">
                {photo.analysis.verdict}
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-white/50 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-white/60">Analyzing...</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
