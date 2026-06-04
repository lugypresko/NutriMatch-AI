import type { ProfileResult, QuizAnswers } from "@/lib/quiz";
import { getProfileResult } from "@/lib/quiz";
import type { Profile } from "@/lib/site";

export type ReportTemplateId =
  | "muscle_strength_rebuild"
  | "muscle_energy_recovery"
  | "hormonal_sleep_reset"
  | "hormonal_hot_flash_support"
  | "stress_burnout_reset"
  | "stress_energy_rebuild"
  | "gut_bloat_reset"
  | "gut_digestive_support";

export type ReportSignals = {
  hasHotFlashes: boolean;
  hasSleepIssue: boolean;
  hasHighStress: boolean;
  hasLowEnergy: boolean;
  hasBodyCompositionSignal: boolean;
  hasMuscleWeakness: boolean;
  hasDigestiveIssue: boolean;
  hasLowActivity: boolean;
};

export type PersonalizedReport = ProfileResult & {
  templateId: ReportTemplateId;
  templateLabel: string;
  recommendationPrelude: string;
  decisionPath: string[];
};

type TemplateDefinition = {
  id: ReportTemplateId;
  profile: Profile;
  label: string;
  decisionPath: string[];
  matches: (signals: ReportSignals) => boolean;
  summary: string;
  teaser: string;
  rationale: string;
  focus: { title: string; description: string }[];
  recommendationPrelude: string;
};

const deriveSignals = (answers?: QuizAnswers): ReportSignals => ({
  hasHotFlashes: answers?.symptoms.includes("hot_flashes") ?? false,
  hasSleepIssue:
    answers?.sleepQuality === "often" ||
    answers?.sleepQuality === "big_problem" ||
    (answers?.symptoms.includes("poor_sleep") ?? false),
  hasHighStress:
    answers?.stressLoad === "high" || answers?.stressLoad === "very_high",
  hasLowEnergy:
    answers?.symptoms.includes("low_energy") || answers?.symptoms.includes("brain_fog") || false,
  hasBodyCompositionSignal:
    answers?.primaryGoal === "body_composition" ||
    answers?.symptoms.includes("weight_gain") ||
    false,
  hasMuscleWeakness: answers?.symptoms.includes("muscle_weakness") ?? false,
  hasDigestiveIssue:
    answers?.digestionPattern === "frequent" ||
    answers?.digestionPattern === "daily" ||
    (answers?.symptoms.includes("bloating") ?? false),
  hasLowActivity:
    answers?.activityLevel === "no_exercise" || answers?.activityLevel === "light",
});

const templates: TemplateDefinition[] = [
  {
    id: "muscle_strength_rebuild",
    profile: "muscle_loss",
    label: "Strength Rebuild",
    decisionPath: ["body composition signal", "low activity"],
    matches: (signals) => signals.hasBodyCompositionSignal || signals.hasLowActivity,
    summary:
      "נראה שהכיוון המרכזי הוא לא רק ירידה באנרגיה אלא צורך לבנות מחדש כוח והרכב גוף.",
    teaser:
      "כשהשריר מקבל פחות גירוי, הגוף משנה את האופן שבו הוא נראה ומרגיש. כאן מתחילים מהבסיס.",
    rationale:
      "הדפוס הזה מתאים במיוחד כשיש ירידה בפעילות, משקל שמתפזר אחרת או תחושה שהגוף איבד יציבות. המיקוד הוא חלבון, כוח והתאוששות.",
    focus: [
      { title: "חלבון", description: "הבסיס לשימור ובניית הכוח הפיזי." },
      { title: "אימון כוח", description: "הדרך העיקרית למנוע הידלדלות שריר." },
      { title: "התאוששות", description: "זמן הכרחי לבנייה מחדש של הגוף." },
      { title: "שימור מסת שריר", description: "המיקוד המרכזי לתחושת חיוניות." },
    ],
    recommendationPrelude:
      "התחילי בקטגוריות שמחזירות בסיס של כוח ותמיכה יומיומית.",
  },
  {
    id: "muscle_energy_recovery",
    profile: "muscle_loss",
    label: "Energy Recovery",
    decisionPath: ["low energy", "muscle weakness"],
    matches: (signals) => signals.hasLowEnergy || signals.hasMuscleWeakness,
    summary:
      "הבעיה שנראית כאן היא לא רק משקל, אלא עייפות שמושכת את כל המערכת למטה.",
    teaser:
      "כשאין מספיק תמיכה באנרגיה, גם אימון קטן מרגיש גדול. כאן צריך להתחיל בשיקום קצב יומיומי.",
    rationale:
      "הדפוס הזה מתאים כשיש עייפות, ערפל מנטלי או תחושת חולשה כללית יחד עם שינוי בהרכב הגוף. המיקוד הוא אנרגיה, חלבון ותמיכה במאמץ.",
    focus: [
      { title: "אנרגיה", description: "החזרת הדלק היומיומי שחסר לך." },
      { title: "חלבון", description: "שמירה על מאגרי הכוח של הגוף." },
      { title: "יציבות יומית", description: "מניעת קריסות אנרגיה פתאומיות." },
      { title: "תמיכה במאמץ", description: "עזרה לגוף לעמוד בדרישות היומיום." },
    ],
    recommendationPrelude:
      "התחילי מהקטגוריות שמקלות על עייפות ושומרות על מסת השריר.",
  },
  {
    id: "hormonal_sleep_reset",
    profile: "hormonal",
    label: "Sleep Reset",
    decisionPath: ["sleep issue", "hot flashes"],
    matches: (signals) => signals.hasSleepIssue || signals.hasHotFlashes,
    summary:
      "הכיוון כאן נראה יותר כמו עומס הורמונלי-שנתי שמפריע קודם כול לשינה ולמנוחה.",
    teaser:
      "כששינה נשברת, גם היום שאחריה מרגיש כבד יותר. לכן זה מתחיל בייצוב הלילה.",
    rationale:
      "הדפוס הזה מתאים כשגלי חום, יקיצות או שינה לא רציפה נמצאים במרכז. המיקוד הוא שינה, הרגעה ותמיכה עקבית.",
    focus: [
      { title: "שינה", description: "תיקון הבסיס לכל התאוששות פיזית." },
      { title: "ויסות חום", description: "מערכת תמיכה לגלי חום פתאומיים." },
      { title: "הרגעה", description: "הורדת הילוך למערכת העצבים בלילה." },
      { title: "קצב יומי", description: "יצירת שגרה תומכת ולא מעייפת." },
    ],
    recommendationPrelude:
      "התחילי מהקטגוריות שתומכות בשינה ובוויסות תחושתי.",
  },
  {
    id: "hormonal_hot_flash_support",
    profile: "hormonal",
    label: "Hot Flash Support",
    decisionPath: ["hot flashes", "mood shifts"],
    matches: (signals) => signals.hasHotFlashes,
    summary:
      "נראה שהסימן הדומיננטי הוא גלי חום ושינוי חד בתחושת הגוף, יותר מאשר עייפות כללית.",
    teaser:
      "כשהטמפרטורה הפנימית מרגישה לא צפויה, כדאי להתחיל בתמיכה ממוקדת ולא כללית.",
    rationale:
      "הדפוס הזה מתאים כשגלי חום עומדים במרכז. המיקוד הוא תמיכה ממוקדת בגוף, בשגרה ובתחושת נוחות.",
    focus: [
      { title: "וויסות חום", description: "כלים פרקטיים להתמודד עם הטמפרטורה." },
      { title: "נוחות יומיומית", description: "החזרת תחושת שליטה על הגוף." },
      { title: "שינה", description: "שמירה על לילות רצופים ורגועים." },
      { title: "תמיכה ממוקדת", description: "מתן מענה מדויק לסימפטומים המרכזיים." },
    ],
    recommendationPrelude:
      "התחילי מהקטגוריות שמתאימות יותר לגלי חום ולתחושת אי-נוחות.",
  },
  {
    id: "stress_burnout_reset",
    profile: "stress",
    label: "Burnout Reset",
    decisionPath: ["high stress", "sleep issue"],
    matches: (signals) => signals.hasHighStress || signals.hasSleepIssue,
    summary:
      "זה נראה כמו עומס מצטבר שמשפיע גם על השינה, גם על האנרגיה, וגם על ההרגשה הכללית.",
    teaser:
      "כשמערכת העצבים עמוסה, כל דבר מרגיש קצת יותר כבד. כאן מתחילים מהורדת עומס.",
    rationale:
      "הדפוס הזה מתאים כשיש סטרס גבוה, שינה לא יציבה ותחושת שחיקה. המיקוד הוא הרגעה, שיקום ושגרה נסבלת יותר.",
    focus: [
      { title: "הרגעה", description: "עצירת תחושת הסחרור והשחיקה." },
      { title: "שינה", description: "חזרה למנוחה שבאמת מחדשת אנרגיות." },
      { title: "הורדת עומס", description: "הפחתת גורמי הסטרס היומיומיים." },
      { title: "שיקום קצב", description: "בניית הרגלים שלא סוחטים אותך." },
    ],
    recommendationPrelude:
      "התחילי מהקטגוריות שתומכות בהרגעה ובשיקום יומיומי.",
  },
  {
    id: "stress_energy_rebuild",
    profile: "stress",
    label: "Energy Rebuild",
    decisionPath: ["low energy", "brain fog"],
    matches: (signals) => signals.hasLowEnergy,
    summary:
      "הדפוס כאן יותר קרוב לעייפות ניהולית-יומיומית מאשר לבעיה אחת ברורה.",
    teaser:
      "כשאין מספיק אנרגיה, קשה להחזיק קצב. לכן צריך להתחיל מהחזרה של יציבות פשוטה.",
    rationale:
      "הדפוס הזה מתאים כשעייפות וערפל מנטלי הם הדומיננטיים. המיקוד הוא אנרגיה, תמיכה עצבית ורוטינה.",
    focus: [
      { title: "אנרגיה", description: "בניית בסיס פיזי שלא קורס." },
      { title: "ערפל מנטלי", description: "חזרה לפוקוס וחדות מחשבה." },
      { title: "קצב יומי", description: "פיזור נכון של משימות ואנרגיה." },
      { title: "תמיכה עצבית", description: "עזרה ביולוגית למערכת ההתמודדות." },
    ],
    recommendationPrelude:
      "התחילי מהקטגוריות שנוגעות ישירות בעייפות וביציבות.",
  },
  {
    id: "gut_bloat_reset",
    profile: "gut_health",
    label: "Bloat Reset",
    decisionPath: ["digestive issue", "bloating"],
    matches: (signals) => signals.hasDigestiveIssue,
    summary:
      "הכיוון כאן נראה כמו מערכת עיכול שמביאה את הסיפור למרכז, לא רק סימפטום משני.",
    teaser:
      "כשנפיחות או אי-נוחות עיכולית חוזרות, כדאי להתחיל מהפחתת עומס ומבנה תומך יותר.",
    rationale:
      "הדפוס הזה מתאים כשיש נפיחות, רגישות או תפקוד עיכול לא יציב. המיקוד הוא קלות, סבילות ושגרה עיכולית.",
    focus: [
      { title: "עיכול", description: "החזרת הפעילות השוטפת והתקינה." },
      { title: "נפיחות", description: "התמודדות עם תחושת הכבדות אחרי אוכל." },
      { title: "סבילות", description: "עזרה למערכת לעכל מזונות בלי להגיב מדי." },
      { title: "שגרה קלה", description: "הורדת ההתעסקות היומיומית בבטן." },
    ],
    recommendationPrelude:
      "התחילי מהקטגוריות שמקלות על העיכול והנוחות בבטן.",
  },
  {
    id: "gut_digestive_support",
    profile: "gut_health",
    label: "Digestive Support",
    decisionPath: ["occasional digestive strain"],
    matches: () => true,
    summary:
      "נראה שיש כאן צורך בתמיכה עדינה יותר במערכת העיכול ובשגרה שמרגישה קלה יותר.",
    teaser:
      "גם כשהבעיה לא קיצונית, אפשר להרוויח הרבה מהתמיכה הנכונה במקום להמשיך לנחש.",
    rationale:
      "הדפוס הזה מתאים כשיש תחושת עיכול לא מושלם, גם אם לא מדובר במצוקה יומיומית. המיקוד הוא תמיכה קלה ועקבית.",
    focus: [
      { title: "עיכול", description: "שמירה על מערכת נוחה וקלילה." },
      { title: "קלות", description: "הפחתת עומסים ומאמץ בעיכול היומי." },
      { title: "תמיכה עקבית", description: "הרגלים שמונעים בעיות מראש." },
      { title: "שגרה", description: "ביסוס אורח חיים שתומך במערכת." },
    ],
    recommendationPrelude:
      "התחילי מהקטגוריות שמחזירות תחושת קלות וסדירות.",
  },
];

export const reportTemplateIds = templates.map((template) => template.id);

export const isReportTemplateId = (value: string | undefined): value is ReportTemplateId =>
  Boolean(value && reportTemplateIds.includes(value as ReportTemplateId));

const selectTemplate = (profile: Profile, signals: ReportSignals): TemplateDefinition => {
  const candidates = templates.filter((template) => template.profile === profile);
  return candidates.find((template) => template.matches(signals)) ?? candidates[0] ?? templates[0];
};

export const buildPersonalizedReport = (
  profile: Profile,
  answers?: QuizAnswers,
  forcedTemplateId?: ReportTemplateId,
): PersonalizedReport => {
  const base = getProfileResult(profile);
  const signals = deriveSignals(answers);
  const template =
    templates.find((item) => item.id === forcedTemplateId && item.profile === profile) ??
    selectTemplate(profile, signals);

  return {
    ...base,
    summary: template.summary,
    teaser: template.teaser,
    focus: template.focus,
    rationale: template.rationale,
    templateId: template.id,
    templateLabel: template.label,
    recommendationPrelude: template.recommendationPrelude,
    decisionPath: template.decisionPath,
  };
};

export const selectReportTemplateId = (
  profile: Profile,
  answers?: QuizAnswers,
): ReportTemplateId => buildPersonalizedReport(profile, answers).templateId;
