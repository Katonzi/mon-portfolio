// Une technologie, présentée dans un bloc.
// L'emplacement "icon" est prêt : on le remplira quand la bibliothèque d'icônes sera installée.
type TechnologyBadgeProps = {
  name: string;
  icon?: React.ReactNode;
};

export default function TechnologyBadge({ name, icon }: TechnologyBadgeProps) {
  return (
    <div className="flex h-full items-center gap-3 rounded-md border border-line bg-surface px-4 py-3">
      {icon && (
        <span aria-hidden="true" className="h-6 w-6 shrink-0 text-ink">
          {icon}
        </span>
      )}
      <span className="font-medium">{name}</span>
    </div>
  );
}