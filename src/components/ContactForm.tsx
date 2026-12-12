"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { useContent } from "./ContentProvider";
import { PhoneField } from "./PhoneField";
import { submitMessage } from "@/features/messages/actions";
import { initialActionState } from "@/features/admin/lib/action-state";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}
      className="w-full rounded-full bg-accent py-3.5 text-sm font-bold text-black transition hover:brightness-110 active:scale-[0.99] disabled:opacity-60">
      {pending ? "Sending…" : label}
    </button>
  );
}

/** Contact form: saved to the database and read in /admin/messages. */
export function ContactForm() {
  const { home } = useContent();
  const L = home.contact;
  const [state, action] = useActionState(submitMessage, initialActionState);
  const err = (k: string) => state.errors?.[k]?.[0];
  const v = state.values;
  const formRef = useRef<HTMLFormElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);
  const [country, setCountry] = useState("");
  const countryNow = useRef(country);
  countryNow.current = country;

  // Each submit returns a new state object, so this fires once per send. Sonner's toasts are announced to screen readers.
  useEffect(() => {
    if (state.ok) {
      toast.success(L.formSentMessage);
      formRef.current?.reset();
      setCountry("");
    } else {
      // React resets the form after the action; put the chosen country back so it matches the number box.
      if (countryRef.current) countryRef.current.value = countryNow.current;
      if (state.message && !state.errors) toast.error(state.message);
    }
  }, [state, L.formSentMessage]);

  const field = "w-full rounded-xl bg-card2 px-4 py-3.5 text-sm outline-none ring-1 ring-transparent transition focus:ring-accent placeholder:text-mute/70 aria-invalid:ring-red-400";
  return (
    <form ref={formRef} action={action} noValidate className="flex flex-col gap-3" aria-describedby="form-status">
      {/* Honeypot: hidden from people and from the tab order; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="hp_check">Leave this field empty</label>
        <input id="hp_check" name="hp_check" type="text" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" defaultValue="" />
      </div>

      <div>
        <input name="name" autoComplete="name" aria-label={L.formNamePlaceholder} placeholder={L.formNamePlaceholder}
          defaultValue={v?.name} aria-invalid={Boolean(err("name"))} aria-describedby={err("name") ? "err-name" : undefined} className={field} />
        {err("name") && <p id="err-name" className="mt-1.5 text-xs text-red-400">{err("name")}</p>}
      </div>
      <div>
        <input name="email" type="email" autoComplete="email" aria-label={L.formEmailPlaceholder} placeholder={L.formEmailPlaceholder}
          defaultValue={v?.email} aria-invalid={Boolean(err("email"))} aria-describedby={err("email") ? "err-email" : undefined} className={field} />
        {err("email") && <p id="err-email" className="mt-1.5 text-xs text-red-400">{err("email")}</p>}
      </div>
      <PhoneField country={country} onCountry={setCountry} selectRef={countryRef} defaultNumber={v?.phone} className={field}
        countryError={err("country")} numberError={err("phone")}
        labels={{ country: L.formCountryLabel, number: L.formPhonePlaceholder, locked: L.formPhoneLockedPlaceholder }} />
      <div>
        <textarea name="message" rows={4} aria-label={L.formMessagePlaceholder} placeholder={L.formMessagePlaceholder}
          defaultValue={v?.message} aria-invalid={Boolean(err("message"))} aria-describedby={err("message") ? "err-message" : undefined} className={field} />
        {err("message") && <p id="err-message" className="mt-1.5 text-xs text-red-400">{err("message")}</p>}
      </div>

      <p id="form-status" role="status" aria-live="polite" className="min-h-5 text-sm text-red-400">
        {state.errors ? L.formErrorMessage : ""}
      </p>
      <Submit label={L.formSubmitLabel} />
    </form>
  );
}
