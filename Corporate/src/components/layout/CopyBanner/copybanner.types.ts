import { LinkField } from '@sitecore-jss/sitecore-jss-nextjs';

interface CTAItem {
  ctaTitle: JsonValue;
  ctaLink: { jsonValue: LinkField };
  overrideActionStyle: {
    targetItem: {
      value: JsonValue;
    };
  };
}

export interface CopyBannerFields {
  data: {
    item: {
      title: JsonValue;
      tag: JsonValue;
      details: JsonValue;
      backgroundImage: ImageObject;
      backgroundMdImage: ImageObject;
      backgroundSmImage: ImageObject;
      mainImage: ImageObject;
      mainMdImage: ImageObject;
      mainSmImage: ImageObject;
      focusXDesktop: JsonValue;
      focusYDesktop: JsonValue;
      focusXTablet: JsonValue;
      focusYTablet: JsonValue;
      focusXMobile: JsonValue;
      focusYMobile: JsonValue;
      mediaSize?: {
        targetItem: {
          Value: {
            jsonValue: {
              value: string;
            };
          };
        };
      };
      ctasParent: {
        results: {
          displayIn: {
            targetItem: {
              value: JsonValue;
            };
          };
          ctas: {
            results: CTAItem[];
          };
        }[];
      };
    };
  };
}
