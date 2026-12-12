import "server-only";
import { db } from "@/lib/db";

/** Newest first; unread ones first within that. */
export const listMessages = () =>
  db.message.findMany({ orderBy: [{ read: "asc" }, { createdAt: "desc" }], select: { id: true, name: true, email: true, phone: true, body: true, read: true, createdAt: true } });

export const unreadMessageCount = () => db.message.count({ where: { read: false } });
