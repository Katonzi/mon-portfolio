import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("AboutPage");

  return (
    <>
      <PageIntro title={t("title")} />

      <div className="max-w-prose space-y-6 pb-8 text-lg leading-relaxed">
        <p>{t("p1")}</p>
        <p>{t("p2")}</p>
        <p>{t("p3")}</p>
      </div>
    </>
  );
}