// Les pages du menu principal. Pour ajouter une page, ajouter une ligne ici
// (et son texte dans messages/*.json, section "Nav").
export const navItems = [
  { key: "home", href: "/" },
  { key: "skills", href: "/skills" },
  { key: "projects", href: "/projects" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;