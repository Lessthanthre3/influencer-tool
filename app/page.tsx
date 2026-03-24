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
          <div className="mx-auto w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="font-medium text-sm">Smart Scoring</div>
          <p className="text-xs text-muted-foreground">
            AI rates every photo 1-10 and tells you exactly what to post
          </p>
        </div>
        <div className="text-center space-y-2">
          <div className="mx-auto w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <div className="font-medium text-sm">Caption Generator</div>
          <p className="text-xs text-muted-foreground">
            3 tones per photo — casual, professional, witty. Edit or use as-is
          </p>
        </div>
        <div className="text-center space-y-2">
          <div className="mx-auto w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-violet-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>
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
