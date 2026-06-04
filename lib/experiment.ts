export type ExperimentVariant = "a" | "b" | "c";

export type LandingVariantConfig = {
  id: ExperimentVariant;
  label: string;
  path: string;
  heroAge: string;
  headline: string;
  thoughts: string[];
  claim: string;
  eyebrow: string;
};

export const HERO_VARIANT_COOKIE = "hero_variant";
export const HERO_VARIANT_STORAGE_KEY = "hero_variant";
export const EXPERIMENT_TTL_SECONDS = 60 * 60 * 24 * 30;

export const landingVariants: LandingVariantConfig[] = [
  {
    id: "a",
    label: "Landing A",
    path: "/a",
    heroAge: "אחרי גיל 45 הגוף משתנה.",
    headline: "כולם מאשימים את ההורמונים. מה אם הם מפספסים את הסיבה האמיתית?",
    thoughts: [
      "למה אני עייפה כל הזמן?",
      "למה קשה לרדת במשקל?",
      "למה הגוף שלי השתנה?",
    ],
    claim: "ייתכן שהתשובה אינה הורמונים.",
    eyebrow: "וריאציה A",
  },
  {
    id: "b",
    label: "Landing B",
    path: "/b",
    heroAge: "אחרי גיל 45 הגוף משתנה.",
    headline: "אחרי גיל 45 הגוף משתנה. אבל לא מהסיבה שרוב הנשים חושבות.",
    thoughts: [
      "למה אני עייפה כל הזמן?",
      "למה קשה לרדת במשקל?",
      "למה הגוף שלי השתנה?",
    ],
    claim: "הסיפור הנכון יכול לשנות את כל ההתחלה.",
    eyebrow: "וריאציה B",
  },
  {
    id: "c",
    label: "Landing C",
    path: "/c",
    heroAge: "אחרי גיל 45 הגוף משתנה.",
    headline:
      "ייתכן שהבעיה היא לא גיל המעבר. וזו בדיוק הסיבה שכל כך הרבה נשים ממשיכות להילחם בעצמן.",
    thoughts: [
      "למה אני עייפה כל הזמן?",
      "למה קשה לרדת במשקל?",
      "למה הגוף שלי השתנה?",
    ],
    claim: "לפעמים הבעיה היא לא מי שאת. אלא ההסבר שקיבלת.",
    eyebrow: "וריאציה C",
  },
];

const variantMap = new Map(landingVariants.map((variant) => [variant.id, variant]));

export const landingVariantIds = landingVariants.map((variant) => variant.id);

export const defaultLandingVariant: ExperimentVariant = "a";

export const isExperimentVariant = (value: string | null | undefined): value is ExperimentVariant =>
  value === "a" || value === "b" || value === "c";

export const getLandingVariant = (value: string | null | undefined): ExperimentVariant =>
  isExperimentVariant(value) ? value : defaultLandingVariant;

export const getLandingVariantConfig = (variant: string | null | undefined) =>
  variantMap.get(getLandingVariant(variant)) ?? landingVariants[0];

export const getVariantUrl = (variant: string | null | undefined) =>
  getLandingVariantConfig(variant).path;

export const randomLandingVariant = (): ExperimentVariant => {
  const index = Math.floor(Math.random() * landingVariants.length);
  return landingVariants[index]?.id ?? defaultLandingVariant;
};
