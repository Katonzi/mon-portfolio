import Image from "next/image";
import { site } from "@/data/site";

// Le fond de la bannière : une photo sous un voile bleu,
// ou, à défaut, un quadrillage sur fond bleu.
export default function HeroBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      {site.heroImage ? (
        <>
          <Image
            src={site.heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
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