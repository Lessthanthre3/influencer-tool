"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface TwitterStatus {
  connected: boolean;
  username?: string;
  profileImageUrl?: string;
}

export function TwitterConnect() {
  const [status, setStatus] = useState<TwitterStatus>({ connected: false });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/twitter/status")
      .then((r) => r.json())
      .then(setStatus)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <Button variant="outline" size="sm" disabled>
        ...
      </Button>
    );

  if (status.connected) {
    return (
      <div className="flex items-center gap-2">
        {status.profileImageUrl && (
          <img
            src={status.profileImageUrl}
            alt=""
            className="w-6 h-6 rounded-full"
          />
        )}
        <span className="text-sm text-muted-foreground">
          @{status.username}
        </span>
      </div>
    );
  }

  return (
    <a href="/api/twitter/auth">
      <Button variant="outline" size="sm">
        Connect Twitter
      </Button>
    </a>
  );
}
