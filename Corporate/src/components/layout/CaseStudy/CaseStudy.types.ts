import { LinkField } from '@sitecore-jss/sitecore-jss-nextjs';

export interface CaseStudyProps {
  params: {
    imageVariant: string;
    foreGroundColorVariant: string;
    titleFontSize: string;
    tagFontSize: string;
    animations: string;
    backgroundColorVariant: string;
  };

  fields: {
    data: {
      item: {
        logo: BackgroundImage;
        backgroundImage: BackgroundImage;
        title: JsonValue;
        tag: JsonValue;
        ctaTitle?: JsonValue;
        ctaLink?: { jsonValue: LinkField };
        overrideActionStyle?: {
          targetItem: {
            value: JsonValue;
          };
        };
        mainImage: BackgroundImage;
        mainMdImage: BackgroundImage;
        mainSmImage: BackgroundImage;
        focusXDesktop: JsonValue;
        focusYDesktop: JsonValue;
        focusXTablet: JsonValue;
        focusYTablet: JsonValue;
        focusXMobile: JsonValue;
        focusYMobile: JsonValue;
      };
    };
  };
}
