import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  // La langue demandée par l'adresse (/fr, /en...)
  const requested = await requestLocale;

  // Si elle est valide on la garde, sinon on retombe sur le français
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    // Charge le fichier de textes correspondant : messages/fr.json, etc.
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});