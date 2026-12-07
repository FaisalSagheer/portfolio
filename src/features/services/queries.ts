import "server-only";
import { db } from "@/lib/db";

export async function listServices() {
  return db.service.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    include: { projects: { select: { id: true, name: true, slug: true } } },
  });
}

export async function getService(id: string) {
  return db.service.findUnique({ where: { id }, include: { projects: { select: { id: true } } } });
}
