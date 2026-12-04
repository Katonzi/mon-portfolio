import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { navItems } from "@/data/navigation";
import { socialLinks } from "@/data/social";

export default async function Footer() {
  const common = await getTranslations("Common");
  const nav = await getTranslations("Nav");
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();

  // On n'affiche que les réseaux dont l'adresse est renseignée
  const links = socialLinks.filter((link) => link.href !== "");

  return (
    <footer className="mt-16 border-t border-white/15 bg-marine text-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Colonne 1 : identité */}
          <div>
            <p className="font-display text-xl font-semibold">
              {common("brand")}
            </p>
            <p className="mt-3 max-w-xs text-white/70">{t("tagline")}</p>
          </div>

          {/* Colonne 2 : navigation */}
          <nav aria-label={t("navigation")}>
            <h2 className="text-sm font-semibold text-white/60">
              {t("navigation")}
            </h2>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white/70 focus-visible:outline-white"
                  >
                    {nav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Colonne 3 : réseaux sociaux (masquée s'il n'y en a aucun) */}
          {links.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-white/60">
                {t("social")}
              </h2>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-white/70 focus-visible:outline-white"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <p className="mt-12 border-t border-white/15 pt-6 text-sm text-white/60">
          © {year} {common("brand")}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}