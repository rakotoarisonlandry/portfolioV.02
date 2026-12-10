export type SkillGroup = {
  group: { fr: string; en: string };
  items: string[];
};

// Ajouter ici les nouvelles compétences : elles apparaissent dans le bandeau de l'accueil.
export const skills: SkillGroup[] = [
  { group: { fr: "Front-end", en: "Front-end" }, items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"] },
  { group: { fr: "Mobile", en: "Mobile" }, items: ["React Native", "Expo"] },
  { group: { fr: "Back-end & données", en: "Back-end & data" }, items: ["Node.js", "API REST", "Supabase", "MySQL", "Stripe"] },
  { group: { fr: "Outils", en: "Tools" }, items: ["Turborepo", "pnpm", "Git"] },
];
