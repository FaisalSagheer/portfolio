"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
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

/** Save a new order after dragging rows in the admin list: position in `ids` becomes `order`. */
export async function reorderServices(ids: string[]) {
  await requireAdmin();
  const parsed = z.array(z.string().min(1)).max(200).parse(ids);
  await db.$transaction(parsed.map((id, order) => db.service.update({ where: { id }, data: { order } })));
  revalidateContent();
}

export async function deleteService(id: string) {
  await requireAdmin();
  await db.service.delete({ where: { id } });
  revalidateContent();
}
