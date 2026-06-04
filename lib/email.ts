import { type QuizAnswers } from "@/lib/quiz";
import {
  buildPersonalizedReport,
  type ReportTemplateId,
} from "@/lib/report-engine";
import type { Profile } from "@/lib/site";
import { site } from "@/lib/site";

export function renderResultEmail(
  profile: Profile,
  email: string,
  reportTemplateId?: ReportTemplateId,
  answers?: QuizAnswers,
) {
  const result = buildPersonalizedReport(profile, answers, reportTemplateId);

  return {
    subject: `${site.name} - ${result.title}`,
    html: `<!doctype html>
<html lang="he" dir="rtl">
  <body style="font-family: Arial, sans-serif; background:#f7f4ee; margin:0; padding:24px; color:#1f2937;">
    <div style="max-width:640px; margin:0 auto; background:#fffdf8; border:1px solid rgba(31,41,55,0.12); border-radius:20px; padding:28px;">
      <p style="margin:0 0 12px; color:#0f766e; font-weight:700;">${site.name}</p>
      <h1 style="margin:0 0 14px; font-size:28px; line-height:1.1;">הפרופיל שלך מוכן</h1>
      <p style="margin:0 0 16px; line-height:1.8;">${email}, התשובות שלך מצביעות על: <strong>${result.title}</strong>.</p>
      <p style="margin:0 0 20px; line-height:1.8;">${result.summary}</p>
      <p style="margin:0 0 16px; line-height:1.8;"><strong>${result.templateLabel}:</strong> ${result.recommendationPrelude}</p>
      <p style="margin:0 0 14px; line-height:1.8;">${result.rationale}</p>
      <p style="margin:0 0 8px; font-weight:700;">השלבים הבאים:</p>
      <ul style="margin:0 0 20px; padding-inline-start:20px; line-height:1.8;">
        ${result.focus.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <p style="margin:0; line-height:1.7; color:#5b6472;">מידע חינוכי בלבד. אם את לוקחת תרופות, בהריון, מניקה או מתמודדת עם מצב רפואי, מומלץ להתייעץ עם איש מקצוע.</p>
    </div>
  </body>
</html>`,
  };
}
