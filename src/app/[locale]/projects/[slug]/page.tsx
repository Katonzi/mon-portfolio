import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { projects } from "@/data/projects";
import ScrollReveal from "@/components/ScrollReveal";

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
  const title = tList(`items.${project.slug}.title`);
  const summary = tList(`items.${project.slug}.summary`);

  return (
    <article className="py-10 sm:py-14 lg:py-20">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
      >
        <span aria-hidden="true">←</span> {t("back")}
      </Link>

      <ScrollReveal variant="left">
        <header className="mt-8">
          <p className="text-sm font-medium text-muted">{project.year}</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            {summary}
          </p>
        </header>
      </ScrollReveal>

      {project.image && (
        <ScrollReveal variant="scale">
          <figure className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface shadow-sm sm:mt-10 sm:rounded-3xl">
            <Image
              src={project.image}
              alt={t("imageAlt", { title })}
              fill
              loading="eager"
              sizes="(min-width: 1152px) 1152px, 100vw"
              className={
                project.imageFit === "contain" ? "object-contain" : "object-cover"
              }
            />
          </figure>
        </ScrollReveal>
      )}

      <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:mt-12 sm:pt-10 lg:grid-cols-[minmax(0,1.8fr)_minmax(16rem,1fr)] lg:gap-12">
        <ScrollReveal variant="up">
          <section>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
              {t(`descriptions.${project.slug}`)}
            </p>
          </section>
        </ScrollReveal>

        <ScrollReveal variant="right">
          <aside className="h-fit rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <h2 className="text-lg font-semibold">{t("technologies")}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-line bg-paper px-3 py-1 text-sm"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </aside>
        </ScrollReveal>
      </div>
    </article>
  );
}