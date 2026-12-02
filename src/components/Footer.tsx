import { getTranslations } from "next-intl/server";

export default async function Footer() {
  const common = await getTranslations("Common");
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200">
      <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-gray-500">
        © {year} {common("brand")}. {t("rights")}
      </div>
    </footer>
  );
}