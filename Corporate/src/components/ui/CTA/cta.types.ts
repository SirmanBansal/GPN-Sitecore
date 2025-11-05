import { LinkField } from '@sitecore-jss/sitecore-jss-nextjs';

export interface CtaGroupInterface {
  ctasParent?: {
    results: {
      id: string;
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
          id: string;
          ctaTitle: JsonValue;
          ctaLink: { jsonValue: LinkField };
          overrideActionStyle: {
            targetItem: {
              value: JsonValue;
            };
          };
          openInModal?: JsonValueBoolean;
          modalTheme?: {
            targetItem: {
              value: JsonValue;
            };
          };
        }[];
      };
    }[];
  };
  ctaTitle?: JsonValue;
  tabIndex?: number;
  ctaLink?: { jsonValue: LinkField };
  overrideActionStyle?: {
    targetItem: {
      value: JsonValue;
    };
  };
  openInModal?: JsonValueBoolean;
  modalTheme?: {
    targetItem: {
      value: JsonValue;
    };
  };
}
