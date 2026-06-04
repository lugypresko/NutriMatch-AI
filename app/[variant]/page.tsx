import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing-page";
import {
  getLandingVariantConfig,
  isExperimentVariant,
  landingVariants,
} from "@/lib/experiment";

type Props = {
  params: Promise<{ variant: string }>;
};

export function generateStaticParams() {
  return landingVariants.map((variant) => ({ variant: variant.id }));
}

export async function generateMetadata({ params }: Props) {
  const resolved = await params;
  const variant = getLandingVariantConfig(resolved.variant);
  return {
    title: `${variant.label} | ${variant.headline.slice(0, 42)}...`,
  };
}

export default async function LandingVariantPage({ params }: Props) {
  const resolved = await params;

  if (!isExperimentVariant(resolved.variant)) {
    notFound();
  }

  return <LandingPage variant={getLandingVariantConfig(resolved.variant)} />;
}

