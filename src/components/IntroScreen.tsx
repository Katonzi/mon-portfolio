"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const SLIDE_DURATION_MS = 2000;
const INTRO_DURATION_MS = SLIDE_DURATION_MS * 2;

export default function IntroScreen() {
  const t = useTranslations("IntroScreen");
  const [activeSlide, setActiveSlide] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const secondSlideTimer = window.setTimeout(() => {
      setActiveSlide(1);
    }, SLIDE_DURATION_MS);
    const dismissTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      setVisible(false);
    }, INTRO_DURATION_MS);

    return () => {
      window.clearTimeout(secondSlideTimer);
      window.clearTimeout(dismissTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] overflow-hidden bg-marine text-white"
    >
      <section
        aria-hidden={activeSlide !== 0}
        className={`absolute inset-0 flex items-center justify-center overflow-y-auto bg-gradient-to-br from-marine via-marine to-cobalt/70 px-5 py-8 transition-opacity duration-500 motion-reduce:transition-none ${
          activeSlide === 0
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto w-full max-w-4xl rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-10">
          <div className="grid items-center gap-7 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-12">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[190px] overflow-hidden rounded-2xl border border-white/20 shadow-xl sm:max-w-none">
              <Image
                src="/images/denis.jpg"
                alt={t("portraitAlt")}
                fill
                priority
                sizes="(min-width: 640px) 35vw, 55vw"
                className="object-cover object-[center_35%]"
              />
            </div>

            <div className="text-center sm:text-left">
              <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                {t("name")}
              </h1>
              <div
                aria-hidden="true"
                className="mx-auto mt-6 h-1 w-16 rounded-full bg-cobalt sm:mx-0"
              />
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85 sm:text-xl">
                {t("role")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-hidden={activeSlide !== 1}
        className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
          activeSlide === 1
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <Image
          src="/images/background.jpg"
          alt={t("computerAlt")}
          fill
          loading="eager"
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-marine/50 via-marine/25 to-marine/75"
        />
      </section>
    </div>
  );
}
