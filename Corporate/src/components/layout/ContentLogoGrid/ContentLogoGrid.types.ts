import {
  ComponentParams,
  ComponentRendering,
  LinkField,
  RichTextField,
} from '@sitecore-jss/sitecore-jss-nextjs';

interface LogoObject {
  id: string;
  url: {
    jsonValue: LinkField;
  };
  image: ImageObject;
  caption: JsonValue;
}

interface Fields {
  data: {
    item: {
      details: { jsonValue: RichTextField };
      tag: { jsonValue: RichTextField };
      title: { jsonValue: RichTextField };
      ctaTitle?: JsonValue;
      ctaLink?: { jsonValue: LinkField };
      overrideActionStyle?: {
        targetItem: {
          value: JsonValue;
        };
      };
      logos: {
        results: LogoObject[];
      };
    };
  };
}

export interface ContentLogoGridProps {
  rendering: ComponentRendering & { params: ComponentParams };
  params: ComponentParams;
  fields: Fields;
}
