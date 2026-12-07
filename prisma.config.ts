import { loadEnvConfig } from "@next/env";
import { defineConfig } from "prisma/config";

// Load .env / .env.local the same way Next.js does, so Prisma and the app share DATABASE_URL.
loadEnvConfig(process.cwd());

const url = process.env.DATABASE_URL;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  // Only when set: `prisma generate` (part of `npm run build`) must work without a database, so a deploy
  // with no DATABASE_URL still builds and serves the bundled content. Migrate/seed need it and say so.
  ...(url ? { datasource: { url } } : {}),
});
