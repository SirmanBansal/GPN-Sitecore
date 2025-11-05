import { Meta, StoryObj } from "@storybook/react";
import MediaBannerIconLists from "@components/layout/MediaBannerIcon/MediaBannerIcon";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_ANIMATION_DURATION_OPTIONS,
  GLOBAL_CTA_LAYOUT_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_ICON_BASE_COLOR_OPTIONS,
  GLOBAL_ICON_BACKGROUND_OPTIONS,
  GLOBAL_ICON_HOVER_OPTIONS,
  MEDIA_BANNER_IMAGE_VARIANT,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const iconImage = "/images/MediaBannerIconlist/iconva.svg";
const mainImage = "/images/MediaBannerIconlist/MediaBannerIconlist.png";

// Define types for storybook args
interface MediaBannerIconListStoryArgs {
  Title: string;
  Tag: string;
  BackgroundColorVariant: string;
  TitleHeadingLevel: string;
  ImageVariant: string;
  MediaImageUrl: string;
  MediaImageUrlMd: string;
  MediaImageUrlSm: string;
  MediaImageAlt: string;
  Styles: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
  CTALayout: string;
  [key: string]: any; // For dynamically generated properties like "Icon 1 Title"
}

const meta: Meta<MediaBannerIconListStoryArgs> = {
  title: "Components/Media Banner Icon List",
  component: MediaBannerIconLists,
  argTypes: {
    params: { table: { disable: true }, control: { disable: true } },
    rendering: { table: { disable: true }, control: { disable: true } },
    Title: { control: "text", table: { category: "Main Content" } },
    Tag: { control: "text", table: { category: "Main Content" } },
    BackgroundColorVariant: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Background" },
    },
    TitleHeadingLevel: {
      name: "Title Heading (H1-H6)",
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    ImageVariant: {
      name: "Image Treatment",
      control: "select",
      options: MEDIA_BANNER_IMAGE_VARIANT,
      table: { category: "Media" },
    },
    MediaImageUrl: {
      name: "Main Image URL",
      control: "text",
      table: { category: "Media" },
    },
    MediaImageUrlMd: {
      name: "Medium Image URL",
      control: "text",
      table: { category: "Media" },
    },
    MediaImageUrlSm: {
      name: "Small Image URL",
      control: "text",
      table: { category: "Media" },
    },
    MediaImageAlt: {
      name: "Image Alt Text",
      control: "text",
      table: { category: "Media" },
    },
    Styles: {
      control: "select",
      options: ["none", "reverse-layout"],
      table: { category: "Layout" },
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
      table: { category: "Animation" },
    },
    AnimationEnabled: {
      name: "Animation Enabled",
      control: "boolean",
      table: { category: "Animation" },
    },
    CTALayout: {
      name: "CTA Layout",
      control: "select",
      options: GLOBAL_CTA_LAYOUT_OPTIONS,
      table: { category: "CTAs" },
    },
    // Icon items
    ...["Icon 1", "Icon 2", "Icon 3", "Icon 4"].reduce<
      Record<
        string,
        { control: string; table: { category: string }; options?: string[] }
      >
    >((acc, item) => {
      acc[`${item} Title`] = {
        control: "text",
        table: { category: "Icon Content" },
      };
      acc[`${item} Details`] = {
        control: "text",
        table: { category: "Icon Content" },
      };
      acc[`${item} SVG URL`] = {
        control: "text",
        table: { category: "Icon Content" },
      };
      // Update the icon color variant controls
      acc[`${item} Base Color`] = {
        control: "select",
        options: GLOBAL_ICON_BASE_COLOR_OPTIONS,
        table: { category: "Icon Content" },
      };
      acc[`${item} Background`] = {
        control: "multi-select",
        options: GLOBAL_ICON_BACKGROUND_OPTIONS,
        table: { category: "Icon Content" },
      };
      acc[`${item} Hover State`] = {
        control: "select",
        options: GLOBAL_ICON_HOVER_OPTIONS,
        table: { category: "Icon Content" },
      };
      return acc;
    }, {}),
    // CTA items
    ...["CTA 1", "CTA 2"].reduce<
      Record<
        string,
        { control: string; table: { category: string }; options?: string[] }
      >
    >((acc, item) => {
      acc[`${item} Title`] = {
        control: "text",
        table: { category: "CTAs" },
      };
      acc[`${item} Text`] = {
        control: "text",
        table: { category: "CTAs" },
      };
      acc[`${item} URL`] = {
        control: "text",
        table: { category: "CTAs" },
      };
      acc[`${item} Style`] = {
        control: "select",
        options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
        table: { category: "CTAs" },
      };
      return acc;
    }, {}),
  },
};

export default meta;

type Story = StoryObj<typeof MediaBannerIconLists>;

export const DefaultMediaBannerIconList: Story = {
  args: {
    Title: "Media Banner with Icon List",
    Tag: "This is a descriptive tag text that explains the content of the banner",
    BackgroundColorVariant: "",
    TitleHeadingLevel: "",
    ImageVariant: "",
    MediaImageUrl: mainImage,
    MediaImageUrlMd: "",
    MediaImageUrlSm: "",
    MediaImageAlt: "Media Banner Icon List Image",
    Styles: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    CTALayout: "",

    // Icon 1
    "Icon 1 Title": "First Icon Title",
    "Icon 1 Details": "Details about the first icon and what it represents",
    "Icon 1 SVG URL": iconImage,
    "Icon 1 Base Color": "base",
    "Icon 1 Background": "none",
    "Icon 1 Hover State": "none",

    // Icon 2
    "Icon 2 Title": "Second Icon Title",
    "Icon 2 Details": "Details about the second icon and what it represents",
    "Icon 2 SVG URL": iconImage,
    "Icon 2 Base Color": "black",
    "Icon 2 Background": "icon-bg-colour-medium",
    "Icon 2 Hover State": "none",

    // Icon 3
    "Icon 3 Title": "Third Icon Title",
    "Icon 3 Details": "Details about the third icon and what it represents",
    "Icon 3 SVG URL": iconImage,
    "Icon 3 Base Color": "white",
    "Icon 3 Background": "with-background",
    "Icon 3 Hover State": "none",

    // Icon 4
    "Icon 4 Title": "Fourth Icon Title",
    "Icon 4 Details": "Details about the fourth icon and what it represents",
    "Icon 4 SVG URL": iconImage,
    "Icon 4 Base Color": "black",
    "Icon 4 Background": "icon-bg-colour-medium",
    "Icon 4 Hover State": "hover-reverse",

    // CTAs
    "CTA 1 Title": "Learn More",
    "CTA 1 Text": "Learn More",
    "CTA 1 URL": "/learn-more",
    "CTA 1 Style": "",
    "CTA 2 Title": "Contact Us",
    "CTA 2 Text": "Contact Us",
    "CTA 2 URL": "/contact",
    "CTA 2 Style": "",
  },

  render: (args: MediaBannerIconListStoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    // Create icons array with combined color variants
    const iconsData = [1, 2, 3, 4]
      .map((num) => {
        const baseColor = args[`Icon ${num} Base Color`];
        const background = args[`Icon ${num} Background`];
        const hoverState = args[`Icon ${num} Hover State`];

        // Combine the variants, filtering out 'none' values
        const colorVariant = []
          .concat(baseColor, background, hoverState)
          .flat()
          .filter((v) => v && v !== "none")
          .join(" ");

        return {
          iconTitle: { jsonValue: { value: args[`Icon ${num} Title`] } },
          iconDetails: { jsonValue: { value: args[`Icon ${num} Details`] } },
          iconColourVariant: {
            targetItem: {
              value: {
                jsonValue: {
                  value: colorVariant,
                },
              },
            },
          },
          icon: {
            jsonValue: { url: args[`Icon ${num} SVG URL`] },
          },
        };
      })
      .filter((icon) => icon.iconTitle.jsonValue.value);

    // Create mock component props
    const componentProps = {
      rendering: {
        fields: {
          data: {
            item: {
              title: { jsonValue: { value: args.Title } },
              tag: { jsonValue: { value: args.Tag } },
              icons: {
                targetItems: iconsData,
              },
              ctasParent: {
                results: [
                  {
                    displayIn: {
                      targetItem: {
                        value: {
                          jsonValue: {
                            value: args.CTALayout,
                          },
                        },
                      },
                    },
                    ctas: {
                      results: [1, 2].map((num) => ({
                        ctaTitle: {
                          jsonValue: { value: args[`CTA ${num} Title`] },
                        },
                        ctaLink: {
                          jsonValue: {
                            value: {
                              text: args[`CTA ${num} Text`],
                              href: args[`CTA ${num} URL`],
                              class: "",
                              id: "{8137ACC6-6ACF-490D-95B0-01F0840B1DCF}",
                              querystring: "",
                              anchor: "",
                              target: "",
                              title: args[`CTA ${num} Title`],
                              linktype: "internal",
                            },
                          },
                        },
                        overrideActionStyle: {
                          targetItem: {
                            value: {
                              jsonValue: { value: args[`CTA ${num} Style`] },
                            },
                          },
                        },
                      })),
                    },
                  },
                ],
              },
              mainImage: {
                src: args.MediaImageUrl,
                jsonValue: {
                  value: {
                    src: args.MediaImageUrl,
                    alt: args.MediaImageAlt,
                  },
                },
              },
              mainMdImage: {
                src: args.MediaImageUrlMd,
                jsonValue: {
                  value: {
                    src: args.MediaImageUrlMd,
                    alt: args.MediaImageAlt,
                  },
                },
              },
              mainSmImage: {
                src: args.MediaImageUrlSm,
                jsonValue: {
                  value: {
                    src: args.MediaImageUrlSm,
                    alt: args.MediaImageAlt,
                  },
                },
              },
            },
          },
        },
        params: {},
      },
      params: {
        backgroundColorVariant: JSON.stringify({
          Value: { value: args.BackgroundColorVariant },
        }),
        titleHeadingLevel: JSON.stringify({
          Value: { value: args.TitleHeadingLevel },
        }),
        imageVariant: JSON.stringify({ Value: { value: args.ImageVariant } }),
        Styles: args.Styles,
        animations: args.AnimationEnabled ? "1" : "0",
        animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
        animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
        animationDuration: args.AnimationDuration,
        animationEnabled: args.AnimationEnabled ? "1" : "0",
      },
    };

    return (
      <MediaBannerIconLists
        key={`${refreshKey}`}
        {...aosAttributes}
        {...componentProps}
      />
    );
  },
};
