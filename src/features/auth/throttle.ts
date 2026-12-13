import "server-only";
import { clientAddress, fingerprint } from "@/lib/client-hash";
import { db } from "@/lib/db";

export const LOCK_MINUTES = 15;
/** Wrong passwords allowed per window: from one address, and for one account across all addresses. */
const PER_ADDRESS = 5;
const PER_ACCOUNT = 30;

/**
 * Reserve a sign-in attempt. The row is written before counting, so guesses sent at the same instant
 * can't all slip under the limit. Returns false when locked; a refused attempt isn't kept, so hammering
 * a locked sign-in doesn't extend the lock.
 */
export async function takeLoginAttempt(headers: Headers, email: string) {
  const address = fingerprint(`login-address:${clientAddress(headers)}`);
  const account = fingerprint(`login-account:${email}`);
  const since = new Date(Date.now() - LOCK_MINUTES * 60_000);

  const rows = await db.$transaction([
    db.loginAttempt.create({ data: { key: address } }),
    db.loginAttempt.create({ data: { key: account } }),
  ]);
  const [fromAddress, forAccount] = await Promise.all([
    db.loginAttempt.count({ where: { key: address, createdAt: { gte: since } } }),
    db.loginAttempt.count({ where: { key: account, createdAt: { gte: since } } }),
  ]);

  if (fromAddress > PER_ADDRESS || forAccount > PER_ACCOUNT) {
    await db.loginAttempt.deleteMany({ where: { id: { in: rows.map((r) => r.id) } } });
    return false;
  }
  return true;
}

/** After a correct password: forget this address's and account's wrong tries, and drop day-old rows. */
export async function clearLoginAttempts(headers: Headers, email: string) {
  await db.loginAttempt.deleteMany({
    where: {
      OR: [
        { key: fingerprint(`login-address:${clientAddress(headers)}`) },
        { key: fingerprint(`login-account:${email}`) },
        { createdAt: { lt: new Date(Date.now() - 86_400_000) } },
      ],
    },
  });
}
