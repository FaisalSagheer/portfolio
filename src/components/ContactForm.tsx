"use client";
import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { useContent } from "./ContentProvider";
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
  const doneRef = useRef<HTMLDivElement>(null);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => { if (state.ok) doneRef.current?.focus(); }, [state.ok]);

  if (state.ok) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="flex flex-col gap-3 rounded-2xl bg-card2 p-6 outline-none">
        <span aria-hidden className="block h-[3px] w-12 bg-accent" />
        <p className="text-lg font-semibold">{L.formSentMessage}</p>
      </div>
    );
  }

  const field = "w-full rounded-xl bg-card2 px-4 py-3.5 text-sm outline-none ring-1 ring-transparent transition focus:ring-accent placeholder:text-mute/70 aria-invalid:ring-red-400";
  return (
    <form action={action} noValidate className="flex flex-col gap-3" aria-describedby="form-status">
      {/* Honeypot: hidden from people and from the tab order; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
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
      <div>
        <textarea name="message" rows={4} aria-label={L.formMessagePlaceholder} placeholder={L.formMessagePlaceholder}
          defaultValue={v?.message} aria-invalid={Boolean(err("message"))} aria-describedby={err("message") ? "err-message" : undefined} className={field} />
        {err("message") && <p id="err-message" className="mt-1.5 text-xs text-red-400">{err("message")}</p>}
      </div>

      <p id="form-status" role="status" aria-live="polite" className="min-h-5 text-sm text-red-400">
        {!state.ok && state.message && !state.errors ? state.message : state.errors ? L.formErrorMessage : ""}
      </p>
      <Submit label={L.formSubmitLabel} />
    </form>
  );
}
