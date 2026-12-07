"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";

const INTRO_DURATION_MS = 4000;
const NAME_CHARACTER_DELAY_MS = 42;
const ROLE_CHARACTER_DELAY_MS = 24;

function isHomePath(pathname: string, locale: string) {
  return pathname === "/" || pathname === `/${locale}` || pathname === `/${locale}/`;
}

function TypingCursor() {
  return (
    <span
      aria-hidden="true"
      className="ml-1 inline-block h-[1em] w-0.5 animate-pulse bg-current align-[-0.1em] motion-reduce:animate-none"
    />
  );
}

export default function IntroScreen({ locale }: { locale: string }) {
  const t = useTranslations("IntroScreen");
  const pathname = usePathname();
  const [initialPathname] = useState(pathname);
  const isInitialHome = isHomePath(initialPathname, locale);
  const name = t("name");
  const role = t("role");
  const description = t("description");
  const [initialText] = useState(() => ({ name, role }));

  const [typedName, setTypedName] = useState("");
  const [typedRole, setTypedRole] = useState("");
  const [visible, setVisible] = useState(isInitialHome);

  useEffect(() => {
    if (!isInitialHome) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const { name: fullName, role: fullRole } = initialText;
    const nameCharacters = Array.from(fullName);
    const roleCharacters = Array.from(fullRole);
    let typingTimer = 0;
    let roleTimer = 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      typingTimer = window.setTimeout(() => {
        setTypedName(fullName);
        setTypedRole(fullRole);
      }, 0);
    } else {
      let nameIndex = 0;
      let roleIndex = 0;

      const typeRole = () => {
        roleIndex += 1;
        setTypedRole(roleCharacters.slice(0, roleIndex).join(""));
        if (roleIndex < roleCharacters.length) {
          typingTimer = window.setTimeout(typeRole, ROLE_CHARACTER_DELAY_MS);
        }
      };

      const typeName = () => {
        nameIndex += 1;
        setTypedName(nameCharacters.slice(0, nameIndex).join(""));
        if (nameIndex < nameCharacters.length) {
          typingTimer = window.setTimeout(typeName, NAME_CHARACTER_DELAY_MS);
        } else {
          roleTimer = window.setTimeout(typeRole, 160);
        }
      };

      typingTimer = window.setTimeout(typeName, 120);
    }

    const dismissTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      setVisible(false);
      window.dispatchEvent(new Event("portfolio-intro-complete"));
    }, INTRO_DURATION_MS);

    return () => {
      window.clearTimeout(typingTimer);
      window.clearTimeout(roleTimer);
      window.clearTimeout(dismissTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [initialText, isInitialHome]);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-intro-active="true"
      className="fixed inset-0 z-[100] overflow-y-auto bg-marine text-white"
    >
      <section
        className="flex min-h-full items-center justify-center px-5 py-6 sm:py-8"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-6 sm:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] sm:gap-10 lg:grid-cols-[minmax(170px,0.58fr)_minmax(0,1.2fr)_minmax(240px,0.82fr)] lg:gap-8">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[112px] overflow-hidden rounded-2xl border border-white/25 shadow-xl sm:max-w-[190px]">
            <Image
              src="/images/denis.jpg"
              alt={t("portraitAlt")}
              fill
              loading="eager"
              unoptimized
              sizes="(min-width: 1024px) 18vw, (min-width: 640px) 28vw, 112px"
              className="object-cover object-[center_35%]"
            />
          </div>

          <div className="text-center sm:text-left">
            <h1
              aria-label={name}
              className="font-display text-3xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
            >
              <span aria-hidden="true">{typedName}</span>
              {typedName.length < name.length && <TypingCursor />}
            </h1>
            <div
              aria-hidden="true"
              className="mx-auto mt-4 h-1 w-16 rounded-full bg-cobalt sm:mx-0 sm:mt-6"
            />
            <p
              aria-label={role}
              className="mt-4 max-w-xl text-lg leading-relaxed text-white/85 sm:mt-6 sm:text-xl"
            >
              <span aria-hidden="true">{typedRole}</span>
              {typedName.length === name.length &&
                typedRole.length < role.length && <TypingCursor />}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:mt-5 sm:text-base sm:leading-7">
              {description}
            </p>
          </div>

          <div className="relative mx-auto aspect-[2/1] w-full max-w-xl overflow-hidden rounded-2xl border border-white/20 shadow-2xl sm:col-span-2 sm:aspect-[16/7] lg:col-span-1 lg:mx-0 lg:aspect-[4/5] lg:max-w-none">
            <Image
              src="/images/background.jpg"
              alt={t("computerAlt")}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 27vw, 100vw"
              className="object-cover object-[center_65%]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
