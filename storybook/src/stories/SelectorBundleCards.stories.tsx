import type { Meta, StoryObj } from "@storybook/react";
import { Default as SelectorBundleCards } from "@/components/layout/SelectorBundleCards/SelectorBundleCards";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@storybook-utils/aosHelper";
import { I18nProviderDecorator } from "@decorators/I18nProviderDecorator";

interface CardData {
  title: string;
  tag: string;
  details: string;
  mainImage: {
    src: string;
    alt: string;
  };
  mainVideo?: {
    jsonValue: {
      value: {
        href: string;
      };
    };
  };
  productName: string;
  productPrice: string;
  productRequestLink: string;
  productRequestLinkText: string;
  productRequestLinkCtaStyle: string;
  featureTitle: string;
  productFeatures: string;
  productNotes: string;
  ctaTitle: string;
  ctaHref: string;
  overrideActionStyle: string;
  showCTA: boolean;
}

interface BundleCardsData {
  title: string;
  tag: string;
  details: string;
  ctaTitle: string;
  ctaHref: string;
  overrideActionStyle: string;
  cards: CardData[];
}

interface ParamsData {
  backgroundColorVariant: string;
  titleHeadingLevel: string;
  titleFontSize: string;
  tagFontSize: string;
  descriptionFontSize: string;
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: boolean;
  cardBackground: string;
  bottomBackgroundColorVariant: string;
}

interface StoryArgs {
  // Global Content
  Title: string;
  Tag: string;
  Details: string;
  CtaTitle: string;
  CtaHref: string;
  OverrideActionStyle: string;

  // Layout & Styling
  BackgroundColor: string;
  CardBackground: string;
  BottomBackgroundColorVariant: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  TagFontSize: string;
  DescriptionFontSize: string;
  FieldNames: "TwoInARow" | "ThreeInARow";

  // Animation
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;

  // Card 1 specific controls
  Card1Title: string;
  Card1Tag: string;
  Card1Details: string;
  Card1ProductName: string;
  Card1ProductPrice: string;
  Card1RequestLink: string;
  Card1RequestLinkText: string;
  Card1ProductRequestLinkCtaStyle: string;
  Card1FeatureTitle: string;
  Card1ProductFeatures: string;
  Card1ProductNotes: string;
  Card1CtaTitle: string;
  Card1CtaHref: string;
  Card1OverrideActionStyle: string;
  Card1ShowCTA: boolean;

  // Card 2 specific controls
  Card2Title: string;
  Card2Tag: string;
  Card2Details: string;
  Card2ProductName: string;
  Card2ProductPrice: string;
  Card2RequestLink: string;
  Card2RequestLinkText: string;
  Card2ProductRequestLinkCtaStyle: string;
  Card2FeatureTitle: string;
  Card2ProductFeatures: string;
  Card2ProductNotes: string;
  Card2CtaTitle: string;
  Card2CtaHref: string;
  Card2OverrideActionStyle: string;
  Card2ShowCTA: boolean;

  // Add Card 3 specific controls
  Card3Title: string;
  Card3Tag: string;
  Card3Details: string;
  Card3ProductName: string;
  Card3ProductPrice: string;
  Card3RequestLink: string;
  Card3RequestLinkText: string;
  Card3ProductRequestLinkCtaStyle: string;
  Card3FeatureTitle: string;
  Card3ProductFeatures: string;
  Card3ProductNotes: string;
  Card3CtaTitle: string;
  Card3CtaHref: string;
  Card3OverrideActionStyle: string;
  Card3ShowCTA: boolean;

  // Card 1 Image/Video
  Card1ImageSrc: string;
  Card1ImageAlt: string;
  Card1VideoUrl: string;

  // Card 2 Image/Video
  Card2ImageSrc: string;
  Card2ImageAlt: string;
  Card2VideoUrl: string;

  // Card 3 Image/Video
  Card3ImageSrc: string;
  Card3ImageAlt: string;
  Card3VideoUrl: string;
}

const createBundleCardStructure = (data: BundleCardsData) => ({
  title: {
    jsonValue: {
      value: data.title,
    },
  },
  tag: {
    jsonValue: {
      value: data.tag,
    },
  },
  details: {
    jsonValue: {
      value: data.details,
    },
  },
  ctaTitle: { jsonValue: { value: data.ctaTitle } },
  ctaLink: {
    jsonValue: {
      value: {
        text: data.ctaTitle,
        href: data.ctaHref,
        class: "",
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
  children: {
    results: data.cards.map((card, index) => ({
      id: String(index + 1),
      title: {
        jsonValue: {
          value: card.title,
        },
      },
      tag: {
        jsonValue: {
          value: card.tag,
        },
      },
      details: {
        jsonValue: {
          value: card.details,
        },
      },
      mainImage: {
        jsonValue: {
          value: {
            src: card.mainImage.src,
            alt: card.mainImage.alt,
          },
        },
        src: card.mainImage.src,
      },
      mainVideo: card.mainVideo
        ? {
            jsonValue: {
              value: {
                href: card.mainVideo.jsonValue.value.href,
              },
            },
          }
        : undefined,
      productName: {
        jsonValue: {
          value: card.productName,
        },
      },
      productPrice: {
        jsonValue: {
          value: card.productPrice,
        },
      },
      productRequestLink: {
        jsonValue: {
          value: {
            text: card.productRequestLinkText,
            href: card.productRequestLink,
            class: "",
            linktype: "internal",
          },
        },
      },
      productRequestLinkCtaStyle: {
        targetItem: {
          value: {
            jsonValue: { value: card.productRequestLinkCtaStyle },
          },
        },
      },
      featureTitle: {
        jsonValue: {
          value: card.featureTitle,
        },
      },
      productFeatures: {
        jsonValue: {
          value: card.productFeatures,
        },
      },
      productNotes: {
        jsonValue: {
          value: card.productNotes,
        },
      },
      ctaTitle: { jsonValue: { value: card.ctaTitle } },
      ctaLink: {
        jsonValue: {
          value: {
            text: card.ctaTitle,
            href: card.ctaHref,
            class: "",
            linktype: "internal",
          },
        },
      },
      overrideActionStyle: {
        targetItem: {
          value: {
            jsonValue: { value: card.overrideActionStyle },
          },
        },
      },
      showCTA: {
        jsonValue: {
          value: card.showCTA,
        },
      },
    })),
  },
});

const meta: Meta<StoryArgs> = {
  title: "Components/SelectorBundleCards",
  decorators: [I18nProviderDecorator],
  argTypes: {
    // Global Content Controls
    Title: {
      name: "Title Text",
      control: "text",
      table: { category: "Global Content" },
    },
    Tag: {
      name: "Tag Text",
      control: "text",
      table: { category: "Global Content" },
    },
    Details: {
      name: "Details Text",
      control: "text",
      table: { category: "Global Content" },
    },
    CtaTitle: {
      name: "Button Text",
      control: "text",
      table: { category: "Global Content" },
    },
    CtaHref: {
      name: "Button Link",
      control: "text",
      table: { category: "Global Content" },
    },
    OverrideActionStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Global Content" },
    },

    // Layout & Styling
    BackgroundColor: {
      name: "Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout & Styling" },
    },
    CardBackground: {
      name: "Card Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout & Styling" },
    },
    BottomBackgroundColorVariant: {
      name: "Bottom Card Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout & Styling" },
    },
    FieldNames: {
      name: "Cards Per Row",
      control: "radio",
      options: ["TwoInARow", "ThreeInARow"],
      table: { category: "Layout & Styling" },
    },

    // Typography
    TitleHeadingLevel: {
      name: "Title Heading Level",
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

    // Animation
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

    // Card 1 - Content
    Card1Title: {
      name: "Title",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1Tag: {
      name: "Tag",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1Details: {
      name: "Details",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1ProductName: {
      name: "Product Name",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1ProductPrice: {
      name: "Price",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1RequestLink: {
      name: "Request Quote Link",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1ProductRequestLinkCtaStyle: {
      name: "Product Request CTA Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Card 1" },
    },
    Card1RequestLinkText: {
      name: "Request Quote Text",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1FeatureTitle: {
      name: "Features Title",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1ProductFeatures: {
      name: "Features List",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1ProductNotes: {
      name: "Notes",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1CtaTitle: {
      name: "CTA Title",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1CtaHref: {
      name: "CTA Link",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1OverrideActionStyle: {
      name: "CTA Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Card 1" },
    },
    Card1ShowCTA: {
      name: "Show CTA",
      control: "boolean",
      table: { category: "Card 1" },
    },

    // Card 2 - Content
    Card2Title: {
      name: "Title",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2Tag: {
      name: "Tag",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2Details: {
      name: "Details",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2ProductName: {
      name: "Product Name",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2ProductPrice: {
      name: "Price",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2RequestLink: {
      name: "Request Quote Link",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2RequestLinkText: {
      name: "Request Quote Text",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2ProductRequestLinkCtaStyle: {
      name: "Product Request CTA Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Card 2" },
    },
    Card2FeatureTitle: {
      name: "Features Title",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2ProductFeatures: {
      name: "Features List",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2ProductNotes: {
      name: "Notes",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2CtaTitle: {
      name: "CTA Title",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2CtaHref: {
      name: "CTA Link",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2OverrideActionStyle: {
      name: "CTA Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Card 2" },
    },
    Card2ShowCTA: {
      name: "Show CTA",
      control: "boolean",
      table: { category: "Card 2" },
    },

    // Card 3 - Content
    Card3Title: {
      name: "Title",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3Tag: {
      name: "Tag",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3Details: {
      name: "Details",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3ProductName: {
      name: "Product Name",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3ProductPrice: {
      name: "Price",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3RequestLink: {
      name: "Request Quote Link",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3RequestLinkText: {
      name: "Request Quote Text",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3ProductRequestLinkCtaStyle: {
      name: "Product Request CTA Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Card 3" },
    },
    Card3FeatureTitle: {
      name: "Features Title",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3ProductFeatures: {
      name: "Features List",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3ProductNotes: {
      name: "Notes",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3CtaTitle: {
      name: "CTA Title",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3CtaHref: {
      name: "CTA Link",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3OverrideActionStyle: {
      name: "CTA Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Card 3" },
    },
    Card3ShowCTA: {
      name: "Show CTA",
      control: "boolean",
      table: { category: "Card 3" },
    },

    // Card 1 Image/Video Controls
    Card1ImageSrc: {
      name: "Image URL",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1ImageAlt: {
      name: "Image Alt Text",
      control: "text",
      table: { category: "Card 1" },
    },
    Card1VideoUrl: {
      name: "Video URL",
      control: "text",
      table: { category: "Card 1" },
    },

    // Card 2 Image/Video Controls
    Card2ImageSrc: {
      name: "Image URL",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2ImageAlt: {
      name: "Image Alt Text",
      control: "text",
      table: { category: "Card 2" },
    },
    Card2VideoUrl: {
      name: "Video URL",
      control: "text",
      table: { category: "Card 2" },
    },

    // Card 3 Image/Video Controls
    Card3ImageSrc: {
      name: "Image URL",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3ImageAlt: {
      name: "Image Alt Text",
      control: "text",
      table: { category: "Card 3" },
    },
    Card3VideoUrl: {
      name: "Video URL",
      control: "text",
      table: { category: "Card 3" },
    },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

const sampleCards: CardData[] = [
  {
    title: "Card 1 Title",
    tag: "Card 1 Tag",
    details: "Card 1 Details description goes here",
    mainImage: {
      src: "/images/SelectorBundleCards/bundle-card.png",
      alt: "Card 1 Image",
    },
    mainVideo: {
      jsonValue: {
        value: {
          href: "/videos/sample-video.mp4",
        },
      },
    },
    productName: "Product Name 1",
    productPrice: "$99.99",
    productRequestLink: "/contact",
    productRequestLinkText: "Request a Quote",
    productRequestLinkCtaStyle: "",
    featureTitle: "Features",
    productFeatures:
      "<ul><li>Feature 1</li><li>Feature 2</li><li>Feature 3</li></ul>",
    productNotes: "Additional notes for product 1",
    ctaTitle: "Contact Us",
    ctaHref: "/contact",
    overrideActionStyle: "",
    showCTA: true,
  },
  {
    title: "Card 2 Title",
    tag: "Card 2 Tag",
    details: "Card 2 Details description goes here",
    mainImage: {
      src: "/images/SelectorBundleCards/bundle-card.png",
      alt: "Card 2 Image",
    },
    mainVideo: {
      jsonValue: {
        value: {
          href: "/videos/sample-video.mp4",
        },
      },
    },
    productName: "Product Name 2",
    productPrice: "$149.99",
    productRequestLink: "/contact",
    productRequestLinkText: "Request a Quote",
    productRequestLinkCtaStyle: "",
    featureTitle: "Features",
    productFeatures:
      "<ul><li>Feature 1</li><li>Feature 2</li><li>Feature 3</li></ul>",
    productNotes: "Additional notes for product 2",
    ctaTitle: "Contact Us",
    ctaHref: "/contact",
    overrideActionStyle: "",
    showCTA: true,
  },
  {
    title: "Card 3 Title",
    tag: "Card 3 Tag",
    details: "Card 3 Details description goes here",
    mainImage: {
      src: "/images/SelectorBundleCards/bundle-card.png",
      alt: "Card 3 Image",
    },
    mainVideo: {
      jsonValue: {
        value: {
          href: "/videos/sample-video.mp4",
        },
      },
    },
    productName: "Product Name 3",
    productPrice: "$199.99",
    productRequestLink: "/contact",
    productRequestLinkText: "Request a Quote",
    productRequestLinkCtaStyle: "",
    featureTitle: "Features",
    productFeatures:
      "<ul><li>Feature 1</li><li>Feature 2</li><li>Feature 3</li></ul>",
    productNotes: "Additional notes for product 3",
    ctaTitle: "Contact Us",
    ctaHref: "/contact",
    overrideActionStyle: "",
    showCTA: true,
  },
];

export const Default: Story = {
  args: {
    // Global Content
    Title: "Selector Bundle Cards",
    Tag: "Choose your perfect bundle",
    Details: "Compare our available options",
    CtaTitle: "Contact Us",
    CtaHref: "/contact",
    OverrideActionStyle: "",

    // Layout & Styling
    BackgroundColor: "",
    CardBackground: "",
    BottomBackgroundColorVariant: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    FieldNames: "TwoInARow",

    // Animation
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,

    // Card 1 default values
    Card1Title: "Card 1 Title",
    Card1Tag: "Card 1 Tag",
    Card1Details: "Card 1 Details description goes here",
    Card1ProductName: "Product Name 1",
    Card1ProductPrice: "$99.99",
    Card1RequestLink: "/contact",
    Card1RequestLinkText: "Request a Quote",
    Card1ProductRequestLinkCtaStyle: "",
    Card1FeatureTitle: "Features",
    Card1ProductFeatures:
      "<ul><li>Feature 1</li><li>Feature 2</li><li>Feature 3</li></ul>",
    Card1ProductNotes: "Additional notes for product 1",
    Card1CtaTitle: "Contact Us",
    Card1CtaHref: "/contact",
    Card1OverrideActionStyle: "",
    Card1ShowCTA: true,

    // Card 2 default values
    Card2Title: "Card 2 Title",
    Card2Tag: "Card 2 Tag",
    Card2Details: "Card 2 Details description goes here",
    Card2ProductName: "Product Name 2",
    Card2ProductPrice: "$149.99",
    Card2RequestLink: "/contact",
    Card2RequestLinkText: "Request a Quote",
    Card2ProductRequestLinkCtaStyle: "",
    Card2FeatureTitle: "Features",
    Card2ProductFeatures:
      "<ul><li>Feature 1</li><li>Feature 2</li><li>Feature 3</li></ul>",
    Card2ProductNotes: "Additional notes for product 2",
    Card2CtaTitle: "Contact Us",
    Card2CtaHref: "/contact",
    Card2OverrideActionStyle: "",
    Card2ShowCTA: true,

    // Card 3 default values
    Card3Title: "Card 3 Title",
    Card3Tag: "Card 3 Tag",
    Card3Details: "Card 3 Details description goes here",
    Card3ProductName: "Product Name 3",
    Card3ProductPrice: "$199.99",
    Card3RequestLink: "/contact",
    Card3RequestLinkText: "Request a Quote",
    Card3ProductRequestLinkCtaStyle: "",
    Card3FeatureTitle: "Features",
    Card3ProductFeatures:
      "<ul><li>Feature 1</li><li>Feature 2</li><li>Feature 3</li></ul>",
    Card3ProductNotes: "Additional notes for product 3",
    Card3CtaTitle: "Contact Us",
    Card3CtaHref: "/contact",
    Card3OverrideActionStyle: "",
    Card3ShowCTA: true,

    // Card 1 Media
    Card1ImageSrc: "/images/SelectorBundleCards/bundle-card.png",
    Card1ImageAlt: "Card 1 Image",
    Card1VideoUrl: "/videos/sample-video.mp4",

    // Card 2 Media
    Card2ImageSrc: "/images/SelectorBundleCards/bundle-card.png",
    Card2ImageAlt: "Card 2 Image",
    Card2VideoUrl: "/videos/sample-video.mp4",

    // Card 3 Media
    Card3ImageSrc: "/images/SelectorBundleCards/bundle-card.png",
    Card3ImageAlt: "Card 3 Image",
    Card3VideoUrl: "/videos/sample-video.mp4",
  },

  render: (args: StoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    const backendData: BundleCardsData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      ctaTitle: args.CtaTitle,
      ctaHref: args.CtaHref,
      overrideActionStyle: args.OverrideActionStyle,
      cards: [
        {
          title: args.Card1Title,
          tag: args.Card1Tag,
          details: args.Card1Details,
          mainImage: {
            src: args.Card1ImageSrc,
            alt: args.Card1ImageAlt,
          },
          mainVideo: {
            jsonValue: {
              value: {
                href: args.Card1VideoUrl,
              },
            },
          },
          productName: args.Card1ProductName,
          productPrice: args.Card1ProductPrice,
          productRequestLink: args.Card1RequestLink,
          productRequestLinkText: args.Card1RequestLinkText,
          productRequestLinkCtaStyle: args.Card1ProductRequestLinkCtaStyle,
          featureTitle: args.Card1FeatureTitle,
          productFeatures: args.Card1ProductFeatures,
          productNotes: args.Card1ProductNotes,
          ctaTitle: args.Card1CtaTitle,
          ctaHref: args.Card1CtaHref,
          overrideActionStyle: args.Card1OverrideActionStyle,
          showCTA: args.Card1ShowCTA,
        },
        {
          title: args.Card2Title,
          tag: args.Card2Tag,
          details: args.Card2Details,
          mainImage: {
            src: args.Card2ImageSrc,
            alt: args.Card2ImageAlt,
          },
          mainVideo: {
            jsonValue: {
              value: {
                href: args.Card2VideoUrl,
              },
            },
          },
          productName: args.Card2ProductName,
          productPrice: args.Card2ProductPrice,
          productRequestLink: args.Card2RequestLink,
          productRequestLinkText: args.Card2RequestLinkText,
          productRequestLinkCtaStyle: args.Card2ProductRequestLinkCtaStyle,
          featureTitle: args.Card2FeatureTitle,
          productFeatures: args.Card2ProductFeatures,
          productNotes: args.Card2ProductNotes,
          ctaTitle: args.Card2CtaTitle,
          ctaHref: args.Card2CtaHref,
          overrideActionStyle: args.Card2OverrideActionStyle,
          showCTA: args.Card2ShowCTA,
        },
        {
          title: args.Card3Title,
          tag: args.Card3Tag,
          details: args.Card3Details,
          mainImage: {
            src: args.Card3ImageSrc,
            alt: args.Card3ImageAlt,
          },
          mainVideo: {
            jsonValue: {
              value: {
                href: args.Card3VideoUrl,
              },
            },
          },
          productName: args.Card3ProductName,
          productPrice: args.Card3ProductPrice,
          productRequestLink: args.Card3RequestLink,
          productRequestLinkText: args.Card3RequestLinkText,
          productRequestLinkCtaStyle: args.Card3ProductRequestLinkCtaStyle,
          featureTitle: args.Card3FeatureTitle,
          productFeatures: args.Card3ProductFeatures,
          productNotes: args.Card3ProductNotes,
          ctaTitle: args.Card3CtaTitle,
          ctaHref: args.Card3CtaHref,
          overrideActionStyle: args.Card3OverrideActionStyle,
          showCTA: args.Card3ShowCTA,
        },
      ],
    };

    const paramsData: ParamsData = {
      backgroundColorVariant: args.BackgroundColor,
      cardBackground: args.CardBackground,
      bottomBackgroundColorVariant: args.BottomBackgroundColorVariant,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      tagFontSize: args.TagFontSize,
      descriptionFontSize: args.DescriptionFontSize,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
    };

    return (
      <SelectorBundleCards
        {...aosAttributes}
        key={refreshKey}
        params={{
          titleHeadingLevel: JSON.stringify({
            Value: { value: paramsData.titleHeadingLevel },
          }),
          backgroundColorVariant: JSON.stringify({
            Value: { value: paramsData.backgroundColorVariant },
          }),
          cardBackground: JSON.stringify({
            Value: { value: paramsData.cardBackground },
          }),
          bottomBackgroundColorVariant: JSON.stringify({
            Value: { value: paramsData.bottomBackgroundColorVariant },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: paramsData.titleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: paramsData.tagFontSize },
          }),
          descriptionFontSize: JSON.stringify({
            Value: { value: paramsData.descriptionFontSize },
          }),
          FieldNames: args.FieldNames,
          animationType: JSON.stringify({
            Value: { value: paramsData.animationType },
          }),
          animationEasing: JSON.stringify({
            Value: { value: paramsData.animationEasing },
          }),
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        fields={{
          data: {
            item: createBundleCardStructure(backendData),
          },
        }}
      />
    );
  },
};
