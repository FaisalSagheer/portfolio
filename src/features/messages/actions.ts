"use server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import { clientAddress, fingerprint } from "@/lib/client-hash";
import { db, hasDatabase } from "@/lib/db";
import { requireAdmin } from "@/features/auth/guard";
import { invalid, submittedValues, type ActionState } from "@/features/admin/lib/action-state";
import { contactSchema } from "./schema";

const PER_SENDER = { max: 3, minutes: 10 };
const GLOBAL_PER_DAY = 200;

/** Public: the contact form. Saves the message for /admin/messages. */
export async function submitMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error, formData);

  // Honeypot filled in. Some browsers' autofill fills hidden fields too, so dropping these would silently lose
  // real messages. Save it anyway (the rate limits below still cap bots) and note it in the logs.
  if (parsed.data.hp_check) console.warn("[messages] honeypot field was filled; saving the message anyway");

  if (!hasDatabase) {
    return { ok: false, message: "Messages can't be sent right now. Please use the email address on this page.", values: submittedValues(formData) };
  }

  try {
    // Same fingerprint as before: the address plus AUTH_SECRET.
    const ipHash = fingerprint(clientAddress(await headers()));
    const since = new Date(Date.now() - PER_SENDER.minutes * 60_000);
    const dayAgo = new Date(Date.now() - 86_400_000);
    const { name, email, message, country } = parsed.data;
    // Stored in one shape, with the dialling code: "+92 307 1234567".
    const phone = parsePhoneNumberFromString(parsed.data.phone, country as CountryCode)!.formatInternational();

    // Save first, then count including this one. Counting first let messages sent at the same instant
    // all see "0 so far" and get through together.
    const row = await db.message.create({ data: { name, email, phone, body: message, ipHash } });
    const [recent, today] = await Promise.all([
      db.message.count({ where: { ipHash, createdAt: { gte: since } } }),
      db.message.count({ where: { createdAt: { gte: dayAgo } } }),
    ]);
    if (recent > PER_SENDER.max || today > GLOBAL_PER_DAY) {
      await db.message.delete({ where: { id: row.id } });
      return { ok: false, message: "You've sent a few messages already. Please wait a few minutes and try again.", values: submittedValues(formData) };
    }
    console.info("[messages] saved a contact form message");
  } catch (err) {
    console.error("[messages] could not save message:", (err as Error).message);
    return { ok: false, message: "Something went wrong sending your message. Please try again, or use the email address on this page.", values: submittedValues(formData) };
  }

  revalidatePath("/admin", "layout");
  return { ok: true };
}

/** Admin: mark a message read or unread. */
export async function setMessageRead(id: string, read: boolean) {
  await requireAdmin();
  await db.message.update({ where: { id }, data: { read } });
  revalidatePath("/admin", "layout");
}

/** Admin: delete a message. */
export async function deleteMessage(id: string) {
  await requireAdmin();
  await db.message.delete({ where: { id } });
  revalidatePath("/admin", "layout");
}
