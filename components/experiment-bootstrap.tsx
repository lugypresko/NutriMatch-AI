"use client";

import { useEffect } from "react";
import {
  HERO_VARIANT_COOKIE,
  HERO_VARIANT_STORAGE_KEY,
  type ExperimentVariant,
} from "@/lib/experiment";
import { track } from "@/lib/analytics";

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
}

export function ExperimentBootstrap({ variant }: { variant: ExperimentVariant }) {
  useEffect(() => {
    try {
      window.localStorage.setItem(HERO_VARIANT_STORAGE_KEY, variant);
    } catch {
      // Ignore storage failures.
    }

    setCookie(HERO_VARIANT_COOKIE, variant);
    document.documentElement.dataset.heroVariant = variant;
    void track("hero_variant", { hero_variant: variant });
  }, [variant]);

  return null;
}
