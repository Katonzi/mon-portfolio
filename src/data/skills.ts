// Les groupes de compétences affichés sur la page "Compétences".
// "key" renvoie vers les textes dans messages/*.json (SkillsPage > groups).
export const skillGroups = [
  {
    key: "frontend",
    technologies: [
      "JavaScript",
      "React",
      "React Native",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    key: "backend",
    technologies: ["Python", "Django", "Node.js", "Express", "ASP.NET"],
  },
  {
    key: "tools",
    technologies: ["Git", "GitHub", "GitLab", "Vercel"],
  },
  {
    key: "database",
    technologies: ["MySQL", "PostgreSQL", "SQLite", "SQL Server", "Oracle"],
  },
] as const;