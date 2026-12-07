import { loadEnvConfig } from "@next/env";
import { defineConfig, env } from "prisma/config";

// Load .env / .env.local the same way Next.js does, so Prisma and the app share DATABASE_URL.
loadEnvConfig(process.cwd());

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
