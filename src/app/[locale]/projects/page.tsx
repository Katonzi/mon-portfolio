import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import { projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("ProjectsPage");

  return (
    <>
      <PageIntro title={t("title")} intro={t("intro")} />

      <ul className="border-t border-line">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-4 md:gap-8"
          >
            <p className="text-muted">{project.year}</p>

            <div className="md:col-span-3">
                            <h2 className="text-2xl font-semibold">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-cobalt"
                >
                  {t(`items.${project.slug}.title`)}
                </Link>
              </h2>
              <p className="mt-3 max-w-prose text-muted">
                {t(`items.${project.slug}.summary`)}
              </p>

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
          </li>
        ))}
      </ul>
    </>
  );
}