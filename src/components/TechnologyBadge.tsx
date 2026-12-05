import { technologyIcons } from "@/data/icons";

type TechnologyBadgeProps = {
  name: string;
  spinning?: boolean; // vrai : l'icône tourne dès le chargement de la page
};

export default function TechnologyBadge({
  name,
  spinning = false,
}: TechnologyBadgeProps) {
  const iconPath = technologyIcons[name];

  return (
    // "group" permet à l'icône de réagir quand on survole tout le bloc
    <div className="group flex h-full min-h-28 flex-col items-center justify-center gap-3 rounded-xl border border-line bg-paper/70 px-3 py-4 text-center transition duration-300 hover:border-cobalt/40 hover:bg-surface hover:shadow-md sm:min-h-32 sm:flex-row sm:justify-start sm:gap-4 sm:px-4 sm:text-left">
      {iconPath && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`h-9 w-9 shrink-0 text-cobalt transition-transform duration-500 sm:h-10 sm:w-10 lg:h-8 lg:w-8 ${
            spinning
              ? "motion-safe:animate-spin-slow"
              : "motion-safe:group-hover:animate-spin-slow"
          }`}
        >
          <path d={iconPath} />
        </svg>
      )}
      <span className="text-sm font-semibold leading-tight text-ink sm:text-base">
        {name}
      </span>
    </div>
  );
}