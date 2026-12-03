import { getTranslations, setRequestLocale } from "next-intl/server";
import PageIntro from "@/components/PageIntro";
import ContactForm from "@/components/ContactForm";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("ContactPage");

  return (
    <>
      <PageIntro title={t("title")} intro={t("intro")} />

      <div className="border-t border-line py-10">
        <div className="max-w-xl">
          <ContactForm />
        </div>
      </div>
    </>
  );
}