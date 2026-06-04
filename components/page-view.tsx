"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function PageView({ path }: { path: string }) {
  useEffect(() => {
    track("page_view", { page_path: path });
  }, [path]);

  return null;
}
