import { ComponentParams, ComponentRendering } from '@sitecore-jss/sitecore-jss-nextjs';

export interface IconCardListProps {
  rendering: ComponentRendering & { params: ComponentParams } & { fields: Field };
  params: {
    [key: string]: string;
  };
  cssClass?: string;
}

export interface ChildResult {
  id: string;
  title: JsonValue;
  details: JsonValue;
  tag: JsonValue;
  ctaLink: CTAField;
  ctaTitle: JsonValue;
  icon: { jsonValue: { url: string } };
  mainImage: ImageObject;
  iconColourVariant: { targetItem: { value: JsonValue } };
  overrideActionStyle: {
    targetItem: {
      value: JsonValue;
    };
  };
}

export interface Field {
  data: {
    item: {
      listTitle: JsonValue;
      ctaLink: CTAField;
      ctaTitle: JsonValue;
      overrideActionStyle: {
        targetItem: {
          value: JsonValue;
        };
      };
      children: {
        results: ChildResult[];
      };
    };
  };
}
