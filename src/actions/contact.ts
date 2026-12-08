"use server";

import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
} from "libphonenumber-js";
import { routing } from "@/i18n/routing";

export type FieldErrors = {
  name?: string;
  email?: string;
  country?: string;
  phone?: string;
  message?: string;
};

type ContactValues = {
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
};

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      errors: FieldErrors;
      sendFailed?: boolean;
      values: ContactValues;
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
  const phone = String(formData.get("phone") ?? "").trim();
  const countryValue = String(formData.get("country") ?? "");
  const country = getCountries().find(
    (supportedCountry) => supportedCountry === countryValue
  );
  const parsedPhone =
    country && phone.length <= 30
      ? parsePhoneNumberFromString(phone, country)
      : undefined;
  const message = String(formData.get("message") ?? "").trim();
  const values = { name, email, phone, country: countryValue, message };

  // Vérification des champs
  const errors: FieldErrors = {};
  if (name.length < 2 || name.length > 100) {
    errors.name = t("errors.name");
  }
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = t("errors.email");
  }
  if (!country) {
    errors.country = t("errors.country");
  }
  if (!parsedPhone?.isValid()) {
    errors.phone = t("errors.phone");
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = t("errors.message");
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      errors,
      values,
    };
  }

  if (!country || !parsedPhone) {
    throw new Error("Contact phone validation did not produce a valid number.");
  }

  const apiKey = process.env.API_EMAIL;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !recipient) {
    const missing = [
      !apiKey && "API_EMAIL",
      !recipient && "CONTACT_TO_EMAIL",
    ].filter(Boolean);
    console.error(
      `Contact email is not configured. Missing: ${missing.join(", ")}`
    );
    return { status: "error", errors: {}, sendFailed: true, values };
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: "Nouveau message depuis le formulaire de contact",
        text: [
          `Nom : ${name}`,
          `Adresse e-mail : ${email}`,
          `Téléphone : ${parsedPhone.formatInternational()}`,
          `Indicatif : +${getCountryCallingCode(country)}`,
          `Pays : ${country}`,
          "",
          "Message :",
          message,
        ].join("\n"),
      }),
    });
  } catch (error) {
    console.error("Could not reach Resend while sending a contact email.", error);
    return { status: "error", errors: {}, sendFailed: true, values };
  }

  if (!response.ok) {
    console.error(
      `Resend rejected a contact email (${response.status} ${response.statusText}).`
    );
    return { status: "error", errors: {}, sendFailed: true, values };
  }

  return { status: "success" };
}