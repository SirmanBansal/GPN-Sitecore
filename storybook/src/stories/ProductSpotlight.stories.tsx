import { Meta, StoryObj } from "@storybook/react";
import { Default } from "@components/layout/ProductSpotlight/ProductSpotlight";
import {
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const deviceImage = "/images/ProductSpotlight/productSpotlight.png";

interface ProductSpotlightData {
  title: string;
  tag: string;
  price: string;
  priceSubtext: string;
  priceDetail: string;
  priceDetailSubtext: string;
  content: string;
  ctaText: string;
  ctaHref: string;
  ctaTitle: string;
  overrideActionStyle: string;
  backgroundImageSrc: string;
  backgroundMdImageSrc: string;
  backgroundSmImageSrc: string;
  backgroundImage: string;
  backgroundMdImage: string;
  backgroundSmImage: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  titleHeadingLevel: string;
  titleFontSize: string;
  tagFontSize: string;
  descriptionFontSize: string;
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: boolean;
}

const createProductSpotlightStructure = (data: ProductSpotlightData) => {
  // Create base structure
  const structure = {
    title: { jsonValue: { value: data.title } },
    tag: { jsonValue: { value: data.tag } },
    price: { jsonValue: { value: data.price } },
    priceSubtext: { jsonValue: { value: data.priceSubtext } },
    priceDetail: { jsonValue: { value: data.priceDetail } },
    priceDetailSubtext: { jsonValue: { value: data.priceDetailSubtext } },
    content: { jsonValue: { value: data.content } },
    ctaTitle: { jsonValue: { value: data.ctaTitle } },
    ctaLink: {
      jsonValue: {
        value: {
          text: data.ctaText,
          href: data.ctaHref,
          class: "",
          id: "{8137ACC6-6ACF-490D-95B0-01F0840B1DCF}",
          querystring: "",
          anchor: "",
          target: "",
          title: data.ctaTitle,
          linktype: "internal",
        },
      },
    },
    overrideActionStyle: {
      targetItem: {
        value: {
          jsonValue: { value: data.overrideActionStyle },
        },
      },
    },
    titleHeadingLevel: {
      jsonValue: { value: data.titleHeadingLevel },
    },
    titleFontSize: {
      jsonValue: { value: data.titleFontSize },
    },
    descriptionFontSize: {
      jsonValue: { value: data.descriptionFontSize },
    },
    tagFontSize: {
      jsonValue: { value: data.tagFontSize },
    },
    animationType: {
      jsonValue: { value: data.animationType },
    },
    animationEasing: {
      jsonValue: { value: data.animationEasing },
    },
    animationDuration: {
      jsonValue: { value: data.animationDuration },
    },
    animationEnabled: {
      jsonValue: { value: data.animationEnabled },
    },
    mainImage: {
      jsonValue: {
        value: {
          src: data.backgroundImageSrc,
          alt: data.imageAlt,
          width: data.imageWidth,
          height: data.imageHeight,
        },
      },
      src: data.backgroundImageSrc,
      alt: data.imageAlt,
    },
    mainMdImage: {
      jsonValue: {
        value: {
          src: data.backgroundMdImageSrc,
          alt: data.imageAlt,
          width: data.imageWidth,
          height: data.imageHeight,
        },
      },
      src: data.backgroundMdImageSrc,
      alt: data.imageAlt,
    },
    mainSmImage: {
      jsonValue: {
        value: {
          src: data.backgroundSmImageSrc,
          alt: data.imageAlt,
          width: data.imageWidth,
          height: data.imageHeight,
        },
      },
      src: data.backgroundSmImageSrc,
      alt: data.imageAlt,
    },
    backgroundImage: {
      jsonValue: {
        value: {
          src: data.backgroundImage,
          alt: data.imageAlt,
          width: data.imageWidth,
          height: data.imageHeight,
        },
      },
      src: data.backgroundImage,
      alt: data.imageAlt,
    },
    backgroundMdImage: {
      jsonValue: {
        value: {
          src: data.backgroundMdImage,
          alt: data.imageAlt,
          width: data.imageWidth,
          height: data.imageHeight,
        },
      },
      src: data.backgroundMdImage,
      alt: data.imageAlt,
    },
    backgroundSmImage: {
      jsonValue: {
        value: {
          src: data.backgroundSmImage,
          alt: data.imageAlt,
          width: data.imageWidth,
          height: data.imageHeight,
        },
      },
      src: data.backgroundSmImage,
      alt: data.imageAlt,
    },
  };

  return structure;
};

interface StoryArgs {
  Title: string;
  Tag: string;
  Price: string;
  PriceSubtext: string;
  PriceDetail: string;
  PriceDetailSubtext: string;
  Content: string;
  CtaText: string;
  CtaHref: string;
  CtaTitle: string;
  OverrideActionStyle: string;
  BackgroundImageSrc: string;
  BackgroundMdImageSrc: string;
  BackgroundSmImageSrc: string;
  BackgroundImage: string;
  BackgroundMdImage: string;
  BackgroundSmImage: string;
  ImageAlt: string;
  ImageWidth: number;
  ImageHeight: number;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  TagFontSize: string;
  DescriptionFontSize: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
}

const meta: Meta<StoryArgs> = {
  title: "Components/ProductSpotlight",
  argTypes: {
    Title: {
      name: "Title Text",
      control: "text",
      table: { category: "Content" },
    },
    Tag: {
      name: "Tag Text",
      control: "text",
      table: { category: "Content" },
    },
    Price: {
      name: "Price",
      control: "text",
      table: { category: "Content" },
    },
    PriceSubtext: {
      name: "Price Subtext",
      control: "text",
      table: { category: "Content" },
    },
    PriceDetail: {
      name: "Price Detail",
      control: "text",
      table: { category: "Content" },
    },
    PriceDetailSubtext: {
      name: "Price Detail Subtext",
      control: "text",
      table: { category: "Content" },
    },
    Content: {
      name: "Content",
      control: "text",
      table: { category: "Content" },
    },
    CtaText: {
      name: "Button Text",
      control: "text",
      table: { category: "CTA" },
    },
    CtaHref: {
      name: "Button Link",
      control: "text",
      table: { category: "CTA" },
    },
    CtaTitle: {
      name: "Button Title",
      control: "text",
      table: { category: "CTA" },
    },
    OverrideActionStyle: {
      name: "Override Action Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
    },
    BackgroundImageSrc: {
      name: "Background Image Source",
      control: "text",
      table: { category: "Media" },
    },
    BackgroundMdImageSrc: {
      name: "Background Image (Tablet) Source",
      control: "text",
      table: { category: "Media" },
    },
    BackgroundSmImageSrc: {
      name: "Background Image (Mobile) Source",
      control: "text",
      table: { category: "Media" },
    },
    BackgroundImage: {
      name: "Background Image",
      control: "text",
      table: { category: "Background Media" },
    },
    BackgroundMdImage: {
      name: "Background Image (Tablet)",
      control: "text",
      table: { category: "Background Media" },
    },
    BackgroundSmImage: {
      name: "Background Image (Mobile)",
      control: "text",
      table: { category: "Background Media" },
    },
    ImageAlt: {
      name: "Image Alt Text",
      control: "text",
      table: { category: "Media" },
    },
    ImageWidth: {
      name: "Image Width",
      control: "number",
      table: { category: "Media" },
    },
    ImageHeight: {
      name: "Image Height",
      control: "number",
      table: { category: "Media" },
    },
    TitleHeadingLevel: {
      name: "Title Heading (H1-H6)",
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TitleFontSize: {
      name: "Title Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TagFontSize: {
      name: "Tag Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    DescriptionFontSize: {
      name: "Description Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    AnimationType: {
      name: "Animation Type",
      control: "select",
      options: GLOBAL_ANIMATION_OPTIONS,
      table: { category: "Animation" },
    },
    AnimationEasing: {
      name: "Animation Easing",
      control: "select",
      options: GLOBAL_EASING_OPTIONS,
      table: { category: "Animation" },
    },
    AnimationDuration: {
      name: "Animation Duration (ms)",
      control: "text",
      description: "Enter duration in milliseconds (e.g. 1000, 2000, etc)",
      table: { category: "Animation" },
    },
    AnimationEnabled: {
      name: "Animation Enabled",
      control: "boolean",
      table: { category: "Animation" },
    },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const TwoColumnWithPriceDetails: Story = {
  args: {
    Title: "Payments - wherever, whenever",
    Tag: "Starter kit starting at $0/month<sup>2</sup>",
    Price: "$0",
    PriceSubtext: "Starter kit starting at $0/month<sup>2</sup>",
    PriceDetail: "No interest",
    PriceDetailSubtext: "Pay later options with no interest<sup>3</sup>",
    Content:
        '<ul class="check-marked-list"><li>Tap to pay</li><li>Speedy set up, easy to use</li><li>Variant font vector</li><li>Inspect pencil prototype</li></ul>' ,    CtaText: "Learn more",
    CtaHref: "/cards/content-cards",
    CtaTitle: "Learn more",
    OverrideActionStyle: "",
    BackgroundImageSrc: deviceImage,
    BackgroundMdImageSrc: "",
    BackgroundSmImageSrc: "",
    BackgroundImage: "",
    BackgroundMdImage: "",
    BackgroundSmImage: "",
    ImageAlt: "Product image",
    ImageWidth: 600,
    ImageHeight: 400,
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Two column layout with price details (Criteria 2)",
      },
    },
  },
  render: (args: StoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    const backendData: ProductSpotlightData = {
      title: args.Title,
      tag: args.Tag,
      price: args.Price,
      priceSubtext: args.PriceSubtext,
      priceDetail: args.PriceDetail,
      priceDetailSubtext: args.PriceDetailSubtext,
      content: args.Content,
      ctaText: args.CtaText,
      ctaHref: args.CtaHref,
      ctaTitle: args.CtaTitle,
      overrideActionStyle: args.OverrideActionStyle,
      backgroundImageSrc: args.BackgroundImageSrc,
      backgroundMdImageSrc: args.BackgroundMdImageSrc,
      backgroundSmImageSrc: args.BackgroundSmImageSrc,
      backgroundImage: args.BackgroundImage,
      backgroundMdImage: args.BackgroundMdImage,
      backgroundSmImage: args.BackgroundSmImage,
      imageAlt: args.ImageAlt,
      imageWidth: args.ImageWidth,
      imageHeight: args.ImageHeight,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      descriptionFontSize: args.DescriptionFontSize,
      tagFontSize: args.TagFontSize,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
    };

    const structure = createProductSpotlightStructure(backendData);

    return (
      <Default
        key={refreshKey}
        {...aosAttributes}
        params={{
          titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
          titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
          descriptionFontSize: `{"Value":{"value":"${args.DescriptionFontSize}"}}`,
          tagFontSize: `{"Value":{"value":"${args.TagFontSize}"}}`,
          Styles: "",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        fields={{
          data: {
            item: structure,
          },
        }}
      />
    );
  },
};

export const TwoColumnWithoutPriceDetails: Story = {
  args: {
    Title: "Payments - wherever, whenever",
    Tag: "Starter kit starting at $0/month<sup>2</sup>",
    Price: "", 
    PriceSubtext: "",
    PriceDetail: "", 
    PriceDetailSubtext: "",
    Content:
      '<div class="content-wrapper">' +
        '<ul class="check-marked-list left-section">' +
          '<li>Tap to pay</li>' +
          '<li>Speedy set up, easy to use</li>' +
          '<li>Variant font vector</li>' +
          '<li>Inspect pencil prototype</li>' +
          '<li>Move duplicate scrolling</li>' +
          '<li>Scale fill figma comment</li>' +
          '<li>Speedy set up, easy to use</li>' +
        '</ul>' +
        '<ul class="check-marked-list right-section">' +
          '<li>Tap to pay</li>' +
          '<li>Speedy set up, easy to use</li>' +
          '<li>Variant font vector</li>' +
          '<li>Inspect pencil prototype</li>' +
          '<li>Move duplicate scrolling</li>' +
          '<li>Scale fill figma comment</li>' +
          '<li>Speedy set up, easy to use</li>' +
        '</ul>' +
    '</div>',
    CtaText: "Learn more",
    CtaHref: "/cards/content-cards",
    CtaTitle: "Learn more",
    OverrideActionStyle: "",
    BackgroundImageSrc: deviceImage,
    BackgroundMdImageSrc: "",
    BackgroundSmImageSrc: "",
    BackgroundImage: "",
    BackgroundMdImage: "",
    BackgroundSmImage: "",
    ImageAlt: "Product image",
    ImageWidth: 600,
    ImageHeight: 400,
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Two column layout without price details (Criteria 3)",
      },
    },
  },
  render: (args: StoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    const backendData: ProductSpotlightData = {
      title: args.Title,
      tag: args.Tag,
      price: args.Price,
      priceSubtext: args.PriceSubtext,
      priceDetail: args.PriceDetail,
      priceDetailSubtext: args.PriceDetailSubtext,
      content: args.Content,
      ctaText: args.CtaText,
      ctaHref: args.CtaHref,
      ctaTitle: args.CtaTitle,
      overrideActionStyle: args.OverrideActionStyle,
      backgroundImageSrc: args.BackgroundImageSrc,
      backgroundMdImageSrc: args.BackgroundMdImageSrc,
      backgroundSmImageSrc: args.BackgroundSmImageSrc,
      backgroundImage: args.BackgroundImage,
      backgroundMdImage: args.BackgroundMdImage,
      backgroundSmImage: args.BackgroundSmImage,
      imageAlt: args.ImageAlt,
      imageWidth: args.ImageWidth,
      imageHeight: args.ImageHeight,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      descriptionFontSize: args.DescriptionFontSize,
      tagFontSize: args.TagFontSize,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
    };

    const structure = createProductSpotlightStructure(backendData);

    return (
      <Default
        key={refreshKey}
        {...aosAttributes}
        params={{
          titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
          titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
          descriptionFontSize: `{"Value":{"value":"${args.DescriptionFontSize}"}}`,
          tagFontSize: `{"Value":{"value":"${args.TagFontSize}"}}`,
          Styles: "",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        fields={{
          data: {
            item: structure,
          },
        }}
      />
    );
  },
};
