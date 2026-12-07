"use server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/features/auth/guard";
import { invalid, type ActionState } from "@/features/admin/lib/action-state";
import { revalidateContent } from "@/features/admin/lib/revalidate";
import { serviceSchema } from "./schema";

export async function saveService(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = serviceSchema.safeParse({ ...Object.fromEntries(formData), projectIds: formData.getAll("projectIds") });
  if (!parsed.success) return invalid(parsed.error, formData);
  const { projectIds, ...data } = parsed.data;
  const projects = projectIds.map((pid) => ({ id: pid }));
  if (id) await db.service.update({ where: { id }, data: { ...data, projects: { set: projects } } });
  else await db.service.create({ data: { ...data, projects: { connect: projects } } });
  revalidateContent();
  if (!id) redirect("/admin/services?saved=1");
  return { ok: true, message: "Service saved." };
}

export async function deleteService(id: string) {
  await requireAdmin();
  await db.service.delete({ where: { id } });
  revalidateContent();
}
