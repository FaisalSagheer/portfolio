"use server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/features/auth/guard";
import { invalid, type ActionState } from "@/features/admin/lib/action-state";
import { revalidateContent } from "@/features/admin/lib/revalidate";
import { experienceSchema } from "./schema";

export async function saveExperience(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = experienceSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error, formData);
  if (id) await db.experience.update({ where: { id }, data: parsed.data });
  else await db.experience.create({ data: parsed.data });
  revalidateContent();
  if (!id) redirect("/admin/experience?saved=1");
  return { ok: true, message: "Role saved." };
}

export async function deleteExperience(id: string) {
  await requireAdmin();
  await db.experience.delete({ where: { id } });
  revalidateContent();
}
