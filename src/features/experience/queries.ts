import "server-only";
import { db } from "@/lib/db";
import { asStringArray } from "@/features/admin/lib/form-helpers";

export async function listExperience() {
  const rows = await db.experience.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
  return rows.map((e) => ({ ...e, points: asStringArray(e.points), tags: asStringArray(e.tags) }));
}

export async function getExperience(id: string) {
  const e = await db.experience.findUnique({ where: { id } });
  return e ? { ...e, points: asStringArray(e.points), tags: asStringArray(e.tags) } : null;
}
