import { ComponentParams, LinkField, RichTextField } from '@sitecore-jss/sitecore-jss-nextjs';

interface AccordionItem {
  trayHeading: { jsonValue: RichTextField };
  trayContent: JsonValue;
  ctaTitle?: JsonValue;
  ctaLink?: { jsonValue: LinkField };
  overrideActionStyle?: {
    targetItem: {
      value: JsonValue;
    };
  };
  heading: JsonValue;
  content: JsonValue;
}

interface Fields {
  data: {
    item: {
      title: { jsonValue: RichTextField };
      enableFAQSchema: JsonValueBoolean;
      accordionItems: {
        results: AccordionItem[];
      };
    };
  };
}

export interface AccordionProps {
  params: ComponentParams;
  fields: Fields;
}
