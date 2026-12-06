"use client";

import { useActionState, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";
import { sendMessage, type ContactState, type FieldErrors,} from "@/actions/contact";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "mt-2 block w-full rounded-md border border-line bg-surface px-4 py-3 text-base text-ink";

export default function ContactForm() {
  const t = useTranslations("ContactPage");
  const locale = useLocale();
  const [country, setCountry] = useState<CountryCode | "">("");
  const countryNames = new Intl.DisplayNames([locale], { type: "region" });
  const countries = getCountries()
    .map((code) => ({
      code,
      name: countryNames.of(code) ?? code,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  const callingCode = country ? `+${getCountryCallingCode(country)}` : "";

  // state : le résultat de la dernière action ; formAction : à donner au formulaire ;
  // isPending : vrai pendant l'envoi
  const [state, formAction, isPending] = useActionState(sendMessage, initialState );

  // Message de réussite à la place du formulaire
  if (state.status === "success") {
    return (
      <div role="status" className="rounded-md border border-line bg-surface p-6">
        <h2 className="text-2xl font-semibold">{t("success.title")}</h2>
        <p className="mt-3 text-muted">{t("success.text")}</p>
      </div>
    );
  }

  // En cas d'erreur, on réaffiche ce que le visiteur avait tapé
  const errors: FieldErrors = state.status === "error" ? state.errors : {};
  const values =
    state.status === "error"
      ? state.values
      : { name: "", email: "", phone: "", country: "", message: "" };

  return (
    <form action={formAction} noValidate className="space-y-6">
      <input type="hidden" name="locale" value={locale} />

      {/* Piège anti-robots : invisible pour les humains */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor="name" className="font-medium">
          {t("fields.name")}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={t("fields.namePlaceholder")}
          defaultValue={values.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass}
        />
        {errors.name && (
          <p id="name-error" className="mt-2 text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="font-medium">
          {t("fields.email")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t("fields.emailPlaceholder")}
          defaultValue={values.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass}
        />
        {errors.email && (
          <p id="email-error" className="mt-2 text-sm text-red-700">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="country" className="font-medium">
          {t("fields.country")}
        </label>
        <select
          id="country"
          name="country"
          value={country}
          onChange={(event) => {
            if (event.target.value === "") {
              setCountry("");
              return;
            }
            const selectedCountry = getCountries().find(
              (code) => code === event.target.value
            );
            if (selectedCountry) setCountry(selectedCountry);
          }}
          aria-invalid={Boolean(errors.country)}
          aria-describedby={errors.country ? "country-error" : undefined}
          className={inputClass}
        >
          <option value="" disabled>
            {t("fields.countryPlaceholder")}
          </option>
          {countries.map((option) => (
            <option key={option.code} value={option.code}>
              {option.name}
            </option>
          ))}
        </select>
        {errors.country && (
          <p id="country-error" className="mt-2 text-sm text-red-700">
            {errors.country}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="font-medium">
          {t("fields.phone")}
        </label>
        <div className="mt-2 flex">
          <span className="flex items-center rounded-l-xl border border-r-0 border-line bg-surface px-4 text-base text-muted">
            {callingCode}
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel-national"
            placeholder={t("fields.phonePlaceholder")}
            defaultValue={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`${inputClass} mt-0 rounded-l-none`}
          />
        </div>
        {errors.phone && (
          <p id="phone-error" className="mt-2 text-sm text-red-700">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="font-medium">
          {t("fields.message")}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder={t("fields.messagePlaceholder")}
          defaultValue={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClass}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center justify-center rounded-md bg-cobalt px-6 py-3 font-medium text-white transition-colors hover:bg-ink disabled:opacity-60"
      >
        {isPending ? t("form.sending") : t("form.send")}
      </button>
    </form>
  );
}