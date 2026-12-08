"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";
import {
  sendMessage,
  type ContactState,
  type FieldErrors,
} from "@/actions/contact";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "mt-2 block w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-base text-ink shadow-sm transition duration-200 placeholder:text-muted/70 hover:border-cobalt/50 focus:border-cobalt focus:bg-surface focus:outline-none focus:ring-4 focus:ring-cobalt/10 aria-invalid:border-red-600";

function getCountryFlag(countryCode: CountryCode) {
  const flagCode =
    countryCode === "AC" || countryCode === "TA"
      ? "gb"
      : countryCode.toLowerCase();
  return `fi fi-${flagCode}`;
}

function normalizeCountryQuery(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function ContactForm({
  countries,
}: {
  countries: Array<{ code: CountryCode; name: string }>;
}) {
  const t = useTranslations("ContactPage");
  const locale = useLocale();
  const [country, setCountry] = useState<CountryCode | "">("");
  const [countrySearch, setCountrySearch] = useState("");
  const [successDismissed, setSuccessDismissed] = useState(false);
  const countryMenuRef = useRef<HTMLDetailsElement>(null);
  const countrySearchRef = useRef<HTMLInputElement>(null);
  const searchTerm = normalizeCountryQuery(countrySearch.trim());
  const filteredCountries = countries.filter(
    (option) =>
      normalizeCountryQuery(option.name).includes(searchTerm) ||
      option.code.toLowerCase().includes(searchTerm)
  );
  const selectedCountry = countries.find((option) => option.code === country);
  const callingCode = country ? `+${getCountryCallingCode(country)}` : "";

  // state : le résultat de la dernière action ; formAction : à donner au formulaire ;
  // isPending : vrai pendant l'envoi
  const [state, formAction, isPending] = useActionState(sendMessage, initialState);

  useEffect(() => {
    if (state.status !== "success") return;

    setSuccessDismissed(false);
    const timeoutId = window.setTimeout(() => {
      setSuccessDismissed(true);
    }, 7500);

    return () => window.clearTimeout(timeoutId);
  }, [state]);

  // Message de réussite à la place du formulaire
  if (state.status === "success" && !successDismissed) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m5 12 4 4L19 6"
            />
          </svg>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">{t("success.title")}</h2>
        <p className="mt-3 leading-7 text-muted">{t("success.text")}</p>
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
    <form action={formAction} noValidate className="space-y-5 sm:space-y-6">
      <input type="hidden" name="locale" value={locale} />

      {/* Piège anti-robots : invisible pour les humains */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-ink">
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
          required
        />
        {errors.name && (
          <p id="name-error" className="mt-2 text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-ink">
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
        <label
          id="country-label"
          className="block text-sm font-semibold text-ink"
        >
          {t("fields.country")}
        </label>
        <input type="hidden" name="country" value={country} />
        <details
          ref={countryMenuRef}
          className="mt-2"
          onToggle={(event) => {
            setCountrySearch("");
            if (event.currentTarget.open) countrySearchRef.current?.focus();
          }}
        >
          <summary
            id="country"
            aria-labelledby="country-label country-value"
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? "country-error" : undefined}
            className={`${inputClass} mt-0 flex cursor-pointer list-none items-center justify-between gap-3 text-left marker:content-none`}
          >
            <span id="country-value">
              {selectedCountry?.name ?? t("fields.countryPlaceholder")}
            </span>
            <span className="inline-flex shrink-0 items-center gap-2">
              {selectedCountry && (
                <span
                  aria-hidden="true"
                  className={getCountryFlag(selectedCountry.code)}
                />
              )}
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m5 7.5 5 5 5-5"
                />
              </svg>
            </span>
          </summary>
          <div className="mt-2 overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
            <input
              id="country-search"
              ref={countrySearchRef}
              type="search"
              value={countrySearch}
              onChange={(event) => setCountrySearch(event.target.value)}
              placeholder={t("fields.countrySearchPlaceholder")}
              aria-label={t("fields.countrySearchPlaceholder")}
              aria-controls="country-options"
              onKeyDown={(event) => {
                if (event.key === "Escape" && countryMenuRef.current) {
                  countryMenuRef.current.open = false;
                } else if (event.key === "ArrowDown") {
                  event.preventDefault();
                  countryMenuRef.current
                    ?.querySelector<HTMLButtonElement>("button")
                    ?.focus();
                } else if (event.key === "Enter") {
                  event.preventDefault();
                  const firstCountry = filteredCountries[0];
                  if (firstCountry) {
                    setCountry(firstCountry.code);
                    setCountrySearch("");
                    if (countryMenuRef.current) {
                      countryMenuRef.current.open = false;
                    }
                  }
                }
              }}
              className="block w-full border-b border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-cobalt focus:outline-none focus:ring-4 focus:ring-cobalt/10"
            />
            <div id="country-options">
              {filteredCountries.length > 0 ? (
                <ul className="max-h-64 overflow-y-auto py-1">
                  {filteredCountries.map((option) => (
                    <li key={option.code}>
                      <button
                        type="button"
                        aria-pressed={country === option.code}
                        onClick={() => {
                          setCountry(option.code);
                          setCountrySearch("");
                          if (countryMenuRef.current) {
                            countryMenuRef.current.open = false;
                          }
                        }}
                        className="flex w-full items-center px-4 py-2.5 text-left text-ink transition-colors hover:bg-paper focus-visible:bg-paper focus-visible:outline-none"
                      >
                        <span className="inline-flex items-center gap-2">
                          {option.name}
                          <span
                            aria-hidden="true"
                            className={getCountryFlag(option.code)}
                          />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p role="status" className="px-4 py-3 text-sm text-muted">
                  {t("fields.countryNoResults")}
                </p>
              )}
            </div>
          </div>
        </details>
        {errors.country && (
          <p id="country-error" className="mt-2 text-sm text-red-700">
            {errors.country}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-ink">
          {t("fields.phone")}
        </label>
        <div className="mt-2 flex">
          <span
            className="flex items-center rounded-l-xl border border-r-0 border-line bg-paper px-4 text-base text-muted"
          >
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
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-ink"
        >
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
          className={`${inputClass} min-h-40 resize-y`}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      {state.status === "error" && state.sendFailed && (
        <p role="alert" className="text-sm text-red-700">
          {t("errors.send")}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        aria-busy={isPending}
        className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-cobalt px-6 py-3.5 font-semibold text-white shadow-lg shadow-cobalt/20 transition duration-200 hover:-translate-y-0.5 hover:bg-ink hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {isPending ? t("form.sending") : t("form.send")}
        {isPending ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 animate-spin motion-reduce:animate-none"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeWidth="3"
              className="opacity-25"
            />
            <path
              fill="currentColor"
              className="opacity-80"
              d="M12 3a9 9 0 0 1 9 9h-3a6 6 0 0 0-6-6V3Z"
            />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 12h14m-6-6 6 6-6 6"
            />
          </svg>
        )}
      </button>
      {isPending && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/70 px-6 backdrop-blur-sm sm:hidden"
        >
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-surface px-8 py-7 text-center shadow-2xl">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-10 w-10 animate-spin text-cobalt motion-reduce:animate-none"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="3"
                className="opacity-25"
              />
              <path
                fill="currentColor"
                className="opacity-80"
                d="M12 3a9 9 0 0 1 9 9h-3a6 6 0 0 0-6-6V3Z"
              />
            </svg>
            <span className="font-semibold text-ink">{t("form.sending")}</span>
          </div>
        </div>
      )}
    </form>
  );
}