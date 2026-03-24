import { Badge } from "@/components/ui/badge";

export function ScoreBadge({ score }: { score: number }) {
  return (
    <Badge
      className={
        score >= 8
          ? "bg-emerald-600 hover:bg-emerald-700 text-white"
          : score >= 5
          ? "bg-amber-600 hover:bg-amber-700 text-white"
          : "bg-red-600 hover:bg-red-700 text-white"
      }
    >
      {score}/10 · {score >= 8 ? "Post it" : score >= 5 ? "Could work" : "Skip"}
    </Badge>
  );
}
