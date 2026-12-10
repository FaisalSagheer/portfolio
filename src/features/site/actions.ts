"use server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/features/auth/guard";
import { invalid, type ActionState } from "@/features/admin/lib/action-state";
import { revalidateContent } from "@/features/admin/lib/revalidate";
import { settingsSchema, siteSchema } from "./schema";

/** The site editor posts its whole state as JSON in a hidden "payload" field. */
export async function saveSite(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  let raw: unknown;
  try {
    raw = JSON.parse(String(formData.get("payload") ?? ""));
  } catch {
    return { ok: false, message: "The form data couldn't be read. Reload the page and try again." };
  }
  const parsed = siteSchema.safeParse(raw);
  if (!parsed.success) return invalid(parsed.error);
  const data = { settings: parsed.data.settings, home: parsed.data.home };
  await db.siteContent.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } });
  revalidateContent();
  return { ok: true, message: "Site settings and copy saved." };
}

/**
 * Save only the nav, for dragging links in Site & copy: it applies right away, while other unsaved edits
 * on the form stay unsaved. Returns a message instead of throwing, so the editor can show it.
 */
export async function saveNav(nav: unknown): Promise<{ ok: boolean; message?: string }> {
  await requireAdmin();
  const parsed = settingsSchema.shape.nav.safeParse(nav);
  if (!parsed.success) return { ok: false, message: "Give every nav link a label first." };
  const row = await db.siteContent.findUnique({ where: { id: 1 }, select: { settings: true } });
  if (!row) return { ok: false, message: "Click \u201cSave site & copy\u201d once first." };
  await db.siteContent.update({ where: { id: 1 }, data: { settings: { ...(row.settings as object), nav: parsed.data } } });
  revalidateContent();
  return { ok: true };
}