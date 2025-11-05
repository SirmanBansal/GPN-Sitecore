import { Meta, StoryObj } from "@storybook/react";
import { MediaBannerSteps } from "components/layout/Mediabannersteps/MediaBannerSteps";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  MEDIA_BANNER_IMAGE_VARIANT,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_LAYOUT_OPTIONS,
  GLOBAL_MEDIA_SIZE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";
import LottieAnimationData from "./assets/LottieAnimationTest.json";

const Image = "/images/MediaBanner/MediaBannerImage.png";

interface MediaBannerStepsData {
  brow: string;
  title: string;
  tag: string;
  steps: Array<{
    stepTitle: string;
    stepDetails: string;
  }>;
  ctaTitle?: string;
  ctaLink?: string;
  ctaStyle?: string;
  mainImage: string;
  mainMdImage: string;
  mainSmImage: string;
  mainImageAlt: string;
  focusXDesktop: string;
  focusYDesktop: string;
  focusXTablet: string;
  focusYTablet: string;
  focusXMobile: string;
  focusYMobile: string;
  lottieJsonData?: string;
  mediaSize: string;
}

const createItemStructure = (data: MediaBannerStepsData) => ({
  brow: { jsonValue: { value: data.brow } },
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  steps: {
    targetItems: data.steps.map((step) => ({
      stepTitle: { jsonValue: { value: step.stepTitle } },
      stepDetails: { jsonValue: { value: step.stepDetails } },
    })),
  },
  ctasParent: data.ctaTitle
    ? {
        results: [
          {
            ctas: {
              results: [
                {
                  ctaTitle: { jsonValue: { value: data.ctaTitle } },
                  ctaLink: { jsonValue: { value: { href: data.ctaLink } } },
                  overrideActionStyle: {
                    targetItem: {
                      value: { jsonValue: { value: data.ctaStyle } },
                    },
                  },
                },
              ],
            },
          },
        ],
      }
    : undefined,
  mainImage: {
    src: data.mainImage,
    jsonValue: {
      value: {
        src: data.mainImage,
        alt: data.mainImageAlt,
      },
    },
  },
  mainSmImage: {
    src: data.mainSmImage,
    jsonValue: {
      value: {
        src: data.mainSmImage,
        alt: data.mainImageAlt,
      },
    },
  },
  mainMdImage: {
    src: data.mainMdImage,
    jsonValue: {
      value: {
        src: data.mainMdImage,
        alt: data.mainImageAlt,
      },
    },
  },
  focusXDesktop: { jsonValue: { value: data.focusXDesktop } },
  focusYDesktop: { jsonValue: { value: data.focusYDesktop } },
  focusXTablet: { jsonValue: { value: data.focusXTablet } },
  focusYTablet: { jsonValue: { value: data.focusYTablet } },
  focusXMobile: { jsonValue: { value: data.focusXMobile } },
  focusYMobile: { jsonValue: { value: data.focusYMobile } },
  mediaSize: {
    targetItem: {
      Value: {
        jsonValue: {
          value: data.mediaSize,
        },
      },
    },
  },
  lottieJsonData: {
    jsonValue: {
      value: data.lottieJsonData,
    },
  },
});

const meta: Meta = {
  title: "Components/MediaBannerSteps",
  component: MediaBannerSteps,
  argTypes: {
    // Content
    Brow: { control: "text", table: { category: "Content" } },
    Title: { control: "text", table: { category: "Content" } },
    Tag: { control: "text", table: { category: "Content" } },
    ...["Step 1", "Step 2", "Step 3"].reduce<
      Record<
        string,
        {
          control: string | { type: string; options: string[] };
          table: { category: string };
        }
      >
    >((acc, step) => {
      acc[`${step} Title`] = {
        control: "text",
        table: { category: "Content" },
      };
      acc[`${step} Detail`] = {
        control: "text",
        table: { category: "Content" },
      };
      return acc;
    }, {}),

    // CTA
    CTATitle: { control: "text", table: { category: "CTA" } },
    CTALink: { control: "text", table: { category: "CTA" } },
    CTAStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
    },

    // Media
    MediaUrl: { control: "text", table: { category: "Media" } },
    MediaUrlMd: { control: "text", table: { category: "Media" } },
    MediaUrlSm: { control: "text", table: { category: "Media" } },
    MediaAlt: { control: "text", table: { category: "Media" } },

    // Styling
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },
    TitleHeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Styling" },
    },
    TitleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TagFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    DescriptionFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    LayoutOption: {
      name: "layoutOption",
      control: "select",
      options: GLOBAL_LAYOUT_OPTIONS,
      table: { category: "Layout" },
    },
    ImageVariant: {
      control: "select",
      options: MEDIA_BANNER_IMAGE_VARIANT,
      table: { category: "Styling" },
    },
    // Animation
    AnimationType: {
      control: "select",
      options: GLOBAL_ANIMATION_OPTIONS,
      table: { category: "Animation" },
    },
    AnimationEasing: {
      control: "select",
      options: GLOBAL_EASING_OPTIONS,
      table: { category: "Animation" },
    },
    AnimationDuration: {
      control: "text",
      description: "Enter duration in milliseconds",
      table: { category: "Animation" },
    },
    AnimationEnabled: {
      control: "boolean",
      table: { category: "Animation" },
    },
    FocusXDesktop: { control: "text", table: { category: "Focal Function" } },
    FocusYDesktop: { control: "text", table: { category: "Focal Function" } },
    FocusXTablet: { control: "text", table: { category: "Focal Function" } },
    FocusYTablet: { control: "text", table: { category: "Focal Function" } },
    FocusXMobile: { control: "text", table: { category: "Focal Function" } },
    FocusYMobile: { control: "text", table: { category: "Focal Function" } },
    MediaSize: {
      control: "select",
      options: GLOBAL_MEDIA_SIZE_OPTIONS,
      table: { category: "Media" },
    },
    // Hide internal props
    params: { table: { disable: true } },
    fields: { table: { disable: true } },
    layoutType: { table: { disable: true } },
    LottieJsonData: {
      name: "Lottie JSON Data",
      control: "text",
      description: "Enter Lottie animation JSON data",
      table: { category: "Animation" },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    Brow: "Brow - Media Banner Steps",
    Title: "How to use MediaBannerSteps",
    Tag: "Follow these steps to get started",
    "Step 1 Title": "Step 1: Do this",
    "Step 1 Detail":
      "Details for step 1. This is a detailed explanation of what needs to be done in the first step.",
    "Step 2 Title": "Step 2: Do that",
    "Step 2 Detail":
      "Details for step 2. This is a detailed explanation of what needs to be done in the second step.",
    "Step 3 Title": "Step 3: Finish up",
    "Step 3 Detail":
      "Details for step 3. This is a detailed explanation of what needs to be done in the final step.",
    CTATitle: "Get Started",
    CTALink: "https://example.com",
    CTAStyle: "",
    LayoutOption: "",
    ImageVariant: "",
    BackgroundColor: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    TitleHeadingLevel: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    MediaUrl: Image,
    MediaUrlMd: "",
    MediaUrlSm: "",
    MediaAlt: "Sample image",
  },

  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    const backendData: MediaBannerStepsData = {
      brow: args.Brow,
      title: args.Title,
      tag: args.Tag,
      steps: [
        {
          stepTitle: args["Step 1 Title"],
          stepDetails: args["Step 1 Detail"],
        },
        {
          stepTitle: args["Step 2 Title"],
          stepDetails: args["Step 2 Detail"],
        },
        {
          stepTitle: args["Step 3 Title"],
          stepDetails: args["Step 3 Detail"],
        },
      ],
      ctaTitle: args.CTATitle,
      ctaLink: args.CTALink,
      ctaStyle: args.CTAStyle,
      focusXDesktop: args.FocusXDesktop,
      focusYDesktop: args.FocusYDesktop,
      focusXTablet: args.FocusXTablet,
      focusYTablet: args.FocusYTablet,
      focusXMobile: args.FocusXMobile,
      focusYMobile: args.FocusYMobile,
      mediaSize: args.MediaSize,
      mainImage: args.MediaUrl,
      mainMdImage: args.MediaUrlMd,
      mainSmImage: args.MediaUrlSm,
      mainImageAlt: args.MediaAlt,
      lottieJsonData: args.LottieJsonData,
    };

    return (
      <MediaBannerSteps
        key={refreshKey}
        params={{
          Styles: args.LayoutOption,
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
          titleHeadingLevel: JSON.stringify({
            Value: { value: args.TitleHeadingLevel },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: args.TitleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.TagFontSize },
          }),
          descriptionFontSize: JSON.stringify({
            Value: { value: args.DescriptionFontSize },
          }),
          animationType: JSON.stringify({
            Value: { value: args.AnimationType },
          }),
          animationEasing: JSON.stringify({
            Value: { value: args.AnimationEasing },
          }),
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
          imageVariant: JSON.stringify({
            Value: { value: args.ImageVariant },
          }),
        }}
        fields={{
          data: {
            item: createItemStructure(backendData),
          },
        }}
        {...aosAttributes}
        layoutType="offset-outer-4x5"
      />
    );
  },
};

export const Offset_Outer_4_by_5: Story = {
  ...Default,
  args: {
    ...Default.args,
    LayoutOption: "offset-outer-4x5",
  },
};
export const MediaBannerStepsLottie: Story = {
  ...Default,
  args: {
    ...Default.args,
    LayoutOption: "offset-outer-4x5",
    LottieJsonData: JSON.stringify(LottieAnimationData),
  },
};
