"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";

// Le fond de la bannière : une photo sous un voile bleu,
// ou, à défaut, un quadrillage sur fond bleu.
export default function HeroBackground() {
  const [image, setImage] = useState(site.heroImage);
  const [imageFailed, setImageFailed] = useState(false);

  // Une image distante (https://...) est chargée directement par le navigateur :
  // son adresse contient déjà la taille et la qualité voulues.
  const isRemote = image?.startsWith("https://") ?? false;

  function handleImageError() {
    if (image !== site.heroFallbackImage && site.heroFallbackImage) {
      setImage(site.heroFallbackImage);
      return;
    }

    setImageFailed(true);
  }

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      {image && !imageFailed ? (
        <>
          <Image
            key={image}
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            unoptimized={isRemote}
            onError={handleImageError}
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