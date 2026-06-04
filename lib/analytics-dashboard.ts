import fs from "node:fs/promises";
import path from "node:path";
import { landingVariants, type ExperimentVariant } from "@/lib/experiment";

export type AnalyticsEventRecord = {
  event: string;
  hero_variant?: ExperimentVariant;
  properties: Record<string, unknown>;
  createdAt: string;
};

export type LeadRecord = {
  email: string;
  firstName: string;
  profile: string;
  source: string;
  consentMarketing: boolean;
  hero_variant: ExperimentVariant;
  createdAt: string;
};

export type VariantAnalyticsRow = {
  variant: ExperimentVariant;
  label: string;
  pageViews: number;
  quizStarts: number;
  quizCompletes: number;
  emailSubmits: number;
  affiliateClicks: number;
  quizStartRate: number;
  quizCompleteRate: number;
  emailSubmitRate: number;
  affiliateClickRate: number;
};

export type AbandonStep = {
  step_id: string;
  step_index: number;
  count: number;
};

export type ProfileDistributionRow = {
  profile: string;
  count: number;
  emailSubmits: number;
  emailSubmitRate: number;
};

export type AnalyticsDashboardData = {
  totals: {
    pageViews: number;
    quizStarts: number;
    quizCompletes: number;
    emailSubmits: number;
    affiliateClicks: number;
    quizAbandons: number;
    resultScrolls: number;
  };
  rows: VariantAnalyticsRow[];
  quizAbandonsByStep: AbandonStep[];
  profileDistribution: ProfileDistributionRow[];
  recentEvents: AnalyticsEventRecord[];
  leads: LeadRecord[];
};

const dataDir = path.join(process.cwd(), "data");

async function readJson<T>(fileName: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(path.join(dataDir, fileName), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function rate(numerator: number, denominator: number) {
  if (!denominator) return 0;
  return numerator / denominator;
}

export async function buildAnalyticsDashboardData(): Promise<AnalyticsDashboardData> {
  const events = await readJson<AnalyticsEventRecord[]>("events.json", []);
  const leads = await readJson<LeadRecord[]>("leads.json", []);

  const resolveVariant = (value: AnalyticsEventRecord | LeadRecord) =>
    (("hero_variant" in value ? value.hero_variant : undefined) ??
      (("properties" in value ? value.properties.hero_variant : undefined) as
        | ExperimentVariant
        | undefined) ??
      ((value as { variant?: ExperimentVariant }).variant ?? undefined) as
        | ExperimentVariant
        | undefined) as ExperimentVariant | undefined;

  const rows = landingVariants.map((variant) => {
    const variantEvents = events.filter((event) => resolveVariant(event) === variant.id);
    const pageViews = variantEvents.filter((event) => event.event === "page_view").length;
    const quizStarts = variantEvents.filter((event) => event.event === "quiz_start").length;
    const quizCompletes = variantEvents.filter((event) => event.event === "quiz_complete").length;
    const emailSubmits = variantEvents.filter((event) => event.event === "email_submit").length;
    const affiliateClicks = variantEvents.filter((event) => event.event === "affiliate_click").length;

    return {
      variant: variant.id,
      label: variant.label,
      pageViews,
      quizStarts,
      quizCompletes,
      emailSubmits,
      affiliateClicks,
      quizStartRate: rate(quizStarts, pageViews),
      quizCompleteRate: rate(quizCompletes, quizStarts),
      emailSubmitRate: rate(emailSubmits, quizCompletes),
      affiliateClickRate: rate(affiliateClicks, emailSubmits || quizCompletes),
    };
  });

  const totals = rows.reduce(
    (acc, row) => {
      acc.pageViews += row.pageViews;
      acc.quizStarts += row.quizStarts;
      acc.quizCompletes += row.quizCompletes;
      acc.emailSubmits += row.emailSubmits;
      acc.affiliateClicks += row.affiliateClicks;
      return acc;
    },
    {
      pageViews: 0,
      quizStarts: 0,
      quizCompletes: 0,
      emailSubmits: 0,
      affiliateClicks: 0,
    },
  );

  // Quiz abandon breakdown by step
  const abandonEvents = events.filter((e) => e.event === "quiz_abandon");
  const abandonMap = new Map<string, AbandonStep>();
  for (const e of abandonEvents) {
    const stepId = String(e.properties?.step_id ?? "unknown");
    const stepIndex = Number(e.properties?.step_index ?? -1);
    const key = stepId;
    const existing = abandonMap.get(key);
    if (existing) {
      existing.count++;
    } else {
      abandonMap.set(key, { step_id: stepId, step_index: stepIndex, count: 1 });
    }
  }
  const quizAbandonsByStep = [...abandonMap.values()].sort(
    (a, b) => a.step_index - b.step_index,
  );

  // Profile distribution + per-profile email rate
  const completeEvents = events.filter((e) => e.event === "quiz_complete");
  const emailEvents = events.filter((e) => e.event === "email_submit");
  const profileMap = new Map<string, { count: number; emailSubmits: number }>();
  for (const e of completeEvents) {
    const profile = String(e.properties?.profile ?? "unknown");
    const existing = profileMap.get(profile) ?? { count: 0, emailSubmits: 0 };
    existing.count++;
    profileMap.set(profile, existing);
  }
  for (const e of emailEvents) {
    const profile = String(e.properties?.profile ?? "unknown");
    const existing = profileMap.get(profile) ?? { count: 0, emailSubmits: 0 };
    existing.emailSubmits++;
    profileMap.set(profile, existing);
  }
  const profileDistribution: ProfileDistributionRow[] = [...profileMap.entries()]
    .map(([profile, { count, emailSubmits }]) => ({
      profile,
      count,
      emailSubmits,
      emailSubmitRate: rate(emailSubmits, count),
    }))
    .sort((a, b) => b.count - a.count);

  const resultScrolls = events.filter((e) => e.event === "result_scroll").length;
  const quizAbandons = abandonEvents.length;

  return {
    totals: {
      pageViews: totals.pageViews,
      quizStarts: totals.quizStarts,
      quizCompletes: totals.quizCompletes,
      emailSubmits: totals.emailSubmits,
      affiliateClicks: totals.affiliateClicks,
      quizAbandons,
      resultScrolls,
    },
    rows,
    quizAbandonsByStep,
    profileDistribution,
    recentEvents: [...events].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 25),
    leads: [...leads].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 25),
  };
}
