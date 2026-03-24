import Link from "next/link";
import { TwitterConnect } from "./twitter-connect";

export function Header() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="font-semibold text-lg tracking-tight">
          Content Manager
        </Link>
        <TwitterConnect />
      </div>
    </header>
  );
}
