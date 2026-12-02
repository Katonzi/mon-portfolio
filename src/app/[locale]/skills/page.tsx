import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import { skillGroups } from "@/data/skills";

export default async function SkillsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("SkillsPage");

  return (
    <>
      <PageIntro title={t("title")} intro={t("intro")} />

      <div className="border-t border-line">
        {skillGroups.map((group) => (
          <section
            key={group.key}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-3 md:gap-8"
          >
            <h2 className="text-2xl font-semibold">
              {t(`groups.${group.key}.title`)}
            </h2>

            <div className="md:col-span-2">
              <p className="max-w-prose text-muted">
                {t(`groups.${group.key}.description`)}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line bg-surface px-3 py-1 text-sm"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}