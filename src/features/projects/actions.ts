"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { requireAdmin } from "@/features/auth/guard";
import { invalid, submittedValues, type ActionState } from "@/features/admin/lib/action-state";
import { revalidateContent } from "@/features/admin/lib/revalidate";
import { projectSchema } from "./schema";

/** Create (no id) or update a project. */
export async function saveProject(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = projectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error, formData);
  try {
    if (id) await db.project.update({ where: { id }, data: parsed.data });
    else await db.project.create({ data: parsed.data });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { ok: false, message: "That slug is already used by another project.", errors: { slug: ["Already in use"] }, values: submittedValues(formData) };
    }
    throw err;
  }
  revalidateContent();
  if (!id) redirect("/admin/projects?saved=1");
  return { ok: true, message: "Project saved." };
}

/** Save a new order after dragging rows in the admin list: position in `ids` becomes the project's `order`. */
export async function reorderProjects(ids: string[]) {
  await requireAdmin();
  const parsed = z.array(z.string().min(1)).max(200).parse(ids);
  await db.$transaction(parsed.map((id, order) => db.project.update({ where: { id }, data: { order } })));
  revalidateContent();
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await db.project.delete({ where: { id } });
  revalidateContent();
}
