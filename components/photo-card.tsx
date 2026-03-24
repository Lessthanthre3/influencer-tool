import { Card, CardContent } from "@/components/ui/card";
import { ScoreBadge } from "./score-badge";
import type { Photo } from "@/lib/types";

interface PhotoCardProps {
  photo: Photo;
  onClick: () => void;
}

export function PhotoCard({ photo, onClick }: PhotoCardProps) {
  return (
    <Card
      className="cursor-pointer overflow-hidden transition-all hover:ring-2 hover:ring-primary/50"
      onClick={onClick}
    >
      <div className="aspect-square relative">
        <img
          src={photo.blobUrl}
          alt={photo.filename}
          className="object-cover w-full h-full"
        />
        {photo.posted && (
          <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
            Posted
          </div>
        )}
      </div>
      <CardContent className="p-3 space-y-1">
        {photo.analysis ? (
          <>
            <ScoreBadge score={photo.analysis.score} />
            <p className="text-xs text-muted-foreground line-clamp-2">
              {photo.analysis.verdict}
            </p>
          </>
        ) : (
          <p className="text-xs text-muted-foreground">Awaiting analysis...</p>
        )}
      </CardContent>
    </Card>
  );
}
