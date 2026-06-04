import { NextRequest, NextResponse } from "next/server";
import { appendRecord } from "@/lib/persistence";
import { renderResultEmail } from "@/lib/email";
import { getLandingVariant, HERO_VARIANT_COOKIE } from "@/lib/experiment";
import type { QuizAnswers } from "@/lib/quiz";
import { isReportTemplateId } from "@/lib/report-engine";
import { profiles, type Profile } from "@/lib/site";

export const runtime = "nodejs";

const profileSet = new Set<Profile>(profiles);

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      email?: string;
      firstName?: string;
      profile?: Profile;
      source?: string;
      acceptResultEmail?: boolean;
      privacyAcknowledged?: boolean;
      consentMarketing?: boolean;
      hero_variant?: string;
      reportTemplateId?: string;
      quizAnswers?: QuizAnswers;
    };

    if (!body.email || !body.email.includes("@")) {
      return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
    }

    if (!body.profile || !profileSet.has(body.profile)) {
      return NextResponse.json({ ok: false, error: "invalid_profile" }, { status: 400 });
    }

    if (!body.acceptResultEmail || !body.privacyAcknowledged) {
      return NextResponse.json(
        { ok: false, error: "missing_consent" },
        { status: 400 },
      );
    }

    const variantFromCookie = req.cookies.get(HERO_VARIANT_COOKIE)?.value ?? null;
    const heroVariant = getLandingVariant(body.hero_variant ?? variantFromCookie);
    const reportTemplateId = isReportTemplateId(body.reportTemplateId)
      ? body.reportTemplateId
      : undefined;

    const lead = await appendRecord("leads.json", {
      email: body.email,
      firstName: body.firstName ?? "",
      profile: body.profile,
      source: body.source ?? "unknown",
      acceptResultEmail: body.acceptResultEmail,
      privacyAcknowledged: body.privacyAcknowledged,
      consentMarketing: body.consentMarketing ?? false,
      hero_variant: heroVariant,
      reportTemplateId: body.reportTemplateId ?? "",
    });

    const email = renderResultEmail(
      body.profile,
      body.email,
      reportTemplateId,
      body.quizAnswers,
    );
    await appendRecord("outbox.json", {
      to: body.email,
      subject: email.subject,
      html: email.html,
      leadId: lead.createdAt,
    });

    return NextResponse.json({ ok: true, lead });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "lead_failed", message: String(error) },
      { status: 500 },
    );
  }
}
