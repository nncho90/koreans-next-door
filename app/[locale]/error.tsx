"use client";

import { useEffect } from "react";
import StatusPage from "@/components/StatusPage";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <StatusPage kind="error" onRetry={unstable_retry} />;
}
