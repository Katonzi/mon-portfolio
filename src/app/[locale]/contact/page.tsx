import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getCountries } from "libphonenumber-js";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("ContactPage");
  const countryNames = new Intl.DisplayNames([locale], { type: "region" });
  const countries = getCountries()
    .map((code) => ({
      code,
      name: countryNames.of(code) ?? code,
    }))
    .sort((a, b) => {
      const left = a.name.toLowerCase();
      const right = b.name.toLowerCase();
      if (left !== right) return left < right ? -1 : 1;
      return a.code < b.code ? -1 : a.code > b.code ? 1 : 0;
    });

  return (
    <section
      aria-labelledby="contact-title"
      className="py-10 sm:py-14 lg:py-16"
    >
      <div className="grid overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_24px_70px_-38px_rgba(12,31,92,0.45)] lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
        <div className="relative isolate flex flex-col justify-center overflow-hidden bg-marine px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-12 lg:py-16">
          <Image
            src="https://images.unsplash.com/photo-1575318634028-6a0cfcb60c59?auto=format&fit=crop&w=1400&q=80"
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 0px"
            className="hidden object-cover opacity-20 lg:block"
          />
          <div
            aria-hidden="true"
            className="hero-grid absolute inset-0 opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1 bg-cobalt"
          />
          <ScrollReveal variant="left" className="relative z-10 max-w-md">
            <h1
              id="contact-title"
              className="text-4xl font-semibold leading-tight sm:text-5xl"
            >
              {t("title")}
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/80">
              {t("intro")}
            </p>
            <div
              aria-hidden="true"
              className="mt-10 h-1 w-16 rounded-full bg-cobalt"
            />
          </ScrollReveal>
        </div>

        <ScrollReveal
          variant="right"
          className="min-w-0 bg-surface p-5 sm:p-8 lg:p-10"
        >
          <ContactForm countries={countries} />
        </ScrollReveal>
      </div>
    </section>
  );
}