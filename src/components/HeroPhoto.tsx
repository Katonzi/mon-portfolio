import Image from "next/image";
import { site } from "@/data/site";

export default function HeroPhoto({ alt }: { alt: string }) {
  return (
    <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-md border border-line bg-surface sm:max-w-sm">
      {site.heroPhoto ? (
        <Image
          src={site.heroPhoto}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 384px, 80vw"
          className="object-cover"
        />
      ) : (
        // Cadre neutre, affiché tant qu'il n'y a pas de photo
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