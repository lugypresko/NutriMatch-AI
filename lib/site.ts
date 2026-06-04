export const site = {
  name: "The Menopause Myth",
  title: "The Menopause Myth | Quiz for women 45+",
  description:
    "Hebrew educational quiz for Israeli women 45+ to understand body changes, energy, sleep, mood, weight, and composition.",
  locale: "he-IL",
  operatorName: "The Menopause Myth",
  ownerName: "[שם מלא]",
  contactEmail: "[מייל]",
  retention: {
    leadsMonths: 24,
    analyticsMonths: 26,
  },
  vendors: [
    "Vercel",
    "Local browser storage for hero_variant assignment",
    "Local JSON event and lead storage on the server",
  ],
};

export const acquisitionChannels = {
  primary: "Facebook groups",
  secondary: "TikTok/Reels",
} as const;

export const profiles = ["muscle_loss", "hormonal", "stress", "gut_health"] as const;
export type Profile = (typeof profiles)[number];

export const profileLabels: Record<Profile, string> = {
  muscle_loss: "Muscle Loss Type",
  hormonal: "Hormonal Type",
  stress: "Stress Type",
  gut_health: "Gut Health Type",
};

export const profileHebrewLabels: Record<Profile, string> = {
  muscle_loss: "פרופיל שמירה על שריר",
  hormonal: "פרופיל הורמונלי",
  stress: "פרופיל עומס סטרס",
  gut_health: "פרופיל עיכול ומעי",
};

export const profileSlugs: Record<Profile, string> = {
  muscle_loss: "muscle-loss",
  hormonal: "hormonal",
  stress: "stress",
  gut_health: "gut-health",
};

export const slugToProfile = (slug: string): Profile => {
  const entry = Object.entries(profileSlugs).find(([, value]) => value === slug);
  return (entry?.[0] as Profile) ?? "stress";
};

export const profileDisplay = (profile: Profile) => ({
  label: profileLabels[profile],
  hebrew: profileHebrewLabels[profile],
  slug: profile,
});
