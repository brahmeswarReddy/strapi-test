import type { Schema, Struct } from '@strapi/strapi';

export interface HomeBannerBannerDescription extends Struct.ComponentSchema {
  collectionName: 'components_home_banner_banner_descriptions';
  info: {
    displayName: 'BannerDescription';
  };
  attributes: {};
}

export interface HomeBannerBannerSection extends Struct.ComponentSchema {
  collectionName: 'components_home_banner_banner_sections';
  info: {
    displayName: 'BannerSection';
    icon: 'bold';
  };
  attributes: {
    BannerDescription: Schema.Attribute.Text;
    BannerImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    BannerTitle: Schema.Attribute.String;
    BannerVideo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    link: Schema.Attribute.Component<'link.link', false>;
  };
}

export interface HomeBannerBannerTitle extends Struct.ComponentSchema {
  collectionName: 'components_home_banner_banner_titles';
  info: {
    displayName: 'BannerTitle';
    icon: 'bold';
  };
  attributes: {
    ourinsightsection: Schema.Attribute.Component<
      'ourinsightsection.ourinsightsection',
      false
    >;
    whycapitalmindsection: Schema.Attribute.Component<
      'whycapitalmind-section.why-capitalmind-section',
      false
    >;
  };
}

export interface InvestcardsInvestcards extends Struct.ComponentSchema {
  collectionName: 'components_investcards_investcards';
  info: {
    displayName: 'investcards';
  };
  attributes: {
    carddescription: Schema.Attribute.Text;
    cardimage: Schema.Attribute.Media<'images' | 'files'>;
    cardlink: Schema.Attribute.Component<'link.link', false>;
    cardtitle: Schema.Attribute.Text;
  };
}

export interface InvestsectionInvestsection extends Struct.ComponentSchema {
  collectionName: 'components_investsection_investsections';
  info: {
    displayName: 'investsection';
    icon: 'information';
  };
  attributes: {
    investcards: Schema.Attribute.Component<'investcards.investcards', true>;
    investdescription: Schema.Attribute.Text;
    investtilte: Schema.Attribute.String;
  };
}

export interface LinkLink extends Struct.ComponentSchema {
  collectionName: 'components_link_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String;
    isExtranal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String;
  };
}

export interface OurinsightcardsOurinsightcards extends Struct.ComponentSchema {
  collectionName: 'components_ourinsightcards_ourinsightcards';
  info: {
    displayName: 'ourinsightcards';
  };
  attributes: {
    carddate: Schema.Attribute.Date;
    cardimage: Schema.Attribute.Media<'images'>;
    insightcardtitle: Schema.Attribute.Text;
    link: Schema.Attribute.Component<'link.link', false>;
    tagimage: Schema.Attribute.Media<'images'>;
    tagtype: Schema.Attribute.String;
  };
}

export interface OurinsightsectionOurinsightsection
  extends Struct.ComponentSchema {
  collectionName: 'components_ourinsightsection_ourinsightsections';
  info: {
    displayName: 'ourinsightsection';
    icon: 'briefcase';
  };
  attributes: {
    ourinsightcards: Schema.Attribute.Component<
      'ourinsightcards.ourinsightcards',
      true
    >;
    ourtitle: Schema.Attribute.String;
    sectioncta: Schema.Attribute.Component<'link.link', false>;
  };
}

export interface SharedAbouUstSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_abou_ust_sections';
  info: {
    displayName: 'Abou ust section';
    icon: 'dashboard';
  };
  attributes: {
    AboutImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    AboutusDescription: Schema.Attribute.String;
    AboutUsTitle: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface WhycapitalmindSectionWhyCapitalmindSection
  extends Struct.ComponentSchema {
  collectionName: 'components_whycapitalmind_section_why_capitalmind_sections';
  info: {
    displayName: 'why-capitalmindSection';
  };
  attributes: {
    WhyCapitalmindCard: Schema.Attribute.Component<
      'whycapitalmind.whycapitalmind-section',
      true
    >;
    WhyCapitalmindTitle: Schema.Attribute.String;
  };
}

export interface WhycapitalmindWhycapitalmindSection
  extends Struct.ComponentSchema {
  collectionName: 'components_whycapitalmind_whycapitalmind_sections';
  info: {
    displayName: 'whycapitalmindCards';
  };
  attributes: {
    CardDescription: Schema.Attribute.String;
    CardImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    CardText: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'home-banner.banner-description': HomeBannerBannerDescription;
      'home-banner.banner-section': HomeBannerBannerSection;
      'home-banner.banner-title': HomeBannerBannerTitle;
      'investcards.investcards': InvestcardsInvestcards;
      'investsection.investsection': InvestsectionInvestsection;
      'link.link': LinkLink;
      'ourinsightcards.ourinsightcards': OurinsightcardsOurinsightcards;
      'ourinsightsection.ourinsightsection': OurinsightsectionOurinsightsection;
      'shared.abou-ust-section': SharedAbouUstSection;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'whycapitalmind-section.why-capitalmind-section': WhycapitalmindSectionWhyCapitalmindSection;
      'whycapitalmind.whycapitalmind-section': WhycapitalmindWhycapitalmindSection;
    }
  }
}
