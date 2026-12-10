"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/features/auth/guard";
import { invalid, type ActionState } from "@/features/admin/lib/action-state";
import { revalidateContent } from "@/features/admin/lib/revalidate";
import { faqSchema } from "./schema";

export async function saveFaq(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = faqSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error, formData);
  if (id) await db.faq.update({ where: { id }, data: parsed.data });
  else await db.faq.create({ data: parsed.data });
  revalidateContent();
  if (!id) redirect("/admin/faqs?saved=1");
  return { ok: true, message: "FAQ saved." };
}

/** Save a new order after dragging rows in the admin list: position in `ids` becomes `order`. */
export async function reorderFaqs(ids: string[]) {
  await requireAdmin();
  const parsed = z.array(z.string().min(1)).max(200).parse(ids);
  await db.$transaction(parsed.map((id, order) => db.faq.update({ where: { id }, data: { order } })));
  revalidateContent();
}

export async function deleteFaq(id: string) {
  await requireAdmin();
  await db.faq.delete({ where: { id } });
  revalidateContent();
}
