import { RichTextField, LinkField } from '@sitecore-jss/sitecore-jss-nextjs';

interface FeatureDataProp {
  brow: { jsonValue: RichTextField };
  title: { jsonValue: RichTextField };
  tag: { jsonValue: RichTextField };
  details: { jsonValue: RichTextField };
  chartTitle: { jsonValue: RichTextField };
  chartTag: { jsonValue: RichTextField };
  chartFootnote: { jsonValue: RichTextField };
  chartRTE: { jsonValue: RichTextField };
  ctaTitle?: JsonValue;
  ctaLink?: { jsonValue: LinkField };
  overrideActionStyle?: {
    targetItem: {
      value: JsonValue;
    };
  };
}
interface Fields {
  data: {
    item: FeatureDataProp;
  };
}
export interface FeatureContentDataProps {
  params: {
    [key: string]: string;
  };
  fields: Fields;
}
