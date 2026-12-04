import Image from "next/image";
import { site } from "@/data/site";

// Le fond de la bannière : une photo sous un voile bleu,
// ou, à défaut, un quadrillage sur fond bleu.
export default function HeroBackground() {
  const image = site.heroImage;

  // Une image distante (https://...) est chargée directement par le navigateur :
  // son adresse contient déjà la taille et la qualité voulues.
  const isRemote = image?.startsWith("https://") ?? false;

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            unoptimized={isRemote}
            className="object-cover"
          />
          {/* Le voile bleu : plus le chiffre est grand, plus le bleu domine */}
          <div className="absolute inset-0 bg-marine/80" />
        </>
      ) : (
        <div className="hero-grid absolute inset-0" />
      )}
    </div>
  );
}