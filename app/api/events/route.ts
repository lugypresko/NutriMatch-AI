import { NextRequest, NextResponse } from "next/server";
import { appendRecord } from "@/lib/persistence";
import { getLandingVariant, HERO_VARIANT_COOKIE } from "@/lib/experiment";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      event?: string;
      properties?: Record<string, unknown>;
    };

    if (!body.event) {
      return NextResponse.json({ ok: false, error: "missing_event" }, { status: 400 });
    }

    const variantFromBody =
      typeof body.properties?.hero_variant === "string" ? body.properties.hero_variant : null;
    const variantFromCookie = req.cookies.get(HERO_VARIANT_COOKIE)?.value ?? null;
    const heroVariant = getLandingVariant(variantFromBody ?? variantFromCookie);

    const record = await appendRecord("events.json", {
      event: body.event,
      hero_variant: heroVariant,
      properties: {
        ...body.properties,
        hero_variant: heroVariant,
      },
    });

    return NextResponse.json({ ok: true, record });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "events_failed", message: String(error) },
      { status: 500 },
    );
  }
}
