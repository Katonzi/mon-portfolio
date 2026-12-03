import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeroBackground from "@/components/HeroBackground";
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
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            {t("title")}
          </h1>

          <p className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl">
            {t("subtitle")}
          </p>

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
        </div>
      </section>

      {/* 2. Ce que je fais */}
      <section className="py-16 sm:py-24">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          {s("services.title")}
        </h2>

        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {services.map((key) => (
            <li key={key} className="border-t border-ink pt-5">
              <h3 className="text-xl font-semibold">
                {s(`services.items.${key}.title`)}
              </h3>
              <p className="mt-3 text-muted">
                {s(`services.items.${key}.text`)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Réalisations récentes */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            {s("featured.title")}
          </h2>
          <Link
            href="/projects"
            className="font-medium text-cobalt hover:underline"
          >
            {s("featured.all")}
          </Link>
        </div>

        <ul className="mt-10 border-t border-line">
          {projects.slice(0, 3).map((project) => (
            <li key={project.slug} className="border-b border-line">
              <Link
                href={`/projects/${project.slug}`}
                className="grid gap-2 py-6 transition-colors hover:text-cobalt md:grid-cols-4 md:gap-8"
              >
                <span className="text-muted">{project.year}</span>
                <span className="text-xl font-semibold md:col-span-3">
                  {tProjects(`items.${project.slug}.title`)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Bande finale : pleine largeur, fond bleu.
          Le -mb-16 annule la marge au-dessus du pied de page,
          pour que la bande touche directement le pied de page. */}
      <section className="full-bleed -mb-16 bg-marine text-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-5xl">
            {s("cta.title")}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/80">{s("cta.text")}</p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-medium text-marine transition-colors hover:bg-paper focus-visible:outline-white"
          >
            {s("cta.button")}
          </Link>
        </div>
      </section>
    </>
  );
}