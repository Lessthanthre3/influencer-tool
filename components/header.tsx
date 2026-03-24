import Link from "next/link";
import { TwitterConnect } from "./twitter-connect";

export function Header() {
  return (
    <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
            CM
          </div>
          <span className="font-semibold text-sm tracking-tight">
            Content Manager
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/demo"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Demo
          </Link>
          <TwitterConnect />
        </div>
      </div>
    </header>
  );
}
