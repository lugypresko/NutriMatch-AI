import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { ExperimentBootstrap } from "@/components/experiment-bootstrap";
import { PageView } from "@/components/page-view";
import { site } from "@/lib/site";
import { type LandingVariantConfig } from "@/lib/experiment";

const highlights = [
  "נבנה בדיוק לגוף שלך בגיל הזה",
  "בלי התחייבות",
  "בלי פרסומת. בלי דרמה.",
];

const steps = [
  {
    title: "עני על 7 שאלות. רק מה שבאמת חשוב.",
    body: "אין פה שאלות מיותרות. רק מה שצריך כדי להבין אם הכיוון שלך הוא שריר, הורמונלי, סטרס או עיכול.",
  },
  {
    title: "תקבלי דפוס אחד, לא רשימת קניות.",
    body: "המערכת בוחרת פרופיל אחד שמתאים לך ומציגה אותו בצורה ברורה, בלי בלבול עם קטלוג ענק.",
  },
  {
    title: "תתחילי מכיוון אחד. תמשיכי רק אם זה מרגיש נכון.",
    body: "תראי המלצות בקטגוריות רלוונטיות ותחליטי בעצמך אם ללכת לשם.",
  },
];

const profiles = [
  {
    title: "שמירה על שריר",
    copy: "כשהגוף משתנה ולא הצלחת להסביר למה, לרוב מתחילים כאן.",
  },
  {
    title: "הורמונלי ושינה",
    copy: "כשהלילות הפכו לשדה מוקשים. גלי חום, יקיצות, ועצבנות ביום שאחרי.",
  },
  {
    title: "סטרס ואנרגיה",
    copy: "כשאת עושה הכל ואין ממה לחיות. עייפות שלא עוברת גם אחרי שינה.",
  },
  {
    title: "עיכול ומעי",
    copy: "כשהבטן מנהלת את היום שלך, ולא להיפך.",
  },
];

type Props = {
  variant: LandingVariantConfig;
};

export function LandingPage({ variant }: Props) {
  return (
    <div className="page">
      <ExperimentBootstrap variant={variant.id} />
      <PageView path={variant.path} />

      <section className="hero-story" aria-label="Hero">
        <div className="hero-story-media">
          <Image
            src="/hero.jpg?v=2"
            alt="אישה בת חמישים בבוקר עם קפה ביד ומבט מותש"
            fill
            unoptimized
            priority
            sizes="100vw"
          />
          <div className="hero-story-overlay" />
        </div>

        <div className="container hero-story-content">
          <div className="hero-story-copy">
            <div className="eyebrow">{site.name}</div>
            <p className="hero-age">{variant.heroAge}</p>
            <h1>{variant.headline}</h1>

            <div className="thought-stack" aria-label="רשימת מחשבות">
              {variant.thoughts.map((thought) => (
                <p key={thought}>"{thought}"</p>
              ))}
            </div>

            <p className="hero-claim">{variant.claim}</p>

            <div className="cta-row">
              <Link href="/quiz" className="btn btn-primary">
                להתחלת השאלון <ArrowRight size={18} />
              </Link>
              <Link href="#how-it-works" className="btn btn-secondary">
                איך זה עובד <Sparkles size={18} />
              </Link>
            </div>

            <div className="meta-row">
              {highlights.map((item) => (
                <span key={item} className="chip">
                  <Check size={14} style={{ verticalAlign: "text-bottom" }} /> {item}
                </span>
              ))}
            </div>

            <p className="small-note" style={{ marginTop: 8 }}>
              7 שאלות. פרופיל אחד. כיוון ברור.
            </p>
            <p className="small-note danger-note" style={{ marginTop: 4 }}>
              מידע חינוכי בלבד. חלק מהקישורים הם קישורי שותפים.
            </p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section">
        <div className="container">
          <div className="panel">
            <div className="eyebrow">איך זה עובד</div>
            <h2>שלוש דקות שמחליפות שעה בגוגל.</h2>
            <p className="muted" style={{ marginTop: 8 }}>
              בנינו שאלון קצר שמצמצם את הבלבול. במקום לנחש מה נכון לגוף שלך, תקבלי כיוון אחד ברור שמתאים לדפוס שזיהינו.
            </p>
            <div className="divider" />
            <div className="steps">
              {steps.map((step, index) => (
                <div key={step.title} className="step">
                  <div className="index">0{index + 1}</div>
                  <h3>{step.title}</h3>
                  <p className="muted">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="panel">
            <div className="eyebrow">ארבעת הפרופילים</div>
            <h2>לא קטלוג. דפוס אחד בכל פעם.</h2>
            <div className="divider" />
            <div className="profiles">
              {profiles.map((profile) => (
                <div key={profile.title} className="profile-card">
                  <strong>{profile.title}</strong>
                  <p className="muted">{profile.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="panel">
            <div className="eyebrow">שקיפות מלאה</div>
            <h2>בדיוק מה שרואים, לא פחות ולא יותר.</h2>
            <p className="muted">
              אין כאן מנוי, לא login, לא מאגר רפואי. יש שאלון, פרופיל, וקישורים לקניות ב-iHerb.
              חלק מהם קישורי שותפים — ייתכן שנקבל עמלה אם תבחרי לרכוש דרכם, ללא עלות נוספת עבורך. זה הכל.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="panel">
            <div className="eyebrow">סיכום</div>
            <h2>אם את מרגישה שמשהו השתנה — כנראה שמשהו באמת השתנה.</h2>
            <div className="inline" style={{ marginTop: 14 }}>
              <Link href="/quiz" className="btn btn-primary">
                להתחיל עכשיו <ArrowRight size={18} />
              </Link>
              <p className="small-note" style={{ maxWidth: 420 }}>
                הפרופיל שמתקבל הוא כיוון חינוכי בלבד, לא אבחון רפואי.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
