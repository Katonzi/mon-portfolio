import { getTranslations } from "next-intl/server";

export default async function Footer() {
  const common = await getTranslations("Common");
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-8 text-sm text-muted sm:px-8">
        © {year} {common("brand")}. {t("rights")}
      </div>
    </footer>
  );
}