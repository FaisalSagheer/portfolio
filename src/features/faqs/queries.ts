import "server-only";
import { db } from "@/lib/db";

export const listFaqs = () => db.faq.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
export const getFaq = (id: string) => db.faq.findUnique({ where: { id } });
