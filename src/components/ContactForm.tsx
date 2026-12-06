"use client";
import { useState } from "react";
import { profile } from "@/lib/data";

/** No server: submitting opens the visitor's mail app with the message pre-filled. */
export function ContactForm() {
  const [err, setErr] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim(), email = String(f.get("email") || "").trim(), msg = String(f.get("message") || "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || msg.length < 10) { setErr("Please add your name, a valid email and a message of at least 10 characters."); return; }
    setErr(null);
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry from " + name)}&body=${encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")")}`;
    setSent(true);
  }
  const field = "w-full rounded-xl bg-card2 px-4 py-3.5 text-sm outline-none ring-1 ring-transparent transition focus:ring-accent placeholder:text-mute/70";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3" aria-describedby="form-status">
      <input name="name" autoComplete="name" aria-label="Name" className={field} placeholder="Name" />
      <input name="email" type="email" autoComplete="email" aria-label="Email" className={field} placeholder="Email" />
      <textarea name="message" rows={4} aria-label="Message" className={field} placeholder="Tell me about your project" />
      <p id="form-status" role="status" aria-live="polite" className={`min-h-5 text-sm ${err ? "text-red-400" : "text-mute"}`}>{err ?? (sent ? "Your mail app should open with the message ready to send." : "")}</p>
      <button type="submit" className="w-full rounded-full bg-accent py-3.5 text-sm font-bold text-black transition hover:brightness-110 active:scale-[0.99]">Submit</button>
    </form>
  );
}
