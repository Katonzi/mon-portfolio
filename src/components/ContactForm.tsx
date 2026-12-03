"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { sendMessage, type ContactState, type FieldErrors,} from "@/actions/contact";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "mt-2 block w-full rounded-md border border-line bg-surface px-4 py-3 text-base text-ink";

export default function ContactForm() {
  const t = useTranslations("ContactPage");
  const locale = useLocale();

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
      : { name: "", email: "", message: "" };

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
        <label htmlFor="message" className="font-medium">
          {t("fields.message")}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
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