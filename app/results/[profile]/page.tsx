import { ResultGate } from "@/components/result-gate";
import { slugToProfile } from "@/lib/site";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ profile: string }>;
}) {
  const { profile } = await params;
  return <ResultGate profile={slugToProfile(profile)} />;
}
