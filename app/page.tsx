import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { HERO_VARIANT_COOKIE, getLandingVariant, randomLandingVariant } from "@/lib/experiment";

export default async function HomePage() {
  const cookieStore = await cookies();
  const variant = getLandingVariant(cookieStore.get(HERO_VARIANT_COOKIE)?.value ?? randomLandingVariant());
  redirect(`/${variant}`);
}
