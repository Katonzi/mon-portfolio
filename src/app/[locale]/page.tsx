import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeroBackground from "@/components/HeroBackground";
import ScrollReveal from "@/components/ScrollReveal";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("HomePage");
  const s = await getTranslations("HomeSections");
  const tProjects = await getTranslations("ProjectsPage");

  return (
    <>
      {/* 1. Bannière : pleine largeur, fond bleu */}
      <section className="full-bleed relative isolate overflow-hidden bg-marine text-white">
        <HeroBackground />

        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-36">
          <ScrollReveal variant="left" duration={1800} waitForIntro>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              {t("title")}
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={450} duration={1800} waitForIntro>
            <p className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl">
              {t("subtitle")}
            </p>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={900} duration={1500} waitForIntro>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-medium text-marine transition-colors hover:bg-paper focus-visible:outline-white"
              >
                {t("ctaProjects")}
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:border-white focus-visible:outline-white"
              >
                {t("ctaContact")}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Ce que je fais */}
      <section className="py-16 sm:py-24">
        <ScrollReveal variant="up">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">
            {s("services.title")}
          </h2>
        </ScrollReveal>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((key, index) => (
            <li key={key}>
              <ScrollReveal
                variant="up"
                delay={index * 110}
                className="group relative isolate h-full overflow-hidden rounded-2xl border border-line bg-surface p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cobalt/30 hover:shadow-lg sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-3 -z-10 font-display text-7xl font-semibold tracking-tight text-paper transition-colors group-hover:text-cobalt/10"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt/10 font-display text-sm font-semibold tracking-widest text-cobalt transition-colors group-hover:bg-cobalt group-hover:text-white">
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold sm:text-2xl">
                  {s(`services.items.${key}.title`)}
                </h3>
                <p className="mt-3 leading-7 text-muted">
                  {s(`services.items.${key}.text`)}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-8 h-1 w-10 rounded-full bg-cobalt/30 transition-all duration-300 group-hover:w-16 group-hover:bg-cobalt"
                />
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Réalisations récentes */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal variant="left">
            <h2 className="text-3xl font-semibold sm:text-4xl">
              {s("featured.title")}
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="right" delay={100}>
            <Link
              href="/projects"
              className="font-medium text-cobalt hover:underline"
            >
              {s("featured.all")}
            </Link>
          </ScrollReveal>
        </div>

        <ul className="mt-10 border-t border-line">
          {projects.slice(0, 3).map((project, index) => (
            <li key={project.slug} className="border-b border-line">
              <ScrollReveal
                variant={index % 2 === 0 ? "left" : "right"}
                delay={index * 90}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="grid gap-2 py-6 transition-colors hover:text-cobalt md:grid-cols-4 md:gap-8"
                >
                  <span className="text-muted">{project.year}</span>
                  <span className="text-xl font-semibold md:col-span-3">
                    {tProjects(`items.${project.slug}.title`)}
                  </span>
                </Link>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Bande finale : pleine largeur, fond bleu.
          Le -mb-16 annule la marge au-dessus du pied de page,
          pour que la bande touche directement le pied de page. */}
      <section className="full-bleed -mb-16 bg-marine text-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <ScrollReveal variant="scale">
            <h2 className="max-w-2xl text-3xl font-semibold sm:text-5xl">
              {s("cta.title")}
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/80">
              {s("cta.text")}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-medium text-marine transition-colors hover:bg-paper focus-visible:outline-white"
            >
              {s("cta.button")}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}