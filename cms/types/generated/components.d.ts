import type { Schema, Struct } from '@strapi/strapi';

export interface HomeContact extends Struct.ComponentSchema {
  collectionName: 'components_home_contacts';
  info: {
    displayName: 'Contact';
    icon: 'envelop';
  };
  attributes: {
    emailLabel: Schema.Attribute.String;
    formEmailPlaceholder: Schema.Attribute.String;
    formErrorMessage: Schema.Attribute.String;
    formMessagePlaceholder: Schema.Attribute.String;
    formNamePlaceholder: Schema.Attribute.String;
    formSentMessage: Schema.Attribute.String;
    formSubmitLabel: Schema.Attribute.String;
    githubLabel: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    linkedinLabel: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'shared.stat', true>;
    text: Schema.Attribute.Text;
  };
}

export interface HomeFaq extends Struct.ComponentSchema {
  collectionName: 'components_home_faqs';
  info: {
    displayName: 'FAQ';
    icon: 'question';
  };
  attributes: {
    heading: Schema.Attribute.String;
    hideLabel: Schema.Attribute.String;
    showLabel: Schema.Attribute.String;
  };
}

export interface HomeHero extends Struct.ComponentSchema {
  collectionName: 'components_home_heros';
  info: {
    displayName: 'Hero';
    icon: 'star';
  };
  attributes: {
    cvLabel: Schema.Attribute.String;
    greeting: Schema.Attribute.String;
    headingLine1: Schema.Attribute.String;
    headingLine2: Schema.Attribute.String;
    headingLine3: Schema.Attribute.String;
    hireLabel: Schema.Attribute.String;
  };
}

export interface HomeIntro extends Struct.ComponentSchema {
  collectionName: 'components_home_intros';
  info: {
    displayName: 'Intro';
    icon: 'user';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.info-card', true>;
    heading: Schema.Attribute.String;
    summary: Schema.Attribute.Text;
  };
}

export interface HomeJourney extends Struct.ComponentSchema {
  collectionName: 'components_home_journeys';
  info: {
    displayName: 'Journey';
    icon: 'clock';
  };
  attributes: {
    heading: Schema.Attribute.String;
    hideLabel: Schema.Attribute.String;
    moreLabel: Schema.Attribute.String;
  };
}

export interface HomeServices extends Struct.ComponentSchema {
  collectionName: 'components_home_servicess';
  info: {
    displayName: 'Services';
    icon: 'briefcase';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    usedOnLabel: Schema.Attribute.String;
  };
}

export interface HomeWork extends Struct.ComponentSchema {
  collectionName: 'components_home_works';
  info: {
    displayName: 'Work';
    icon: 'apps';
  };
  attributes: {
    allTabLabel: Schema.Attribute.String;
    builtWithLabel: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    highlightsLabel: Schema.Attribute.String;
    nextLabel: Schema.Attribute.String;
    previousLabel: Schema.Attribute.String;
    privateLabel: Schema.Attribute.String;
    privateNote: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    viewLabel: Schema.Attribute.String;
    visitLabel: Schema.Attribute.String;
    visitLiveLabel: Schema.Attribute.String;
  };
}

export interface SharedBullet extends Struct.ComponentSchema {
  collectionName: 'components_shared_bullets';
  info: {
    displayName: 'Bullet';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedInfoCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_info_cards';
  info: {
    displayName: 'Info card';
    icon: 'information';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_links';
  info: {
    displayName: 'Nav link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    section: Schema.Attribute.Enumeration<
      ['top', 'journey', 'work', 'services', 'contact']
    > &
      Schema.Attribute.Required;
  };
}

export interface SharedStat extends Struct.ComponentSchema {
  collectionName: 'components_shared_stats';
  info: {
    displayName: 'Stat';
    icon: 'chartBubble';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    suffix: Schema.Attribute.String;
    value: Schema.Attribute.Integer & Schema.Attribute.Required;
  };
}

export interface SharedTag extends Struct.ComponentSchema {
  collectionName: 'components_shared_tags';
  info: {
    displayName: 'Tag';
    icon: 'priceTag';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'home.contact': HomeContact;
      'home.faq': HomeFaq;
      'home.hero': HomeHero;
      'home.intro': HomeIntro;
      'home.journey': HomeJourney;
      'home.services': HomeServices;
      'home.work': HomeWork;
      'shared.bullet': SharedBullet;
      'shared.info-card': SharedInfoCard;
      'shared.nav-link': SharedNavLink;
      'shared.stat': SharedStat;
      'shared.tag': SharedTag;
    }
  }
}
