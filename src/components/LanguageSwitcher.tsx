"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// Le nom de chaque langue, écrit dans sa propre langue
const labels: Record<string, string> = {
  fr: "Français",
  en: "English",
  pt: "Português",
  es: "Español",
};

export default function LanguageSwitcher() {
  const t = useTranslations("LanguageSwitcher");
  const locale = useLocale(); // la langue actuelle
  const pathname = usePathname(); // la page actuelle, sans la langue
  const router = useRouter();

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    // On reste sur la même page, mais dans la langue choisie
    router.replace(pathname, { locale: event.target.value });
  }

  return (
    <select
      value={locale}
      onChange={handleChange}
      aria-label={t("label")}
      className="rounded border border-gray-300 bg-transparent px-2 py-1 text-sm"
    >
      {routing.locales.map((code) => (
        <option key={code} value={code}>
          {labels[code]}
        </option>
      ))}
    </select>
  );
}