"use server";

import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      errors: FieldErrors;
      values: { name: string; email: string; message: string };
    };

export async function sendMessage(
  _previousState: ContactState,
  formData: FormData
): Promise<ContactState> {
  // La langue du visiteur, pour afficher les erreurs dans sa langue
  const localeValue = String(formData.get("locale") ?? "");
  const locale = hasLocale(routing.locales, localeValue)
    ? localeValue
    : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "ContactPage" });

  // Piège anti-robots : un humain ne voit pas ce champ, donc il reste vide.
  // S'il est rempli, on fait semblant que tout va bien, sans rien traiter.
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  // Vérification des champs
  const errors: FieldErrors = {};
  if (name.length < 2 || name.length > 100) {
    errors.name = t("errors.name");
  }
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = t("errors.email");
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = t("errors.message");
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values: { name, email, message } };
  }

  // Étape 4b : c'est ici qu'on enverra l'e-mail.
  // Pour l'instant, le message s'affiche simplement dans le terminal.
  console.log("Nouveau message de contact :", { name, email, message });

  return { status: "success" };
}