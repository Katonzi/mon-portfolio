import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("HomePage");

  return (
    <section className="py-16 sm:py-24 lg:py-32">
      <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
        {t("title")}
      </h1>

      <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
        {t("subtitle")}
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/projects"
          className="inline-flex items-center justify-center rounded-md bg-cobalt px-6 py-3 font-medium text-white transition-colors hover:bg-ink"
        >
          {t("ctaProjects")}
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-md border border-line bg-surface px-6 py-3 font-medium text-ink transition-colors hover:border-ink"
        >
          {t("ctaContact")}
        </Link>
      </div>
    </section>
  );
}