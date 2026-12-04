import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import Portrait from "@/components/Portrait";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("AboutPage");
  const s = await getTranslations("HomeSections"); // pour le texte alternatif de la photo

  return (
    <>
      <PageIntro title={t("title")} />

      <div className="grid gap-10 pb-8 md:grid-cols-[1fr_20rem] md:gap-16 lg:grid-cols-[1fr_24rem]">
        <div className="max-w-prose space-y-6 text-lg leading-relaxed">
          <p>{t("p0")}</p>
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
          <p>{t("p3")}</p>
        </div>

        <Portrait alt={s("photoAlt")} />
      </div>
    </>
  );
}