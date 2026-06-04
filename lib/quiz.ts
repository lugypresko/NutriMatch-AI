import { Profile, profileHebrewLabels, profileLabels } from "@/lib/site";

export type AgeBand = "45-49" | "50-54" | "55-59" | "60+";
export type ActivityLevel =
  | "no_exercise"
  | "light"
  | "strength_1_2"
  | "strength_3_plus";
export type SleepQuality = "good" | "sometimes" | "often" | "big_problem";
export type StressLoad = "low" | "medium" | "high" | "very_high";
export type DigestionPattern = "comfortable" | "occasional" | "frequent" | "daily";
export type PrimaryGoal =
  | "better_energy"
  | "better_sleep"
  | "body_composition"
  | "hot_flashes"
  | "better_digestion";

export type Symptom =
  | "weight_gain"
  | "low_energy"
  | "poor_sleep"
  | "hot_flashes"
  | "mood_changes"
  | "brain_fog"
  | "bloating"
  | "muscle_weakness";

export type QuizAnswers = {
  ageBand: AgeBand;
  symptoms: Symptom[];
  activityLevel: ActivityLevel;
  sleepQuality: SleepQuality;
  stressLoad: StressLoad;
  digestionPattern: DigestionPattern;
  primaryGoal: PrimaryGoal;
};

export type QuizQuestion = {
  id: keyof QuizAnswers;
  title: string;
  subtitle?: string;
  type: "single" | "multi";
  options: {
    value: string;
    label: string;
    help?: string;
  }[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "ageBand",
    title: "באיזה טווח גיל את נמצאת?",
    subtitle: "השאלון הוא בעיקר לנשים 45-58. אם את מחוץ לטווח — אפשר בהחלט להמשיך.",
    type: "single",
    options: [
      { value: "45-49", label: "45-49" },
      { value: "50-54", label: "50-54" },
      { value: "55-59", label: "55-59" },
      { value: "60+", label: "60+" },
    ],
  },
  {
    id: "symptoms",
    title: "מה הכי מפריע לך בתקופה הזאת?",
    subtitle: "אפשר לבחור כמה תשובות.",
    type: "multi",
    options: [
      { value: "weight_gain", label: "עלייה במשקל" },
      { value: "low_energy", label: "עייפות או חוסר אנרגיה" },
      { value: "poor_sleep", label: "שינה לא טובה" },
      { value: "hot_flashes", label: "גלי חום" },
      { value: "mood_changes", label: "שינויים במצב רוח" },
      { value: "brain_fog", label: "ערפל מנטלי — קשה להתרכז, לזכור, לחשוב בחדות" },
      { value: "bloating", label: "נפיחות או עיכול רגיש" },
      { value: "muscle_weakness", label: "הגוף מרגיש אחרת — פחות חזק, פחות יציב" },
    ],
  },
  {
    id: "activityLevel",
    title: "מה רמת הפעילות שלך?",
    type: "single",
    options: [
      { value: "no_exercise", label: "לא מתאמנת באופן קבוע" },
      { value: "light", label: "פעילות קלה" },
      { value: "strength_1_2", label: "אימון כוח 1-2 פעמים בשבוע" },
      { value: "strength_3_plus", label: "אימון כוח 3 פעמים בשבוע ומעלה" },
    ],
  },
  {
    id: "sleepQuality",
    title: "איך השינה שלך בזמן האחרון?",
    type: "single",
    options: [
      { value: "good", label: "בסדר" },
      { value: "sometimes", label: "מתעוררת לפעמים" },
      { value: "often", label: "מתעוררת הרבה" },
      { value: "big_problem", label: "אחת הבעיות הכי גדולות שלי" },
    ],
  },
  {
    id: "stressLoad",
    title: "כמה לחץ יש לך ביום-יום?",
    type: "single",
    options: [
      { value: "low", label: "נמוך" },
      { value: "medium", label: "בינוני" },
      { value: "high", label: "גבוה" },
      { value: "very_high", label: "גבוה מאוד" },
    ],
  },
  {
    id: "digestionPattern",
    title: "איך העיכול שלך?",
    type: "single",
    options: [
      { value: "comfortable", label: "לרוב נוח" },
      { value: "occasional", label: "נפיחות מדי פעם" },
      { value: "frequent", label: "נפיחות או אי נוחות תכופה" },
      { value: "daily", label: "משפיע עליי ביום-יום" },
    ],
  },
  {
    id: "primaryGoal",
    title: "מה המטרה העיקרית שלך עכשיו?",
    type: "single",
    options: [
      { value: "better_energy", label: "יותר אנרגיה" },
      { value: "better_sleep", label: "שינה טובה יותר" },
      { value: "body_composition", label: "הרכב גוף ושריר" },
      { value: "hot_flashes", label: "תמיכה בגלי חום או איזון הורמונלי" },
      { value: "better_digestion", label: "עיכול טוב יותר" },
    ],
  },
];

export type ProfileResult = {
  profile: Profile;
  title: string;
  summary: string;
  teaser: string;
  focus: { title: string; description: string }[];
  recommendations: {
    category: string;
    description: string;
    query: string;
  }[];
  rationale: string;
};

const buildResult = (profile: Profile): ProfileResult => {
  switch (profile) {
    case "muscle_loss":
      return {
        profile,
        title: profileHebrewLabels[profile],
        summary:
          "נראה שהשינוי אצלך קשור בעיקר להרכב גוף, כוח, ושימור שריר.",
        teaser:
          "התשובות שלך מצביעות על דפוס שדורש יותר תשומת לב לחלבון, כוח והתאוששות.",
        focus: [
          { title: "חלבון", description: "אבן הבניין המרכזית לשמירה על כוח." },
          { title: "אימון כוח", description: "הגירוי שהגוף חייב כדי לא לאבד מסה." },
          { title: "התאוששות", description: "המקום שבו השריר נבנה מחדש." },
          { title: "שימור מסת שריר", description: "המטרה העיקרית למניעת חולשה." },
        ],
        recommendations: [
          {
            category: "Protein",
            description: "תוספי חלבון ושייקים נוחים לשימוש יומיומי.",
            query: "protein powder women 45",
          },
          {
            category: "Creatine",
            description: "תמיכה בכוח, התאוששות והרכב גוף.",
            query: "creatine monohydrate",
          },
          {
            category: "Collagen",
            description: "תמיכה ברווחת הגוף ובשגרה קלה לשימוש.",
            query: "collagen peptides",
          },
          {
            category: "Omega-3",
            description: "שכבה בסיסית לתמיכה יומיומית.",
            query: "omega 3 supplement",
          },
        ],
        rationale:
          "כאשר פעילות, כוח והרכב גוף בולטים, לרוב כדאי להתחיל מתמיכה בשריר ולא רק ממסרים הורמונליים.",
      };
    case "hormonal":
      return {
        profile,
        title: profileHebrewLabels[profile],
        summary:
          "נראה שהסימפטומים שלך מתרכזים סביב גלי חום, שינה, ומצב רוח.",
        teaser:
          "הדפוס שלך מתאים למיקוד בתמיכה עדינה, קבועה, ולא בהבטחות דרמטיות.",
        focus: [
          { title: "שינה", description: "הבסיס לכל התאוששות ואיזון הורמונלי." },
          { title: "ויסות חום", description: "עזרה לגוף להתמודד עם גלי חום ביעילות." },
          { title: "הפחתת עומס", description: "הורדת הסטרס שמחמיר סימפטומים הורמונליים." },
          { title: "תמיכה עדינה", description: "לא להעמיס מוצרים, אלא לתת עזרה ממוקדת." },
        ],
        recommendations: [
          {
            category: "Magnesium",
            description: "אחד הצעדים הראשונים לתמיכה בשינה והרגעה.",
            query: "magnesium glycinate",
          },
          {
            category: "Menopause support",
            description: "פורמולות ממוקדות לנשים בגיל המעבר.",
            query: "menopause support supplement",
          },
          {
            category: "Vitamin D",
            description: "שכבת בסיס נפוצה לתמיכה כללית.",
            query: "vitamin d3 k2",
          },
          {
            category: "Omega-3",
            description: "תמיכה כללית נוספת לעומס יומיומי.",
            query: "omega 3 supplement",
          },
        ],
        rationale:
          "כשגלי חום ושינה דומיננטיים, הגיוני להתחיל בתמיכה עדינה ומסודרת לפני שמעמיסים מוצרים רבים.",
      };
    case "stress":
      return {
        profile,
        title: profileHebrewLabels[profile],
        summary:
          "נראה שעומס סטרס, עייפות ושינה לא יציבה הם הציר המרכזי אצלך.",
        teaser:
          "הדפוס שלך מציע להתחיל מהורדת עומס ושיפור התאוששות, לא רק מאנרגיה מהירה.",
        focus: [
          { title: "שינה", description: "כי עייפות ניהולית מתחילה מחוסר שינה איכותית." },
          { title: "ויסות סטרס", description: "עזרה למערכת העצבים לצאת ממצב הישרדות." },
          { title: "התאוששות", description: "בנייה מחדש של מאגרי האנרגיה המרוקנים." },
          { title: "ערנות יציבה", description: "תמיכה באנרגיה לאורך היום, בלי תנודות של קפאין." },
        ],
        recommendations: [
          {
            category: "Magnesium glycinate",
            description: "צעד בסיסי לשינה ולמתח.",
            query: "magnesium glycinate",
          },
          {
            category: "B-Complex",
            description: "תמיכה יומית כשעייפות היא הנושא המרכזי.",
            query: "b complex supplement",
          },
          {
            category: "L-Theanine",
            description: "תמיכה עדינה להרגעה וחדות.",
            query: "l theanine supplement",
          },
          {
            category: "Ashwagandha",
            description: "שכבה נוספת כשמתאים ולפי העדפה אישית.",
            query: "ashwagandha supplement",
          },
        ],
        rationale:
          "כשעומס הסטרס שולט, עדיף להתחיל משגרה שמורידה רעש לפני שמחפשים פתרון אחד גדול לכל דבר.",
      };
    case "gut_health":
    default:
      return {
        profile,
        title: profileHebrewLabels[profile],
        summary:
          "נראה שהעיכול והמעי הם חלק מרכזי מהתמונה הכוללת שלך.",
        teaser:
          "הדפוס שלך מציע להתחיל מהסדרה של מערכת העיכול והקלה על תחושת נפיחות.",
        focus: [
          { title: "עיכול", description: "הסדרה של פעילות מעיים תקינה." },
          { title: "נפיחות", description: "טיפול בתחושת הכבדות והאי-נוחות." },
          { title: "מיקרוביום", description: "איזון החיידקים הטובים למען העיכול." },
          { title: "שגרה פשוטה", description: "יצירת שגרה תזונתית שלא מעמיסה על הבטן." },
        ],
        recommendations: [
          {
            category: "Probiotics",
            description: "תמיכה יומיומית למעי ולשגרה.",
            query: "probiotics women",
          },
          {
            category: "Prebiotic fiber",
            description: "שכבת בסיס לתמיכה במערכת העיכול.",
            query: "prebiotic fiber",
          },
          {
            category: "Digestive enzymes",
            description: "שכבה אפשרית כשיש כבדות או אי נוחות.",
            query: "digestive enzymes",
          },
          {
            category: "Omega-3",
            description: "תמיכה משלימה לשגרה כוללת.",
            query: "omega 3 supplement",
          },
        ],
        rationale:
          "כשעיכול ונפיחות דומיננטיים, ההמלצה הכי טובה היא להתחיל מהבנה של דפוס ולא לזרוק סטאק גדול מדי.",
      };
  }
};

export const getProfileResult = (profile: Profile): ProfileResult =>
  buildResult(profile);

export const initialAnswers: QuizAnswers = {
  ageBand: "50-54",
  symptoms: [],
  activityLevel: "light",
  sleepQuality: "sometimes",
  stressLoad: "medium",
  digestionPattern: "occasional",
  primaryGoal: "better_energy",
};

export const scoreProfile = (answers: QuizAnswers): Profile => {
  const scores: Record<Profile, number> = {
    muscle_loss: 0,
    hormonal: 0,
    stress: 0,
    gut_health: 0,
  };

  const add = (profile: Profile, points: number) => {
    scores[profile] += points;
  };

  const age = answers.ageBand;
  if (age === "55-59" || age === "60+") {
    add("muscle_loss", 1);
    add("hormonal", 1);
  }

  answers.symptoms.forEach((symptom) => {
    switch (symptom) {
      case "weight_gain":
      case "muscle_weakness":
        add("muscle_loss", 3);
        break;
      case "hot_flashes":
      case "poor_sleep":
      case "mood_changes":
        add("hormonal", 3);
        break;
      case "low_energy":
      case "brain_fog":
        add("stress", 2);
        add("muscle_loss", 1);
        break;
      case "bloating":
        add("gut_health", 3);
        break;
    }
  });

  switch (answers.activityLevel) {
    case "no_exercise":
      add("muscle_loss", 2);
      break;
    case "light":
      add("stress", 1);
      break;
    case "strength_1_2":
    case "strength_3_plus":
      add("muscle_loss", 2);
      break;
  }

  switch (answers.sleepQuality) {
    case "often":
    case "big_problem":
      add("hormonal", 2);
      add("stress", 2);
      break;
    case "sometimes":
      add("stress", 1);
      break;
  }

  switch (answers.stressLoad) {
    case "high":
    case "very_high":
      add("stress", 3);
      break;
    case "medium":
      add("stress", 1);
      break;
  }

  switch (answers.digestionPattern) {
    case "occasional":
      add("gut_health", 1);
      break;
    case "frequent":
    case "daily":
      add("gut_health", 3);
      break;
  }

  switch (answers.primaryGoal) {
    case "better_energy":
      add("stress", 2);
      add("muscle_loss", 1);
      break;
    case "better_sleep":
      add("hormonal", 2);
      add("stress", 2);
      break;
    case "body_composition":
      add("muscle_loss", 3);
      break;
    case "hot_flashes":
      add("hormonal", 3);
      break;
    case "better_digestion":
      add("gut_health", 3);
      break;
  }

  const ordered = Object.entries(scores).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return (
      ["muscle_loss", "hormonal", "stress", "gut_health"].indexOf(
        a[0] as Profile,
      ) -
      ["muscle_loss", "hormonal", "stress", "gut_health"].indexOf(
        b[0] as Profile,
      )
    );
  });

  const top = ordered[0][0] as Profile;
  const second = ordered[1][0] as Profile;

  if (scores[top] === scores[second]) {
    switch (answers.primaryGoal) {
      case "body_composition":
        return "muscle_loss";
      case "hot_flashes":
        return "hormonal";
      case "better_sleep":
        return "hormonal";
      case "better_digestion":
        return "gut_health";
      case "better_energy":
      default:
        return scores.stress >= scores.muscle_loss ? "stress" : "muscle_loss";
    }
  }

  return top;
};

export const profileDisplay = (profile: Profile) => ({
  label: profileLabels[profile],
  hebrew: profileHebrewLabels[profile],
  slug: profile,
});
