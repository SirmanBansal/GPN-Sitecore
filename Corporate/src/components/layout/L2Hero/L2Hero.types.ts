import { CtaGroupInterface } from '@/components/ui/CTA/cta.types';
import { MediaItem } from '@/components/ui/GPMedia/GPMedia.types';
import {
  ComponentParams,
  ComponentRendering,
  RichTextField,
} from '@sitecore-jss/sitecore-jss-nextjs';

interface Fields {
  data: {
    item: MediaItem & {
      brow: { jsonValue: RichTextField };
      details: { jsonValue: RichTextField };
      tag: { jsonValue: RichTextField };
      title: { jsonValue: RichTextField };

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
      ctasParent: CtaGroupInterface['ctasParent'];
    };
  };
}

export interface L2HeroProps {
  rendering: ComponentRendering & { params: ComponentParams };
  params: ComponentParams;
  fields: Fields;
}
