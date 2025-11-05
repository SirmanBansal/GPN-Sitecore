import { MediaItem } from '@/components/ui/GPMedia/GPMedia.types';
import {
  ComponentParams,
  ComponentRendering,
  LinkField,
  RichTextField,
} from '@sitecore-jss/sitecore-jss-nextjs';

interface CTAItem {
  id: string;
  ctaTitle: JsonValue;
  ctaLink: { jsonValue: LinkField };
  overrideActionStyle: {
    targetItem: {
      value: JsonValue;
    };
  };
}

interface Fields {
  data: {
    item: MediaItem & {
      brow: { jsonValue: RichTextField };
      details: { jsonValue: RichTextField };
      tag: { jsonValue: RichTextField };
      title: { jsonValue: RichTextField };
      imageType: {
        targetItem: {
          Value: JsonValue;
        };
      };
      focusXMobile: JsonValue;
      focusYMobile: JsonValue;
      focusYTablet: JsonValue;
      focusXDesktop: JsonValue;
      focusXTablet: JsonValue;
      focusYDesktop: JsonValue;
      mediaSize: {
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
          id: string;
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

export interface L3HeroProps {
  rendering: ComponentRendering & { params: ComponentParams };
  params: ComponentParams;
  fields: Fields;
}
