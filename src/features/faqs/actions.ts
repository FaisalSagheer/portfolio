"use server";
import { redirect } from "next/navigation";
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

export async function deleteFaq(id: string) {
  await requireAdmin();
  await db.faq.delete({ where: { id } });
  revalidateContent();
}
