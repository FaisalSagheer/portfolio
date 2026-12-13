import "server-only";
import { createHash } from "node:crypto";

/** A one-way fingerprint for rate limits, so IP addresses and emails are never stored as text. */
export const fingerprint = (value: string) =>
  createHash("sha256").update(`${value}:${process.env.AUTH_SECRET ?? ""}`).digest("hex");

/** The visitor's address as the host reports it (Vercel sets x-forwarded-for itself). */
export const clientAddress = (headers: Headers) =>
  headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
