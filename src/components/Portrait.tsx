import Image from "next/image";
import { site } from "@/data/site";

// La photo de présentation, dans un cadre vertical.
// Tant qu'il n'y a pas de photo, un cadre neutre s'affiche.
export default function Portrait({
  alt,
  src = site.portrait,
}: {
  alt: string;
  src?: string | null;
}) {
  return (
    <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-md border border-line bg-surface">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 384px, 80vw"
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center"
        >
          <span className="font-display text-6xl font-semibold text-cobalt">
            {"</>"}
          </span>
        </div>
      )}
    </div>
  );
}