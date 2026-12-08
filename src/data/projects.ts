// Les projets affichés sur la page "Réalisations".
// slug : identifiant court, sans espace ni accent. Il sert aussi de clé
//        pour retrouver les textes dans messages/*.json.
// image : facultative. Un fichier du dossier "public", par exemple
//         "/images/projects/mon-projet.jpg". Sans image, un cadre bleu neutre s'affiche.
// Pour ajouter un projet : ajouter un bloc ici, puis ses textes dans les quatre
// fichiers de langue, puis lancer "npm run check".
type Project = {
  slug: string;
  year: number;
  technologies: string[];
  image?: string;
  imageFit?: "cover" | "contain";
};

export const projects: Project[] = [
  {
    slug: "aurora",
    year: 2025,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/aurora.jpg",
  },
  {
    slug: "with-god",
    year: 2026,
    technologies: ["Node.js", "MySQL", "React", "React Native"],
    image: "/images/with-god.png",
    imageFit: "contain",
  },
];