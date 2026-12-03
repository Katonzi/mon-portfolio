import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { projects } from "@/data/projects";

// Prépare une page pour chaque projet, dans chaque langue
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug }))
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  // On cherche le projet correspondant à l'adresse. S'il n'existe pas : page 404.
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  const tList = await getTranslations("ProjectsPage");
  const t = await getTranslations("ProjectDetail");

  return (
    <article className="py-12 sm:py-16 lg:py-20">
      <Link
        href="/projects"
        className="text-sm text-muted transition-colors hover:text-cobalt"
      >
        <span aria-hidden="true">←</span> {t("back")}
      </Link>

      <p className="mt-8 text-muted">{project.year}</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
        {tList(`items.${project.slug}.title`)}
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        {tList(`items.${project.slug}.summary`)}
      </p>

      <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <p className="max-w-prose text-lg leading-relaxed">
            {t(`descriptions.${project.slug}`)}
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold">{t("technologies")}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-line bg-surface px-3 py-1 text-sm"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}