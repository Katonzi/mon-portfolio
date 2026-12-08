import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import ScrollReveal from "@/components/ScrollReveal";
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
  const tDetail = await getTranslations("ProjectDetail");

  return (
    <>
      <PageIntro title={t("title")} intro={t("intro")} />

      <ul className="grid gap-6 border-t border-line py-8 sm:grid-cols-2 sm:gap-8">
        {projects.map((project, index) => (
          <li key={project.slug} className="flex">
            <ScrollReveal
              variant={index % 2 === 0 ? "scale" : "up"}
              delay={(index % 2) * 100}
              className="flex h-full w-full"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-cobalt/30 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-marine/10">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={tDetail("imageAlt", {
                        title: t(`items.${project.slug}.title`),
                      })}
                      fill
                      loading={index === 0 ? "eager" : "lazy"}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className={
                        project.imageFit === "contain"
                          ? "object-contain"
                          : "object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-marine to-cobalt"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <p className="text-sm font-medium text-muted">
                    {project.year}
                  </p>
                  <h2 className="mt-3 text-xl font-semibold transition-colors group-hover:text-cobalt sm:text-2xl">
                    {t(`items.${project.slug}.title`)}
                  </h2>
                  <p className="mt-3 leading-7 text-muted">
                    {t(`items.${project.slug}.summary`)}
                  </p>

                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line bg-paper px-3 py-1 text-sm"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </>
  );
}