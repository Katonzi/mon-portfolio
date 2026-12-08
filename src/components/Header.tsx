"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "@/data/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("Nav");
  const pathname = usePathname(); // page actuelle, sans la langue
  const [open, setOpen] = useState(false); // menu mobile ouvert ou fermé

  // Le lien de la page actuelle est en couleur d'accent
  const linkClass = (href: string) =>
    `transition-colors hover:text-cobalt ${
      pathname === href ? "text-cobalt" : "text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight"
        >
          <Image
            src="/images/denis.jpg"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover"
          />
          <span>Denis Katonzi</span>
        </Link>

        {/* Navigation complète : cachée par défaut, visible à partir de 1024 px */}
        <nav
          aria-label={t("label")}
          className="hidden items-center gap-6 lg:flex lg:gap-8"
        >
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={linkClass(item.href)}
            >
              {t(item.key)}
            </Link>
          ))}
          <LanguageSwitcher />
        </nav>

        {/* Bouton du menu : visible par défaut, caché à partir de 1024 px */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("close") : t("open")}
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-md lg:hidden"
        >
          <span aria-hidden="true" className="text-2xl leading-none">
            {open ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {/* Menu déroulant : affiché seulement s'il est ouvert, et jamais à partir de 1024 px */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label={t("label")}
          className="border-t border-line px-5 pb-6 pt-2 sm:px-8 lg:hidden"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.key} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block py-4 text-lg ${linkClass(item.href)}`}
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-4">
            <LanguageSwitcher />
          </div>
        </nav>
      )}
    </header>
  );
}