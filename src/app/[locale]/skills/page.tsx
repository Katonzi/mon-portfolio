import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import TechnologyBadge from "@/components/TechnologyBadge";
import CtaBand from "@/components/CtaBand";
import ScrollReveal from "@/components/ScrollReveal";
import { skillGroups } from "@/data/skills";
import { processSteps } from "@/data/process";

const skillsHeroImages = [
  {
    key: "python",
    src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85",
  },
  {
    key: "ai",
    src: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=1200&q=85",
  },
  {
    key: "cloud",
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
  },
  {
    key: "broadcast",
    src: "https://images.unsplash.com/photo-1768222935380-0a3a76fbb42e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    key: "databases",
    src: "/images/database-schema.svg",
  },
] as const;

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
      <section className="full-bleed relative isolate overflow-hidden bg-marine text-white">
        <div
          aria-hidden="true"
          className="hero-grid pointer-events-none absolute inset-0 opacity-50"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12 lg:py-20">
          <ScrollReveal variant="left" className="max-w-xl">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              {t("intro")}
            </p>
          </ScrollReveal>

          <ScrollReveal
            variant="scale"
            delay={140}
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {skillsHeroImages.map((image, index) => (
              <figure
                key={image.key}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-white/10 shadow-lg sm:rounded-2xl"
              >
                <Image
                  src={image.src}
                  alt={t(`images.${image.key}.alt`)}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 30vw, 45vw"
                  unoptimized
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-marine/90 via-marine/10 to-transparent"
                />
                <figcaption className="absolute inset-x-3 bottom-3 text-xs font-semibold text-white sm:inset-x-4 sm:bottom-4 sm:text-sm">
                  {t(`images.${image.key}.label`)}
                </figcaption>
              </figure>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Technologies, par domaine */}
      <div className="space-y-5 border-t border-line pt-10">
        {skillGroups.map((group, groupIndex) => (
          <ScrollReveal
            key={group.key}
            variant={groupIndex % 2 === 0 ? "left" : "right"}
            className="group"
          >
            <section className="group grid gap-6 rounded-2xl border border-line bg-surface p-5 shadow-sm transition duration-300 hover:border-cobalt/30 hover:shadow-lg motion-safe:hover:-translate-y-1 sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cobalt/10 font-display text-sm font-semibold tracking-wider text-cobalt">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-2xl font-semibold">
                    {t(`groups.${group.key}.title`)}
                  </h2>
                  <p className="mt-3 max-w-sm leading-7 text-muted">
                    {t(`groups.${group.key}.description`)}
                  </p>
                </div>
              </div>

              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {group.technologies.map((tech) => (
                  <li key={tech}>
                    <TechnologyBadge name={tech} />
                  </li>
                ))}
              </ul>
            </section>
          </ScrollReveal>
        ))}
      </div>

      {/* Méthode de travail */}
      <section className="py-16 sm:py-24">
        <ScrollReveal variant="blur" className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">{p("title")}</h2>
          <p className="mt-4 text-lg leading-7 text-muted">{p("intro")}</p>
        </ScrollReveal>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step}>
              <ScrollReveal
                variant="up"
                delay={index * 90}
                className="group h-full rounded-2xl border border-line bg-surface p-6 shadow-sm transition duration-300 hover:border-cobalt/30 hover:shadow-lg motion-safe:hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-marine font-display text-sm font-semibold text-white transition-colors group-hover:bg-cobalt">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-4 h-px flex-1 bg-line transition-colors group-hover:bg-cobalt/40"
                  />
                </div>
                <h3 className="mt-6 text-xl font-semibold">
                  {p(`steps.${step}.title`)}
                </h3>
                <p className="mt-3 leading-7 text-muted">
                  {p(`steps.${step}.text`)}
                </p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}