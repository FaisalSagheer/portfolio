import type { Core } from '@strapi/strapi';

/** Content the portfolio site reads. The Public role gets read-only access (find/findOne) to these. */
const PUBLIC_READ = [
  'api::site-setting.site-setting',
  'api::home-page.home-page',
  'api::project.project',
  'api::offering.offering',
  'api::experience.experience',
  'api::faq.faq',
];

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * Make sure the Public role can read the site content (idempotent, runs on every start).
   * Writes are never granted to Public; editing happens in the admin panel.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
    if (!publicRole) return;

    const actions = PUBLIC_READ.flatMap((uid) => {
      const isSingle = strapi.contentTypes[uid as keyof typeof strapi.contentTypes]?.kind === 'singleType';
      return isSingle ? [`${uid}.find`] : [`${uid}.find`, `${uid}.findOne`];
    });

    for (const action of actions) {
      const exists = await strapi.db.query('plugin::users-permissions.permission').findOne({ where: { action, role: publicRole.id } });
      if (!exists) {
        await strapi.db.query('plugin::users-permissions.permission').create({ data: { action, role: publicRole.id } });
      }
    }
  },
};
