"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { track } from "@/lib/analytics";
import { type QuizAnswers } from "@/lib/quiz";
import {
  buildPersonalizedReport,
  type ReportTemplateId,
  type PersonalizedReport,
} from "@/lib/report-engine";
import { Profile, profileDisplay } from "@/lib/site";
import Link from "next/link";

type QuizState = {
  profile: Profile;
  answers?: QuizAnswers;
  reportTemplateId?: string;
};

type Props = {
  profile: Profile;
};

export function ResultGate({ profile }: Props) {
  const [quizState, setQuizState] = useState<QuizState | null>(null);
  const [quizStateLoaded, setQuizStateLoaded] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [captured, setCaptured] = useState(false);
  const [quizSeen, setQuizSeen] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [acceptResultEmail, setAcceptResultEmail] = useState(false);
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);

  // Ref for scroll-depth tracking sentinel (placed at bottom of results)
  const scrollSentinelRef = useRef<HTMLDivElement>(null);

  const result = useMemo<PersonalizedReport>(
    () =>
      buildPersonalizedReport(
        profile,
        quizState?.answers,
        quizState?.reportTemplateId as ReportTemplateId | undefined,
      ),
    [profile, quizState],
  );

  useEffect(() => {
    if (!quizStateLoaded) return;

    track("page_view", {
      page_path: `/results/${profile}`,
      profile,
      report_template_id: result.templateId,
    });
  }, [profile, quizStateLoaded, result.templateId]);

  // Fire result_scroll once when user reaches the bottom of the page
  useEffect(() => {
    const sentinel = scrollSentinelRef.current;
    if (!sentinel || !quizStateLoaded) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void track("result_scroll", {
            profile,
            report_template_id: result.templateId,
            email_captured: captured,
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [profile, result.templateId, captured, quizStateLoaded]);

  useEffect(() => {
    const raw =
      typeof window !== "undefined" ? window.sessionStorage.getItem("quiz_state") : null;
    if (!raw) {
      setQuizStateLoaded(true);
      return;
    }
    try {
      const parsed = JSON.parse(raw) as QuizState;
      if (parsed.profile === profile) {
        setQuizState(parsed);
        setQuizSeen(true);
      }
    } catch {
      // Ignore malformed state.
    } finally {
      setQuizStateLoaded(true);
    }
  }, [profile]);

  const sendLead = async () => {
    if (!email.trim()) {
      setSubmittedMessage("צריך להזין כתובת אימייל תקינה.");
      return;
    }

    if (!acceptResultEmail || !privacyAcknowledged) {
      setSubmittedMessage("יש לאשר קבלת תוצאה במייל ואת מדיניות הפרטיות.");
      return;
    }

    setSubmittedMessage("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          firstName,
          profile,
          source: "quiz",
          acceptResultEmail,
          privacyAcknowledged,
          consentMarketing,
          reportTemplateId: result.templateId,
          quizAnswers: quizState?.answers,
        }),
      });

      if (!response.ok) {
        setSubmittedMessage("לא הצלחנו לשמור את האימייל. נסי שוב.");
        return;
      }

      await track("email_submit", {
        profile,
        source: "quiz",
        report_template_id: result.templateId,
      });

      setCaptured(true);
      setSubmittedMessage("הפרופיל נשמר ונשלח למסלול המעקב.");
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("lead_email", email);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const openRecommendation = async (category: string, query: string) => {
    await track("affiliate_click", {
      profile,
      category,
      placement: "result_page",
      report_template_id: result.templateId,
    });
    const url = `https://il.iherb.com/search?kw=${encodeURIComponent(query)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="result-shell">
      <div className="container">
        <div className="result-hero">
          <div className="result-panel">
            <div className="eyebrow">התוצאה שלך</div>
            <h1 style={{ marginTop: 10 }}>{result.title}</h1>
            <p className="lede" style={{ marginTop: 14 }}>
              {result.summary}
            </p>

            <div className="divider" />

            <div className="product" style={{ marginBottom: 16 }}>
              <strong>{result.templateLabel}</strong>
              <span className="muted">{result.recommendationPrelude}</span>
            </div>

            <p className="muted" style={{ marginBottom: 10 }}>
              {result.teaser}
            </p>
            <p className="small-note">
              {profileDisplay(profile).label} מיועד לתת לך כיוון, לא אבחון.
            </p>

            <div className="divider" />

            <div className="field">
              <label htmlFor="email" className="small-note">
                לאן לשלוח את הפרופיל המלא שלך?
              </label>
              <input
                id="email"
                className="input"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="field" style={{ marginTop: 12 }}>
              <label htmlFor="firstName" className="small-note">
                שם פרטי (אופציונלי)
              </label>
              <input
                id="firstName"
                className="input"
                type="text"
                autoComplete="given-name"
                placeholder="למשל מיכל"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
              />
            </div>

            <div className="stack" style={{ marginTop: 16 }}>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={acceptResultEmail}
                  onChange={(event) => setAcceptResultEmail(event.target.checked)}
                />
                <span>שלחי לי את הפרופיל האישי שלי למייל.</span>
              </label>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={privacyAcknowledged}
                  onChange={(event) => setPrivacyAcknowledged(event.target.checked)}
                />
                <span>
                  קראתי את <Link href="/privacy">מדיניות הפרטיות</Link>.
                </span>
              </label>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={consentMarketing}
                  onChange={(event) => setConsentMarketing(event.target.checked)}
                />
                <span>אשמח לקבל תכנים ועדכונים רלוונטיים (אופציונלי).</span>
              </label>
            </div>

            <div className="inline" style={{ marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={sendLead}
                disabled={submitting}
              >
                {captured ? "הפרופיל נשמר ✓" : "שלחי לי את הדוח המלא"}
                {captured ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
              </button>
              <p className="small-note" style={{ maxWidth: 320 }}>
                מידע חינוכי בלבד. חלק מהקישורים הם קישורי שותפים.
              </p>
            </div>

            {submittedMessage ? (
              <p className="small-note" style={{ marginTop: 12, color: "var(--accent-strong)" }}>
                {submittedMessage}
              </p>
            ) : null}
          </div>

          <div className="result-panel">
            <div className="eyebrow">מה כדאי לבדוק קודם</div>
            <p className="muted" style={{ marginTop: 8 }}>
              כדי לא להעמיס, אנחנו מציעים להתמקד כרגע רק בתחומים הבאים, ולראות אם יש שיפור אחרי חודש:
            </p>
            <div className="stack" style={{ marginTop: 16 }}>
              {result.focus.map((item) => (
                <div key={item.title} className="product" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ marginTop: 2 }}>
                    <CheckCircle2 size={18} style={{ color: "var(--accent-strong, #000)" }} />
                  </div>
                  <div>
                    <strong>{item.title}</strong>
                    <p className="muted" style={{ marginTop: 4, lineHeight: 1.4 }}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="section">
          <div className="panel">
            <div className="eyebrow">הדוח המלא</div>
            <h2 style={{ marginTop: 8 }}>הציר המרכזי שלך</h2>
            <p className="muted" style={{ marginTop: 10 }}>
              {captured ? result.rationale : "פתחי את הדוח המלא אחרי אישור קבלת התוצאה במייל."}
            </p>
            <div className="divider" />
            {captured ? (
              <>
                <p className="small-note" style={{ marginBottom: 12 }}>
                  חלק מהקישורים באתר הם קישורי שותפים. ייתכן שנקבל עמלה אם תבחרי לרכוש
                  דרכם, ללא עלות נוספת עבורך.
                </p>
                <div
                  className="profiles"
                  style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
                >
                  {result.recommendations.map((item) => (
                    <div key={item.category} className="product">
                      <div className="product-head">
                        <div>
                          <span className="badge">{item.category}</span>
                          <h3 style={{ marginTop: 10 }}>{item.description}</h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => openRecommendation(item.category, item.query)}
                      >
                        לראות ב-iHerb <ExternalLink size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="product">
                <strong>כמעט שם.</strong>
                <p className="muted">
                  {quizSeen
                    ? "הפרופיל שלך מוכן. רק אימייל כדי לשלוח לך אותו ולפתוח את ההמלצות."
                    : "מלאי קודם את השאלון כדי לקבל את הפרופיל האישי שלך."}
                </p>
              </div>
            )}
          </div>
        </div>
        {/* Scroll-depth sentinel — triggers result_scroll event */}
        <div ref={scrollSentinelRef} aria-hidden="true" style={{ height: 1 }} />
      </div>
    </section>
  );
}
