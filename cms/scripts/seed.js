/**
 * Seed Strapi with the portfolio's content.
 *
 *   npm run seed          # only if no projects exist yet
 *   npm run seed -- --force   # wipe site content (not users/media) and seed again
 *
 * Source: ../src/content/site-content.json (the same file the site falls back to),
 * images and the CV from ../public.
 */
const fs = require('fs');
const path = require('path');
const { createStrapi, compileStrapi } = require('@strapi/strapi');

const SITE = path.resolve(__dirname, '..', '..');
const content = JSON.parse(fs.readFileSync(path.join(SITE, 'src', 'content', 'site-content.json'), 'utf8'));
const FORCE = process.argv.includes('--force');

const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', pdf: 'application/pdf' };

async function upload(app, publicPath, name) {
  const filePath = path.join(SITE, 'public', publicPath.replace(/^\//, ''));
  if (!fs.existsSync(filePath)) { console.warn(`  ! missing file ${filePath}`); return null; }
  const ext = path.extname(filePath).slice(1).toLowerCase();
  const [file] = await app.plugin('upload').service('upload').upload({
    files: { filepath: filePath, originalFilename: path.basename(filePath), mimetype: MIME[ext] || 'application/octet-stream', size: fs.statSync(filePath).size },
    data: { fileInfo: { name, alternativeText: name, caption: name } },
  });
  return file;
}

async function upsertSingle(app, uid, data) {
  const docs = app.documents(uid);
  const existing = await docs.findFirst();
  return existing ? docs.update({ documentId: existing.documentId, data }) : docs.create({ data });
}

async function wipe(app, uid) {
  const docs = app.documents(uid);
  for (const d of await docs.findMany({ limit: 1000 })) await docs.delete({ documentId: d.documentId });
}

async function main() {
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';
  try {
    const projectsUid = 'api::project.project';
    const count = await app.documents(projectsUid).count();
    if (count > 0 && !FORCE) {
      console.log(`Strapi already has ${count} project(s); nothing seeded. Use "npm run seed -- --force" to reseed.`);
      return;
    }
    if (FORCE) {
      for (const uid of ['api::offering.offering', projectsUid, 'api::experience.experience', 'api::faq.faq']) await wipe(app, uid);
      console.log('Wiped existing site content.');
    }

    // Site settings (+ CV upload)
    const s = content.settings;
    const cv = await upload(app, s.cvUrl, `${s.name} CV`);
    await upsertSingle(app, 'api::site-setting.site-setting', {
      name: s.name, title: s.title, location: s.location, email: s.email, github: s.github, linkedin: s.linkedin,
      metaTitle: s.metaTitle, metaDescription: s.metaDescription, cv: cv?.id ?? null,
      nav: s.nav.map((n) => ({ label: n.label, section: n.section })),
    });
    console.log('✓ Site Settings');

    // Home page (all section copy and labels)
    await upsertSingle(app, 'api::home-page.home-page', content.home);
    console.log('✓ Home Page');

    // Projects (+ cover uploads)
    const projectIds = {};
    for (const [order, p] of content.projects.entries()) {
      const cover = await upload(app, p.cover, `${p.name} cover`);
      const doc = await app.documents(projectsUid).create({
        status: 'published',
        data: {
          name: p.name, slug: p.slug, tag: p.tag, category: p.category, href: p.href || null, order,
          cover: cover?.id ?? null,
          stack: p.stack.map((label) => ({ label })),
          points: p.points.map((text) => ({ text })),
        },
      });
      projectIds[p.slug] = doc.documentId;
    }
    console.log(`✓ ${content.projects.length} Projects`);

    // Services, linked to projects
    for (const [order, sv] of content.services.entries()) {
      await app.documents('api::offering.offering').create({
        status: 'published',
        data: { title: sv.title, description: sv.description, order, projects: { connect: sv.projects.map((slug) => ({ documentId: projectIds[slug] })) } },
      });
    }
    console.log(`✓ ${content.services.length} Services`);

    // Experience
    for (const [order, e] of content.experience.entries()) {
      await app.documents('api::experience.experience').create({
        status: 'published',
        data: { role: e.role, company: e.company, period: e.period, year: e.year, note: e.note, current: e.current, order,
          points: e.points.map((text) => ({ text })), tags: e.tags.map((label) => ({ label })) },
      });
    }
    console.log(`✓ ${content.experience.length} Experience entries`);

    // FAQs
    for (const [order, f] of content.faqs.entries()) {
      await app.documents('api::faq.faq').create({ status: 'published', data: { question: f.question, answer: f.answer, order } });
    }
    console.log(`✓ ${content.faqs.length} FAQs`);
    console.log('Seed complete.');
  } finally {
    await app.destroy();
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
