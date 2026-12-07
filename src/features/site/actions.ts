"use server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/features/auth/guard";
import { invalid, type ActionState } from "@/features/admin/lib/action-state";
import { revalidateContent } from "@/features/admin/lib/revalidate";
import { siteSchema } from "./schema";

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
