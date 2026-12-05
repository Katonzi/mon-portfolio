import Image from "next/image";

type ProjectImageProps = {
  src?: string;
  alt?: string;
  sizes: string;
  priority?: boolean;
};

// L'image d'un projet, dans un cadre 16/10.
// Sans image, un cadre bleu neutre s'affiche à la place.
export default function ProjectImage({
  src,
  alt = "",
  sizes,
  priority = false,
}: ProjectImageProps) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-marine">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={src.endsWith(".svg")}
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="hero-grid flex h-full w-full items-center justify-center"
        >
          <span className="font-display text-5xl font-semibold text-white/80">
            {"</>"}
          </span>
        </div>
      )}
    </div>
  );
}