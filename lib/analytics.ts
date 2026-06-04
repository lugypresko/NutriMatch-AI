type AnalyticsPayload = {
  event: string;
  properties?: Record<string, string | number | boolean | null | undefined>;
};

const HERO_VARIANT_COOKIE = "hero_variant";
const HERO_VARIANT_STORAGE_KEY = "hero_variant";

const readVariant = () => {
  if (typeof window === "undefined") return null;

  try {
    const local = window.localStorage.getItem(HERO_VARIANT_STORAGE_KEY);
    if (local) return local;
  } catch {
    // Ignore storage errors.
  }

  const cookieMatch = document.cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${HERO_VARIANT_COOKIE}=`));

  return cookieMatch ? decodeURIComponent(cookieMatch.split("=").slice(1).join("=")) : null;
};

const persistVariant = (variant: string | null) => {
  if (typeof window === "undefined" || !variant) return;

  try {
    window.localStorage.setItem(HERO_VARIANT_STORAGE_KEY, variant);
  } catch {
    // Ignore storage errors.
  }

  document.cookie = `${HERO_VARIANT_COOKIE}=${encodeURIComponent(variant)}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax`;
};

export const track = async (event: string, properties: AnalyticsPayload["properties"] = {}) => {
  if (typeof window === "undefined") return;

  const variant = readVariant();
  persistVariant(variant);
  const payload: AnalyticsPayload = {
    event,
    properties: {
      ...properties,
      hero_variant: variant,
    },
  };
  try {
    await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify(payload),
    });
  } catch {
    // Analytics should never block the funnel.
  }
};
