import { NextRequest, NextResponse } from "next/server";
import {
  HERO_VARIANT_COOKIE,
  EXPERIMENT_TTL_SECONDS,
  isExperimentVariant,
  randomLandingVariant,
} from "@/lib/experiment";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const existing = request.cookies.get(HERO_VARIANT_COOKIE)?.value;
  const hasKnownVariant = isExperimentVariant(existing);
  const pathVariant = pathname.split("/")[1];

  if (pathname === "/") {
    const variant = hasKnownVariant ? existing! : randomLandingVariant();
    const response = NextResponse.redirect(new URL(`/${variant}`, request.url));
    response.cookies.set(HERO_VARIANT_COOKIE, variant, {
      path: "/",
      maxAge: EXPERIMENT_TTL_SECONDS,
      sameSite: "lax",
    });
    return response;
  }

  if (isExperimentVariant(pathVariant)) {
    const response = NextResponse.next();
    response.cookies.set(HERO_VARIANT_COOKIE, pathVariant, {
      path: "/",
      maxAge: EXPERIMENT_TTL_SECONDS,
      sameSite: "lax",
    });
    return response;
  }

  if (!hasKnownVariant) {
    const variant = randomLandingVariant();
    const response = NextResponse.next();
    response.cookies.set(HERO_VARIANT_COOKIE, variant, {
      path: "/",
      maxAge: EXPERIMENT_TTL_SECONDS,
      sameSite: "lax",
    });
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.).*)"],
};
