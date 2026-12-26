"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/features/auth/guard";
import { invalid, type ActionState } from "@/features/admin/lib/action-state";
import { revalidateContent } from "@/features/admin/lib/revalidate";
import { certificationSchema } from "./schema";

export async function saveCertification(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = certificationSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error, formData);
  if (id) await db.certification.update({ where: { id }, data: parsed.data });
  else await db.certification.create({ data: parsed.data });
  revalidateContent();
  if (!id) redirect("/admin/certifications?saved=1");
  return { ok: true, message: "Certification saved." };
}

/** Save a new order after dragging rows in the admin list: position in `ids` becomes `order`. */
export async function reorderCertifications(ids: string[]) {
  await requireAdmin();
  const parsed = z.array(z.string().min(1)).max(200).parse(ids);
  await db.$transaction(parsed.map((id, order) => db.certification.update({ where: { id }, data: { order } })));
  revalidateContent();
}

export async function deleteCertification(id: string) {
  await requireAdmin();
  await db.certification.delete({ where: { id } });
  revalidateContent();
}
