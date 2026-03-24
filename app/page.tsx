import Link from "next/link";
import { UploadZone } from "@/components/upload-zone";
import { Button } from "@/components/ui/button";

export default function UploadPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8">
      {/* Hero */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium tracking-wide uppercase">
          AI-Powered
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Your content,{" "}
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            sorted
          </span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Upload your photos. AI scores them, writes your captions, and posts to
          Twitter — all in one click.
        </p>
      </div>

      {/* Upload */}
      <UploadZone />

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="text-center space-y-2">
          <div className="text-2xl">🎯</div>
          <div className="font-medium text-sm">Smart Scoring</div>
          <p className="text-xs text-muted-foreground">
            AI rates every photo 1-10 and tells you exactly what to post
          </p>
        </div>
        <div className="text-center space-y-2">
          <div className="text-2xl">✍️</div>
          <div className="font-medium text-sm">Caption Generator</div>
          <p className="text-xs text-muted-foreground">
            3 tones per photo — casual, professional, witty. Edit or use as-is
          </p>
        </div>
        <div className="text-center space-y-2">
          <div className="text-2xl">🐦</div>
          <div className="font-medium text-sm">One-Click Post</div>
          <p className="text-xs text-muted-foreground">
            Connect Twitter and publish directly — photo, caption, done
          </p>
        </div>
      </div>

      {/* Demo CTA */}
      <div className="text-center pt-4">
        <Link href="/demo">
          <Button variant="outline" size="sm">
            See it in action →
          </Button>
        </Link>
      </div>
    </div>
  );
}
