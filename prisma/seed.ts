/**
 * Seed the database (local MySQL or MariaDB Cloud) with the site's current content and an admin user.
 *   npm run db:seed
 * Content: src/content/site-content.json (only inserted when the tables are empty).
 * Admin:   ADMIN_EMAIL / ADMIN_PASSWORD from .env.local (created if missing; password set only on create).
 */
import { loadEnvConfig } from "@next/env";
import bcrypt from "bcryptjs";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client";
import { dbPoolConfig } from "../src/lib/db-config";
import content from "../src/content/site-content.json";

loadEnvConfig(process.cwd());

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set (see .env.example)");
const db = new PrismaClient({ adapter: new PrismaMariaDb(dbPoolConfig(process.env.DATABASE_URL)) });

async function main() {
  // Settings + all page copy (singleton row)
  await db.siteContent.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, settings: content.settings, home: content.home },
  });
  console.log("✓ Site settings & copy");

  if ((await db.project.count()) === 0) {
    const ids: Record<string, string> = {};
    for (const [order, p] of content.projects.entries()) {
      const row = await db.project.create({
        data: { slug: p.slug, name: p.name, tag: p.tag, category: p.category, href: p.href, cover: p.cover, stack: p.stack, points: p.points, order },
      });
      ids[p.slug] = row.id;
    }
    for (const [order, s] of content.services.entries()) {
      await db.service.create({
        data: { title: s.title, description: s.description, order, projects: { connect: s.projects.filter((slug) => ids[slug]).map((slug) => ({ id: ids[slug] })) } },
      });
    }
    console.log(`✓ ${content.projects.length} projects, ${content.services.length} services`);
  } else console.log("• Projects already exist, skipped projects/services");

  // Case studies: fill drafts into projects that don't have one yet (never overwrites text edited in /admin).
  let filled = 0;
  for (const p of content.projects) {
    const r = await db.project.updateMany({
      where: { slug: p.slug, summary: null, context: null, approach: null, outcome: null },
      data: {
        caseStudy: p.caseStudy, summary: p.summary || null, role: p.role, period: p.period,
        context: p.context || null, approach: p.approach || null, outcome: p.outcome || null,
      },
    });
    filled += r.count;
  }
  console.log(filled ? `✓ Case-study drafts added to ${filled} project(s)` : "• Case studies already filled, skipped");

  if ((await db.experience.count()) === 0) {
    for (const [order, e] of content.experience.entries()) {
      await db.experience.create({ data: { role: e.role, company: e.company, period: e.period, year: e.year, note: e.note, current: e.current, points: e.points, tags: e.tags, order } });
    }
    console.log(`✓ ${content.experience.length} experience entries`);
  } else console.log("• Experience already exists, skipped");

  if ((await db.faq.count()) === 0) {
    for (const [order, f] of content.faqs.entries()) await db.faq.create({ data: { question: f.question, answer: f.answer, order } });
    console.log(`✓ ${content.faqs.length} FAQs`);
  } else console.log("• FAQs already exist, skipped");

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    if (password.length < 12) throw new Error("ADMIN_PASSWORD must be at least 12 characters");
    const existing = await db.user.findUnique({ where: { email } });
    if (!existing) {
      await db.user.create({ data: { email, name: content.settings.name, passwordHash: await bcrypt.hash(password, 12) } });
      console.log(`✓ Admin user created (${email})`);
    } else console.log(`• Admin user ${email} already exists, password unchanged`);
  } else console.log("• ADMIN_EMAIL / ADMIN_PASSWORD not set, no admin user created");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
