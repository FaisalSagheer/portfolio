"use client";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { isSupportedCountry, isValidPhoneNumber, type CountryCode } from "libphonenumber-js/min";
import { useContent } from "./ContentProvider";
import { PhoneField } from "./PhoneField";
import { submitMessage } from "@/features/messages/actions";
import { buildContactSchema } from "@/features/messages/contact-rules";
import { fieldErrors, initialActionState, type ActionState } from "@/features/admin/lib/action-state";

/** The same Zod rules the server applies, checked here first so mistakes show without a round trip. */
const schema = buildContactSchema({
  isSupportedCountry: (country) => isSupportedCountry(country),
  isValidPhoneNumber: (phone, country) => isValidPhoneNumber(phone, country as CountryCode),
});
const FIELDS = ["name", "email", "country", "phone", "message"];
const check = (form: HTMLFormElement) => {
  const result = schema.safeParse(Object.fromEntries(new FormData(form)));
  return result.success ? {} : fieldErrors(result.error);
};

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
  const [errors, setErrors] = useState<NonNullable<ActionState["errors"]>>({});
  const err = (k: string) => errors[k]?.[0];
  const v = state.values;
  const formRef = useRef<HTMLFormElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);
  const [country, setCountry] = useState("");
  const countryNow = useRef(country);
  countryNow.current = country;

  /** Re-check these fields only, so typing in one doesn't raise errors on fields not reached yet. */
  const recheck = (names: string[]) => {
    const found = check(formRef.current!);
    setErrors((shown) => {
      const next = { ...shown };
      for (const name of names) {
        if (found[name]) next[name] = found[name];
        else delete next[name];
      }
      return next;
    });
  };
  const fieldName = (e: FormEvent) => (e.target as HTMLInputElement).name;
  // Invalid: stop here (preventDefault also stops the server action) and go to the first wrong field.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const found = check(e.currentTarget);
    setErrors(found);
    const first = FIELDS.find((name) => found[name]);
    if (!first) return;
    e.preventDefault();
    e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };
  // Leaving a filled field checks it; once a field shows an error, it's re-checked as you type.
  const onBlur = (e: FormEvent) => {
    const name = fieldName(e);
    if (FIELDS.includes(name) && (e.target as HTMLInputElement).value) recheck([name]);
  };
  const onChange = (e: FormEvent) => {
    const name = fieldName(e);
    // A new country changes what counts as a valid number.
    if (name === "country") requestAnimationFrame(() => recheck(["country", ...((formRef.current!.elements.namedItem("phone") as HTMLInputElement).value ? ["phone"] : [])]));
    else if (errors[name]) recheck([name]);
  };

  // Each submit returns a new state object, so this fires once per send. Sonner's toasts are announced to screen readers.
  useEffect(() => {
    setErrors(state.errors ?? {});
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
    <form ref={formRef} action={action} onSubmit={onSubmit} onBlur={onBlur} onChange={onChange} noValidate
      className="flex flex-col gap-3" aria-describedby="form-status">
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
        {Object.keys(errors).length ? L.formErrorMessage : ""}
      </p>
      <Submit label={L.formSubmitLabel} />
    </form>
  );
}
