import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import ScrollReveal from "@/components/ScrollReveal";

// Bande finale pleine largeur « Un projet en tête ? », utilisable sur n'importe quelle page.
// Elle réutilise les textes de la section HomeSections > cta.
export default async function CtaBand() {
  const s = await getTranslations("HomeSections");

  return (
    // Le -mb-16 annule la marge au-dessus du pied de page
    <section className="full-bleed -mb-16 bg-marine text-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <ScrollReveal variant="scale">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-5xl">
            {s("cta.title")}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            {s("cta.text")}
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-medium text-marine transition-colors hover:bg-paper focus-visible:outline-white"
          >
            {s("cta.button")}
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}