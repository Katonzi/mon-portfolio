import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Les langues supportées par le site
  locales: ["fr", "en", "pt", "es"],

  // La langue utilisée par défaut
  defaultLocale: "fr",

  // Ne pas deviner la langue d'après le navigateur du visiteur
  localeDetection: false,
});  