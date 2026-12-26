import "server-only";
import { db } from "@/lib/db";

export const listCertifications = () => db.certification.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
export const getCertification = (id: string) => db.certification.findUnique({ where: { id } });
