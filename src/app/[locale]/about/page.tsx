import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import Portrait from "@/components/Portrait";
import ScrollReveal from "@/components/ScrollReveal";

const educationSections = [
  { key: "school", entries: ["primary", "secondary", "humanities"] },
  { key: "academic", entries: ["scienceTechnology", "economicsManagement"] },
  {
    key: "training",
    entries: ["leadership", "bibleCourse", "webDevelopment", "tvControlRoom"],
  },
] as const;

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
        <ScrollReveal variant="left" className="max-w-prose space-y-6 text-lg leading-relaxed">
          <p>{t("p0")}</p>
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
          <p>{t("p3")}</p>
        </ScrollReveal>

        <ScrollReveal variant="right" delay={120}>
          <Portrait alt={s("photoAlt")} src="/images/denis.jpg" />
        </ScrollReveal>
      </div>

      <section className="border-t border-line py-12 sm:py-16">
        <ScrollReveal variant="blur" className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            {t("journey.title")}
          </h2>
          <p className="mt-4 leading-7 text-muted">{t("journey.intro")}</p>
        </ScrollReveal>

        <div
          key={locale}
          className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {educationSections.map((section, sectionIndex) => (
            <ScrollReveal
              key={section.key}
              variant="up"
              delay={sectionIndex * 100}
            >
              <details className="group rounded-2xl border border-line bg-surface transition-colors open:border-cobalt/40 open:shadow-lg">
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cobalt/10 font-display text-sm font-semibold tracking-widest text-cobalt"
                  >
                    {String(sectionIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold sm:text-lg">
                      {t(`journey.sections.${section.key}.title`)}
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      {t("journey.openHint")}
                    </span>
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m6 9 6 6 6-6"
                    />
                  </svg>
                </summary>

                <div className="border-t border-line px-5 py-5 sm:px-6 sm:py-6">
                  <ol className="space-y-5">
                    {section.entries.map((entry) => (
                      <li
                        key={entry}
                        className="relative border-l border-line pl-5 last:border-transparent"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-cobalt ring-4 ring-surface"
                        />
                        <p className="text-sm font-medium text-cobalt">
                          {t(
                            `journey.sections.${section.key}.entries.${entry}.period`
                          )}
                        </p>
                        <h3 className="mt-1 font-semibold">
                          {t(
                            `journey.sections.${section.key}.entries.${entry}.institution`
                          )}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted">
                          {t(
                            `journey.sections.${section.key}.entries.${entry}.details`
                          )}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}