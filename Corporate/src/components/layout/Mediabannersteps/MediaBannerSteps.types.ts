import { MediaItem } from '@/components/ui/GPMedia/GPMedia.types';
import { ComponentParams, LinkField } from '@sitecore-jss/sitecore-jss-nextjs';

export interface MediaBannerProps {
  params: ComponentParams;

  fields: {
    data: {
      item: MediaItem & {
        brow: JsonValue;
        calloutTitle: JsonValue;
        calloutTag: JsonValue;
        details: JsonValue;
        tag: JsonValue;
        title: JsonValue;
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
            displayIn: {
              targetItem: {
                value: {
                  jsonValue?: {
                    value: string;
                  };
                };
              };
            };
            ctas: {
              results: {
                ctaTitle: JsonValue;
                ctaLink: {
                  jsonValue: LinkField;
                };
                overrideActionStyle: {
                  targetItem: {
                    value: JsonValue;
                  };
                };
              }[];
            };
          }[];
        };
        steps: {
          targetItems: {
            stepTitle: JsonValue;
            stepDetails: JsonValue;
          }[];
        };
      };
    };
  };
}
