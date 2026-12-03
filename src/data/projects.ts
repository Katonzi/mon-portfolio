// Les projets affichés sur la page "Réalisations".
// "slug" : identifiant court, sans espace ni accent. Il sert aussi de clé
// pour retrouver les textes dans messages/*.json (ProjectsPage > items).
// Pour ajouter un projet : ajouter une ligne ici, puis ses textes dans
// les quatre fichiers de langue.
export const projects = [
  {
    slug: "exemple-un",
    year: 2026,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "exemple-deux",
    year: 2025,
    technologies: ["React", "Python", "Node js"],
  },
] as const;