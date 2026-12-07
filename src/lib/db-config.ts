/**
 * Connection settings for the MariaDB/MySQL driver adapter, from DATABASE_URL.
 * Shared by the app (lib/db.ts) and scripts (prisma/seed.ts), so keep it free of server-only imports.
 *
 *   Local Docker MySQL:  mysql://user:pass@localhost:3306/portfolio
 *   MariaDB Cloud:       mysql://user:pass@<host>:<port>/portfolio?sslaccept=strict
 *
 * TLS turns on when the URL has `sslaccept=strict` (verify the server certificate, what MariaDB Cloud needs)
 * or `sslaccept=accept_invalid_certs` (encrypt without verifying). `sslaccept` is also what Prisma Migrate
 * reads from the same URL, so one setting covers both the app and migrations.
 */
export function dbPoolConfig(url: string) {
  const u = new URL(url);
  const sslaccept = u.searchParams.get("sslaccept");
  const isLocal = ["localhost", "127.0.0.1", "::1"].includes(u.hostname);
  return {
    host: u.hostname,
    port: Number(u.port || 3306),
    user: decodeURIComponent(u.username),
    password: decodeURIComponent(u.password),
    database: u.pathname.replace(/^\//, ""),
    connectionLimit: Number(u.searchParams.get("connection_limit") ?? 5),
    connectTimeout: 10_000,
    ssl: sslaccept === "strict" ? { rejectUnauthorized: true } : sslaccept === "accept_invalid_certs" ? { rejectUnauthorized: false } : undefined,
    // Only needed for MySQL 8's default auth over a non-TLS local connection (Docker); never for remote hosts.
    allowPublicKeyRetrieval: isLocal && !sslaccept,
  };
}
