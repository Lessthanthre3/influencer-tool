import { Badge } from "@/components/ui/badge";

export function ScoreBadge({ score }: { score: number }) {
  return (
    <Badge
      className={`text-[10px] font-semibold border-0 ${
        score >= 8
          ? "bg-emerald-500/90 text-white"
          : score >= 5
          ? "bg-amber-500/90 text-white"
          : "bg-red-500/90 text-white"
      }`}
    >
      {score}/10 ·{" "}
      {score >= 8 ? "Post it" : score >= 5 ? "Could work" : "Skip"}
    </Badge>
  );
}
