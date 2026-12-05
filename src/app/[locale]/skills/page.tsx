import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import TechnologyBadge from "@/components/TechnologyBadge";
import CtaBand from "@/components/CtaBand";
import { skillGroups } from "@/data/skills";
import { processSteps } from "@/data/process";

export default async function SkillsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("SkillsPage");
  const p = await getTranslations("SkillsProcess");

  return (
    <>
      <PageIntro title={t("title")} intro={t("intro")} />

      {/* Technologies, par domaine */}
      <div className="border-t border-line">
        {skillGroups.map((group) => (
          <section
            key={group.key}
            className="grid gap-6 border-b border-line py-10 md:grid-cols-3 md:gap-10"
          >
            <div>
              <h2 className="text-2xl font-semibold">
                {t(`groups.${group.key}.title`)}
              </h2>
              <p className="mt-3 max-w-sm text-muted">
                {t(`groups.${group.key}.description`)}
              </p>
            </div>

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:col-span-2">
              {group.technologies.map((tech) => (
                <li key={tech}>
                  <TechnologyBadge name={tech} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Méthode de travail */}
      <section className="py-16 sm:py-24">
        <h2 className="text-3xl font-semibold sm:text-4xl">{p("title")}</h2>
        <p className="mt-4 max-w-xl text-lg text-muted">{p("intro")}</p>

        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step} className="border-t border-ink pt-5">
              <span className="font-display text-3xl font-semibold text-cobalt">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-semibold">
                {p(`steps.${step}.title`)}
              </h3>
              <p className="mt-3 text-muted">{p(`steps.${step}.text`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}