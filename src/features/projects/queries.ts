import "server-only";
import { db } from "@/lib/db";
import { asStringArray } from "@/features/admin/lib/form-helpers";

export type ProjectRow = Awaited<ReturnType<typeof listProjects>>[number];
// Case-study fields (summary, role, period, context, approach, outcome, caseStudy) come straight from the row.

export async function listProjects() {
  const rows = await db.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
  return rows.map((p) => ({ ...p, stack: asStringArray(p.stack), points: asStringArray(p.points) }));
}

export async function getProject(id: string) {
  const p = await db.project.findUnique({ where: { id } });
  return p ? { ...p, stack: asStringArray(p.stack), points: asStringArray(p.points) } : null;
}
