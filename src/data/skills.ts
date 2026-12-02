// Les groupes de compétences affichés sur la page "Compétences".
// "key" renvoie vers les textes dans messages/*.json (SkillsPage > groups).
export const skillGroups = [
  {
    key: "frontend",
    technologies: ["JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    key: "backend",
    technologies: ["Python"],
  },
  {
    key: "tools",
    technologies: ["Git", "GitHub", "Vercel"],
  },
] as const;