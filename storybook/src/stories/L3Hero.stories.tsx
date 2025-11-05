import type { Meta, StoryObj } from "@storybook/react";
import {
  HorizontalColourBlock,
  NoColourBlockWithBreakoutImage,
  NoColourBlock,
  VerticalColourBlockWithBreakoutImage,
} from "@/components/layout/Hero/L3Hero";
import {
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_HERO_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_CTA_LAYOUT_OPTIONS,
} from "@storybook-options";
import LottieAnimationData from "./assets/LottieAnimationTest.json";

interface L3HeroData {
  title: string;
  brow: string;
  tag: string;
  ctaItems: Array<{
    ctaTitle: string;
    ctaText: string; // Add new field for CTA text
    ctaHref: string;
    overrideActionStyle: string;
  }>;
  heroBackground: string;
  titleHeadingLevel: string;
  titleFontSize: string;
  tagFontSize: string;
  focusXDesktop: string;
  focusYDesktop: string;
  focusXTablet: string;
  focusYTablet: string;
  focusXMobile: string;
  focusYMobile: string;
  mainImageSrc: string;
  mainImageAlt: string;
  mainMdImageSrc: string;
  mainMdImageAlt: string;
  mainSmImageSrc: string;
  mainSmImageAlt: string;
  ctaLayout: string;
  lottieJsonData?: string;
  imageType: string;
}

interface StoryArgs {
  variant: string;
  Title: string;
  Brow: string;
  Tag: string;
  CtaTitle1: string;
  CtaText1: string;
  CtaHref1: string;
  OverrideActionStyle1: string;
  CtaTitle2: string;
  CtaText2: string;
  CtaHref2: string;
  OverrideActionStyle2: string;
  HeroBackground: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  TagFontSize: string;
  FocusXDesktop: string;
  FocusYDesktop: string;
  FocusXTablet: string;
  FocusYTablet: string;
  FocusXMobile: string;
  FocusYMobile: string;
  MainImageSrc: string;
  MainImageAlt: string;
  MainMdImageSrc: string;
  MainMdImageAlt: string;
  MainSmImageSrc: string;
  MainSmImageAlt: string;
  CtaLayout: string;
  LottieJsonData: string;
  ImageType: string;
}

const createL3HeroStructure = (data: L3HeroData) => ({
  title: {
    jsonValue: {
      value: data.title,
    },
  },
  brow: {
    jsonValue: {
      value: data.brow,
    },
  },
  tag: {
    jsonValue: {
      value: data.tag,
    },
  },
  ctasParent: {
    results: [
      {
        id: "cta-parent-1",
        displayIn: {
          targetItem: {
            value: {
              jsonValue: { value: data.ctaLayout },
            },
          },
        },
        ctas: {
          results: data.ctaItems.map((cta, index) => ({
            id: `cta-${index + 1}`,
            ctaTitle: {
              jsonValue: { value: cta.ctaTitle },
            },
            ctaLink: {
              jsonValue: {
                value: {
                  text: cta.ctaText,
                  href: cta.ctaHref,
                  class: "",
                  id: `{${index}0000000-0000-0000-0000-000000000000}`,
                  linktype: "internal",
                },
              },
            },
            overrideActionStyle: {
              targetItem: {
                value: {
                  jsonValue: { value: cta.overrideActionStyle },
                },
              },
            },
          })),
        },
      },
    ],
  },
  // Media properties - only main images
  mainImage: {
    jsonValue: {
      value: {
        src: data.mainImageSrc,
        alt: data.mainImageAlt,
      },
    },
    src: data.mainImageSrc,
  },
  mainMdImage: {
    jsonValue: {
      value: {
        src: data.mainMdImageSrc,
        alt: data.mainMdImageAlt,
      },
    },
    src: data.mainMdImageSrc,
  },
  mainSmImage: {
    jsonValue: {
      value: {
        src: data.mainSmImageSrc,
        alt: data.mainSmImageAlt,
      },
    },
    src: data.mainSmImageSrc,
  },
  // Focus points
  focusXDesktop: {
    jsonValue: { value: data.focusXDesktop },
  },
  focusYDesktop: {
    jsonValue: { value: data.focusYDesktop },
  },
  focusXTablet: {
    jsonValue: { value: data.focusXTablet },
  },
  focusYTablet: {
    jsonValue: { value: data.focusYTablet },
  },
  focusXMobile: {
    jsonValue: { value: data.focusXMobile },
  },
  focusYMobile: {
    jsonValue: { value: data.focusYMobile },
  },
  mediaSize: {
    targetItem: {
      Value: {
        jsonValue: {
          value: "contain",
        },
      },
    },
  },
  lottieJsonData: {
    jsonValue: {
      value: data.lottieJsonData,
    },
  },
  imageType: {
    targetItem: {
      Value: {
        jsonValue: {
          value: data.imageType,
        },
      },
    },
  },
});

const meta: Meta<StoryArgs> = {
  title: "Components/L3Hero",
  argTypes: {
    variant: {
      control: "select",
      options: [
        "HorizontalColourBlock",
        "NoColourBlockWithBreakoutImage",
        "NoColourBlock",
        "VerticalColourBlockWithBreakoutImage",
      ],
      table: { category: "Layout" },
    },
    CtaLayout: {
      name: "CTA Layout",
      control: "select",
      options: GLOBAL_CTA_LAYOUT_OPTIONS,
      defaultValue: "cta-layout-horizontal",
      table: { category: "Layout" },
    },
    ImageType: {
      name: "Image Type",
      description:
        "These image types will be applicable for Vertical Color Block With Breakout Image variant only.",
      control: "select",
      options: ["unified-frame", "unified-vertical", "moment-vertical"],
      table: { category: "Layout" },
      if: { arg: "variant", eq: "VerticalColourBlockWithBreakoutImage" },
    },
    Title: {
      name: "Title Text",
      control: "text",
      table: { category: "Content" },
    },
    Brow: {
      name: "Brow Text",
      control: "text",
      table: { category: "Content" },
    },
    Tag: {
      name: "Tag Text",
      control: "text",
      table: { category: "Content" },
    },
    CtaTitle1: {
      name: "CTA 1 Title",
      control: "text",
      table: { category: "Content" },
    },
    CtaText1: {
      name: "CTA 1 Text",
      control: "text",
      table: { category: "Content" },
    },
    CtaHref1: {
      name: "CTA 1 Link",
      control: "text",
      table: { category: "Content" },
    },
    OverrideActionStyle1: {
      name: "CTA 1 Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Content" },
    },
    CtaTitle2: {
      name: "CTA 2 Title",
      control: "text",
      table: { category: "Content" },
    },
    CtaText2: {
      name: "CTA 2 Text",
      control: "text",
      table: { category: "Content" },
    },
    CtaHref2: {
      name: "CTA 2 Link",
      control: "text",
      table: { category: "Content" },
    },
    OverrideActionStyle2: {
      name: "CTA 2 Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Content" },
    },
    HeroBackground: {
      name: "Hero Background Color",
      control: "select",
      options: GLOBAL_HERO_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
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
    FocusXDesktop: {
      name: "Focus X Desktop",
      control: "text",
      table: { category: "Media Focus Points" },
    },
    FocusYDesktop: {
      name: "Focus Y Desktop",
      control: "text",
      table: { category: "Media Focus Points" },
    },
    FocusXTablet: {
      name: "Focus X Tablet",
      control: "text",
      table: { category: "Media Focus Points" },
    },
    FocusYTablet: {
      name: "Focus Y Tablet",
      control: "text",
      table: { category: "Media Focus Points" },
    },
    FocusXMobile: {
      name: "Focus X Mobile",
      control: "text",
      table: { category: "Media Focus Points" },
    },
    FocusYMobile: {
      name: "Focus Y Mobile",
      control: "text",
      table: { category: "Media Focus Points" },
    },
    MainImageSrc: {
      name: "Main Image Source",
      control: "text",
      table: { category: "Media" },
    },
    MainImageAlt: {
      name: "Main Image Alt Text",
      control: "text",
      table: { category: "Media" },
    },
    MainMdImageSrc: {
      name: "Main Image Source (Medium)",
      control: "text",
      table: { category: "Media" },
    },
    MainMdImageAlt: {
      name: "Main Image Alt Text (Medium)",
      control: "text",
      table: { category: "Media" },
    },
    MainSmImageSrc: {
      name: "Main Image Source (Small)",
      control: "text",
      table: { category: "Media" },
    },
    MainSmImageAlt: {
      name: "Main Image Alt Text (Small)",
      control: "text",
      table: { category: "Media" },
    },
    LottieJsonData: {
      name: "Lottie JSON Data",
      control: "text",
      description: "Enter Lottie animation JSON data",
      table: { category: "Animation" },
    },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

// Common render function for all variants
const renderL3Hero = (args: StoryArgs) => {
  // Map of component variants
  const componentMap = {
    HorizontalColourBlock: HorizontalColourBlock,
    NoColourBlockWithBreakoutImage: NoColourBlockWithBreakoutImage,
    NoColourBlock: NoColourBlock,
    VerticalColourBlockWithBreakoutImage: VerticalColourBlockWithBreakoutImage,
  };

  // Select the component based on the variant
  const SelectedComponent = componentMap[args.variant] || HorizontalColourBlock;

  const backendData: L3HeroData = {
    title: args.Title,
    brow: args.Brow,
    tag: args.Tag,
    ctaItems: [
      {
        ctaTitle: args.CtaTitle1,
        ctaText: args.CtaText1,
        ctaHref: args.CtaHref1,
        overrideActionStyle: args.OverrideActionStyle1,
      },
      {
        ctaTitle: args.CtaTitle2,
        ctaText: args.CtaText2,
        ctaHref: args.CtaHref2,
        overrideActionStyle: args.OverrideActionStyle2,
      },
    ],
    heroBackground: args.HeroBackground,
    titleHeadingLevel: args.TitleHeadingLevel,
    titleFontSize: args.TitleFontSize,
    tagFontSize: args.TagFontSize,
    focusXDesktop: args.FocusXDesktop,
    focusYDesktop: args.FocusYDesktop,
    focusXTablet: args.FocusXTablet,
    focusYTablet: args.FocusYTablet,
    focusXMobile: args.FocusXMobile,
    focusYMobile: args.FocusYMobile,
    mainImageSrc: args.MainImageSrc,
    mainImageAlt: args.MainImageAlt,
    mainMdImageSrc: args.MainMdImageSrc,
    mainMdImageAlt: args.MainMdImageAlt,
    mainSmImageSrc: args.MainSmImageSrc,
    mainSmImageAlt: args.MainSmImageAlt,
    ctaLayout: args.CtaLayout,
    lottieJsonData: args.LottieJsonData,
    imageType: args.ImageType,
  };

  return (
    <SelectedComponent
      params={{
        titleHeadingLevel: JSON.stringify({
          Value: { value: backendData.titleHeadingLevel },
        }),
        heroBackground: JSON.stringify({
          Value: { value: backendData.heroBackground },
        }),
        titleFontSize: JSON.stringify({
          Value: { value: backendData.titleFontSize },
        }),
        tagFontSize: JSON.stringify({
          Value: { value: backendData.tagFontSize },
        }),
      }}
      fields={{
        componentName: "L3Hero",
        pageEditing: false,
        data: {
          item: createL3HeroStructure(backendData),
        },
      }}
    />
  );
};

// Default args for all stories
const defaultArgs = {
  variant: "HorizontalColourBlock",
  Title: "The quick brown fox jumps over",
  Brow: "Connection selection pixel fill community variant",
  Tag: "The quick brown fox jumps over the lazy dog",
  CtaTitle1: "Learn More",
  CtaText1: "Learn More",
  CtaHref1: "/learn-more",
  OverrideActionStyle1: "",
  CtaTitle2: "Contact Us",
  CtaText2: "Contact Us",
  CtaHref2: "/contact",
  OverrideActionStyle2: "",
  HeroBackground: "",
  TitleHeadingLevel: "",
  TitleFontSize: "",
  TagFontSize: "",
  FocusXDesktop: "",
  FocusYDesktop: "",
  FocusXTablet: "",
  FocusYTablet: "",
  FocusXMobile: "",
  FocusYMobile: "",
  MainImageSrc: "/images/Hero/hero-unified-frame.png",
  MainImageAlt: "Hero Main Image",
  MainMdImageSrc: "",
  MainMdImageAlt: "",
  MainSmImageSrc: "",
  MainSmImageAlt: "",
  CtaLayout: "",
  ImageType: "",
};

// Create a default story with variant selection
export const Default: Story = {
  args: defaultArgs,
  render: renderL3Hero,
};

// Create a story for each variant with different default images
export const HorizontalColorBlock: Story = {
  ...Default,
  args: {
    ...defaultArgs,
    variant: "HorizontalColourBlock",
    MainImageSrc: "/images/Hero/hero-unified-frame.png",
    MainMdImageSrc: "",
    MainSmImageSrc: "",
    MainImageAlt: "",
    MainMdImageAlt: "",
    MainSmImageAlt: "",
    ImageType: "",
    LottieJsonData: JSON.stringify(LottieAnimationData),
  },
};

export const NoColorBlockWithBreakoutImage: Story = {
  ...Default,
  args: {
    ...defaultArgs,
    variant: "NoColourBlockWithBreakoutImage",
    MainImageSrc: "/images/Hero/hero-unified-ecosytem.png",
    MainMdImageSrc: "",
    MainSmImageSrc: "",
    MainImageAlt: "",
    MainMdImageAlt: "",
    MainSmImageAlt: "",
    ImageType: "",
    LottieJsonData: JSON.stringify(LottieAnimationData),
  },
};

export const NoColorBlock: Story = {
  ...Default,
  args: {
    ...defaultArgs,
    variant: "NoColourBlock",
    MainImageSrc: "/images/Hero/hero-unified-ecosytem.png",
    MainMdImageSrc: "",
    MainSmImageSrc: "",
    MainImageAlt: "",
    MainMdImageAlt: "",
    MainSmImageAlt: "",
    ImageType: "",
    LottieJsonData: JSON.stringify(LottieAnimationData),
  },
};

export const VerticalColorBlockWithBreakoutImage: Story = {
  ...Default,
  args: {
    ...defaultArgs,
    variant: "VerticalColourBlockWithBreakoutImage",
    MainImageSrc: "/images/Hero/hero-unified-frame.png",
    MainMdImageSrc: "",
    MainSmImageSrc: "",
    MainImageAlt: "",
    MainMdImageAlt: "",
    MainSmImageAlt: "",
    ImageType: "",
    LottieJsonData: JSON.stringify(LottieAnimationData),
  },
};
