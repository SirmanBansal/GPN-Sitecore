import { Meta, StoryObj } from "@storybook/react";
import { MediaBanner } from "components/layout/MediaBanner/MediaBanner";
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

const Layout_Options_For_Media_Banner = [
  "offset-center-5x5",
  "offset-center-4x7",
  "offset-center-6x5",
  "offset-outer-4x5",
  "offset-outer-5x5",
];

const Image = "/images/MediaBanner/MediaBannerImage.png";

interface MediaBannerData {
  brow: string;
  title: string;
  tag: string;
  details: string;
  calloutTitle: string;
  calloutTag: string;
  mainImage: string;
  mainMdImage: string;
  mainSmImage: string;
  mainImageAlt: string;
  ctaTitle?: string;
  ctaLink?: string;
  ctaStyle?: string;
  focusXDesktop: string;
  focusYDesktop: string;
  focusXTablet: string;
  focusYTablet: string;
  focusXMobile: string;
  focusYMobile: string;
  mediaSize: string;
  lottieJsonData?: string; // Add this new field
}

const createItemStructure = (data: MediaBannerData) => ({
  brow: { jsonValue: { value: data.brow } },
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: data.details } },
  calloutTitle: { jsonValue: { value: data.calloutTitle } },
  calloutTag: { jsonValue: { value: data.calloutTag } },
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
  title: "Components/MediaBannerParallax",
  component: MediaBanner,
  argTypes: {
    // Content
    Brow: { control: "text", table: { category: "Content" } },
    Title: { control: "text", table: { category: "Content" } },
    Tag: { control: "text", table: { category: "Content" } },
    Details: { control: "text", table: { category: "Content" } },
    CalloutTitle: { control: "text", table: { category: "Content" } },
    CalloutTag: { control: "text", table: { category: "Content" } },

    // Media
    MediaUrl: { control: "text", table: { category: "Media" } },
    MediaUrlMd: { control: "text", table: { category: "Media" } },
    MediaUrlSm: { control: "text", table: { category: "Media" } },
    MediaAlt: { control: "text", table: { category: "Media" } },

    // CTA
    CTATitle: { control: "text", table: { category: "CTA" } },
    CTALink: { control: "text", table: { category: "CTA" } },
    CTAStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
    },

    // Styling
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },
    ImageVariant: {
      control: "select",
      options: MEDIA_BANNER_IMAGE_VARIANT,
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
    LayoutType: {
      name: "Variants",
      control: "select",
      options: Layout_Options_For_Media_Banner,
      table: { category: "Layout" },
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
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    Brow: "Brow - Media Banner",
    Title: "The quick brown fox jumps over",
    Tag: "The quick brown fox jumps over the lazy dog",
    Details: `<ul class="list-item">
    <li><a class="link-inline-linklist-item" href="#">Link item</a></li>
    <li><a class="link-inline-linklist-item" href="#">Link item</a></li>
    <li><a class="link-inline-linklist-item" href="#">Link item</a></li>
    <li><a class="link-inline-linklist-item" href="#">Link item</a></li>
    <li><a class="link-inline-linklist-item" href="#">Link item</a></li>
</ul>`,
    CalloutTitle: "$50",
    CalloutTag: "Standard credit",
    MediaUrl: Image,
    MediaUrlMd: "",
    MediaUrlSm: "",
    MediaAlt: "Sample image",
    CTATitle: "Learn More",
    CTALink: "https://example.com",
    CTAStyle: "",
    LayoutOption: "",
    BackgroundColor: "",
    ImageVariant: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    TitleHeadingLevel: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    LayoutType: "offset-center-5x5",
  },

  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    const backendData: MediaBannerData = {
      brow: args.Brow,
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      calloutTitle: args.CalloutTitle,
      calloutTag: args.CalloutTag,
      mainImage: args.MediaUrl,
      mainMdImage: args.MediaUrlMd,
      mainSmImage: args.MediaUrlSm,
      mainImageAlt: args.MediaAlt,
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
      lottieJsonData: args.lottieJsonData,
    };

    return (
      <div className="mediaparallax">
        <MediaBanner
          key={refreshKey}
          layoutType={args.LayoutType}
          params={{
            Styles: `parallax${
              args.LayoutOption ? ` ${args.LayoutOption}` : ""
            }`,
            backgroundColorVariant: JSON.stringify({
              Value: { value: args.BackgroundColor },
            }),
            imageVariant: JSON.stringify({
              Value: { value: args.ImageVariant },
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
          }}
          fields={{
            data: {
              item: createItemStructure(backendData),
            },
          }}
          {...aosAttributes}
        />
      </div>
    );
  },
};

export const Offset_Center_5_by_5: Story = {
  ...Default,
  args: {
    ...Default.args,
    LayoutType: "offset-center-5x5",
  },
};

export const Offset_Center_4_by_7: Story = {
  ...Default,
  args: {
    ...Default.args,
    LayoutType: "offset-center-4x7",
  },
};

export const Offset_Center_6_by_5: Story = {
  ...Default,
  args: {
    ...Default.args,
    LayoutType: "offset-center-6x5",
  },
};

export const Offset_Outer_4_by_5: Story = {
  ...Default,
  args: {
    ...Default.args,
    LayoutType: "offset-outer-4x5",
  },
};

export const Offset_Outer_5_by_5: Story = {
  ...Default,
  args: {
    ...Default.args,
    LayoutType: "offset-outer-5x5",
  },
};
export const MediaBannerParallaxLottie: Story = {
  ...Default,
  args: {
    ...Default.args,
    LayoutType: "offset-outer-5x5",
    lottieJsonData: JSON.stringify(LottieAnimationData),
  },
};
