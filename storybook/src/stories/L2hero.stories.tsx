import { Meta, StoryObj } from "@storybook/react";
import {
  MomentCurve,
  MomentVertical,
  Split50,
} from "@components/layout/L2Hero/L2Hero";
import { useState, useEffect } from "react";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_CTA_LAYOUT_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_HERO_BACKGROUND_COLOR_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";
import LottieAnimationData from "./assets/LottieAnimationTest.json";

const defaultImage = "/images/Heroes/moment-vertical.svg";
const defaultVideo = "/videos/sample-video.mp4";

interface StoryArgs {
  // Layout
  LayoutType: "moment-curve" | "moment-vertical" | "split50";

  // Content
  Title: string;
  Brow: string;
  Tag: string;

  // Media
  BackgroundImage: string;
  BackgroundMdImage: string;
  BackgroundSmImage: string;
  MainImage: string;
  MainMdImage: string;
  MainSmImage: string;
  BackgroundVideo?: string;
  MainVideo?: string;
  VidyardId?: string;
  ShowVideoInModal?: boolean;

  // Alt Text
  BackgroundImageAlt: string;
  BackgroundMdImageAlt: string;
  BackgroundSmImageAlt: string;
  MainImageAlt: string;
  MainMdImageAlt: string;
  MainSmImageAlt: string;

  // Image Dimensions
  BackgroundImageHeight: string;
  BackgroundImageWidth: string;
  BackgroundMdImageHeight: string;
  BackgroundMdImageWidth: string;
  BackgroundSmImageHeight: string;
  BackgroundSmImageWidth: string;
  MainImageHeight: string;
  MainImageWidth: string;
  MainMdImageHeight: string;
  MainMdImageWidth: string;
  MainSmImageHeight: string;
  MainSmImageWidth: string;

  // Focus Points
  FocusXDesktop: string;
  FocusYDesktop: string;
  FocusXTablet: string;
  FocusYTablet: string;
  FocusXMobile: string;
  FocusYMobile: string;
  mediaSize: string;

  // Styling
  BackgroundColor: string;
  HeroBackground: string;
  HeadingSize: string;
  TitleFontSize: string;
  TagFontSize: string;

  // Animation
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
  LottieJsonData: string;

  // CTA
  CtaLayout: string;
  Cta1Title: string;
  Cta1Text: string;
  Cta1Link: string;
  Cta1Style: string;
  Cta2Title: string;
  Cta2Text: string;
  Cta2Link: string;
  Cta2Style: string;
}

const meta: Meta<StoryArgs> = {
  title: "Components/L2Hero",
  argTypes: {
    LayoutType: {
      control: "select",
      options: ["moment-curve", "moment-vertical", "split50"],
      table: { category: "Layout" },
    },

    // Content Controls
    Title: { control: "text", table: { category: "Content" } },
    Brow: { control: "text", table: { category: "Content" } },
    Tag: { control: "text", table: { category: "Content" } },

    // Media Controls
    BackgroundImage: { control: "text", table: { category: "Media" } },
    BackgroundMdImage: { control: "text", table: { category: "Media" } },
    BackgroundSmImage: { control: "text", table: { category: "Media" } },
    MainImage: { control: "text", table: { category: "Media" } },
    MainMdImage: { control: "text", table: { category: "Media" } },
    MainSmImage: { control: "text", table: { category: "Media" } },
    BackgroundVideo: { control: "text", table: { category: "Media" } },
    MainVideo: { control: "text", table: { category: "Media" } },
    VidyardId: {
      control: "text",
      description: "Vidyard video ID",
      table: { category: "Media" },
    },
    ShowVideoInModal: {
      control: "boolean",
      description: "Show video in modal",
      table: { category: "Media" },
    },

    // Alt Text Controls
    BackgroundImageAlt: {
      control: "text",
      description: "Alt text for background image",
      table: { category: "Media" },
    },
    BackgroundMdImageAlt: {
      control: "text",
      description: "Alt text for medium background image",
      table: { category: "Media" },
    },
    BackgroundSmImageAlt: {
      control: "text",
      description: "Alt text for small background image",
      table: { category: "Media" },
    },
    MainImageAlt: {
      control: "text",
      description: "Alt text for main image",
      table: { category: "Media" },
    },
    MainMdImageAlt: {
      control: "text",
      description: "Alt text for medium main image",
      table: { category: "Media" },
    },
    MainSmImageAlt: {
      control: "text",
      description: "Alt text for small main image",
      table: { category: "Media" },
    },

    // Image Dimension Controls
    BackgroundImageHeight: { control: "number", table: { category: "Media" } },
    BackgroundImageWidth: { control: "number", table: { category: "Media" } },
    BackgroundMdImageHeight: {
      control: "number",
      table: { category: "Media" },
    },
    BackgroundMdImageWidth: { control: "number", table: { category: "Media" } },
    BackgroundSmImageHeight: {
      control: "number",
      table: { category: "Media" },
    },
    BackgroundSmImageWidth: { control: "number", table: { category: "Media" } },
    MainImageHeight: { control: "number", table: { category: "Media" } },
    MainImageWidth: { control: "number", table: { category: "Media" } },
    MainMdImageHeight: { control: "number", table: { category: "Media" } },
    MainMdImageWidth: { control: "number", table: { category: "Media" } },
    MainSmImageHeight: { control: "number", table: { category: "Media" } },
    MainSmImageWidth: { control: "number", table: { category: "Media" } },

    // Focus Point Controls
    FocusXDesktop: { control: "text", table: { category: "Focus Points" } },
    FocusYDesktop: { control: "text", table: { category: "Focus Points" } },
    FocusXTablet: { control: "text", table: { category: "Focus Points" } },
    FocusYTablet: { control: "text", table: { category: "Focus Points" } },
    FocusXMobile: { control: "text", table: { category: "Focus Points" } },
    FocusYMobile: { control: "text", table: { category: "Focus Points" } },
    mediaSize: {
      control: "select",
      table: { category: "Focus Points" },
      options: ["cover", "contain"],
    },

    // Styling Controls
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },
    HeroBackground: {
      control: "select",
      options: GLOBAL_HERO_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },
    HeadingSize: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Styling" },
    },
    TitleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Styling" },
    },
    TagFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Styling" },
    },

    // Animation Controls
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
      description: "Enter duration in milliseconds (e.g. 1000, 2000, etc)",
      table: { category: "Animation" },
    },
    AnimationEnabled: {
      control: "boolean",
      table: { category: "Animation" },
    },

    // CTA Controls
    CtaLayout: {
      control: "select",
      options: GLOBAL_CTA_LAYOUT_OPTIONS,
      table: { category: "CTA" },
    },
    Cta1Title: { control: "text", table: { category: "CTA" } },
    Cta1Text: { control: "text", table: { category: "CTA" } },
    Cta1Link: { control: "text", table: { category: "CTA" } },
    Cta1Style: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
    },
    Cta2Title: { control: "text", table: { category: "CTA" } },
    Cta2Text: { control: "text", table: { category: "CTA" } },
    Cta2Link: { control: "text", table: { category: "CTA" } },
    Cta2Style: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
    },

    // Add Lottie animation control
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

export const DynamicL2Hero: Story = {
  args: {
    // Layout
    LayoutType: "moment-curve",

    // Content
    Title: "Welcome to Our Platform",
    Brow: "Featured",
    Tag: "Discover our innovative solutions",

    // Media
    MainImage: defaultImage,
    MainMdImage: "",
    MainSmImage: "",
    MainVideo: "",
    VidyardId: "",
    ShowVideoInModal: false,

    // Alt Text
    MainImageAlt: "",
    MainMdImageAlt: "",
    MainSmImageAlt: "",

    // Image Dimensions - Set with actual image dimensions
    MainImageHeight: 640,
    MainImageWidth: 1190,
    MainMdImageHeight: "",
    MainMdImageWidth: "",
    MainSmImageHeight: "",
    MainSmImageWidth: "",

    // Focus Points
    FocusXDesktop: "",
    FocusYDesktop: "",
    FocusXTablet: "",
    FocusYTablet: "",
    FocusXMobile: "",
    FocusYMobile: "",
    mediaSize: "",

    // Styling
    BackgroundColor: "",
    HeroBackground: "bg-hero-base",
    HeadingSize: "",
    TitleFontSize: "",
    TagFontSize: "",

    // Animation
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    LottieJsonData: "",

    // CTA
    CtaLayout: "",
    Cta1Title: "Get Started",
    Cta1Text: "",
    Cta1Link: "#",
    Cta1Style: "",
    Cta2Title: "Learn More",
    Cta2Text: "",
    Cta2Link: "#",
    Cta2Style: "",
  },

  render: (args: StoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    // Add state for background color changes
    const [bgKey, setBgKey] = useState(0);

    useEffect(() => {
      setBgKey((prevKey) => prevKey + 1);
    }, [args.BackgroundColor]);

    const fields = {
      data: {
        item: {
          title: { jsonValue: { value: args.Title } },
          brow: { jsonValue: { value: args.Brow } },
          tag: { jsonValue: { value: args.Tag } },
          mainImage: {
            jsonValue: {
              value: {
                src: args.MainImage,
                alt: args.MainImageAlt,
                height: args.MainImageHeight,
                width: args.MainImageWidth,
              },
            },
            src: args.MainImage,
            alt: args.MainImageAlt,
            height: args.MainImageHeight,
            width: args.MainImageWidth,
          },
          mainMdImage: {
            jsonValue: {
              value: {
                src: args.MainMdImage,
                alt: args.MainMdImageAlt,
                height: args.MainMdImageHeight,
                width: args.MainMdImageWidth,
              },
            },
            src: args.MainMdImage,
            alt: args.MainMdImageAlt,
            height: args.MainMdImageHeight,
            width: args.MainMdImageWidth,
          },
          mainSmImage: {
            jsonValue: {
              value: {
                src: args.MainSmImage,
                alt: args.MainSmImageAlt,
                height: args.MainSmImageHeight,
                width: args.MainSmImageWidth,
              },
            },
            src: args.MainSmImage,
            alt: args.MainSmImageAlt,
            height: args.MainSmImageHeight,
            width: args.MainSmImageWidth,
          },
          mainVideo: args.MainVideo
            ? {
                jsonValue: {
                  value: {
                    href: args.MainVideo,
                  },
                },
              }
            : undefined,
          vidyardId: { jsonValue: { value: args.VidyardId } },
          showVideoInModal: {
            jsonValue: {
              value: args.ShowVideoInModal,
            },
          },
          focusXDesktop: { jsonValue: { value: args.FocusXDesktop } },
          focusYDesktop: { jsonValue: { value: args.FocusYDesktop } },
          focusXTablet: { jsonValue: { value: args.FocusXTablet } },
          focusYTablet: { jsonValue: { value: args.FocusYTablet } },
          focusXMobile: { jsonValue: { value: args.FocusXMobile } },
          focusYMobile: { jsonValue: { value: args.FocusYMobile } },
          mediaSize: {
            targetItem: {
              Value: {
                jsonValue: {
                  value: args.mediaSize,
                },
              },
            },
          },
          ctasParent: {
            results: [
              {
                id: "cta-group-1",
                displayIn: {
                  targetItem: {
                    value: {
                      jsonValue: {
                        value: args.CtaLayout,
                      },
                    },
                  },
                },
                ctas: {
                  results: [
                    {
                      id: "cta-1",
                      ctaTitle: { jsonValue: { value: args.Cta1Title } },
                      ctaText: { jsonValue: { value: args.Cta1Text } },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args.Cta1Title,
                            href: args.Cta1Link,
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args.Cta1Style,
                            },
                          },
                        },
                      },
                    },
                    ...(args.Cta2Title && args.Cta2Link
                      ? [
                          {
                            id: "cta-2",
                            ctaTitle: { jsonValue: { value: args.Cta2Title } },
                            ctaText: { jsonValue: { value: args.Cta2Text } },
                            ctaLink: {
                              jsonValue: {
                                value: {
                                  text: args.Cta2Title,
                                  href: args.Cta2Link,
                                  linktype: "internal",
                                },
                              },
                            },
                            overrideActionStyle: {
                              targetItem: {
                                value: {
                                  jsonValue: {
                                    value: args.Cta2Style,
                                  },
                                },
                              },
                            },
                          },
                        ]
                      : []),
                  ],
                },
              },
            ],
          },
          lottieJsonData: {
            jsonValue: {
              value: args.LottieJsonData,
            },
          },
        },
      },
    };

    const params = {
      backgroundColorVariant: `{"Value":{"value":"${args.BackgroundColor}"}}`,
      heroBackground: `{"Value":{"value":"${args.HeroBackground}"}}`,
      headingSize: `{"Value":{"value":"${args.HeadingSize}"}}`,
      titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
      tagFontSize: `{"Value":{"value":"${args.TagFontSize}"}}`,
      animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
      animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled ? "1" : "0",
      lottieJsonData: JSON.stringify({
        Value: { value: args.LottieJsonData },
      }),
    };

    let HeroComponent;
    switch (args.LayoutType) {
      case "moment-curve":
        HeroComponent = MomentCurve;
        ``;
        break;
      case "moment-vertical":
        HeroComponent = MomentVertical;
        break;
      case "split50":
        HeroComponent = Split50;
        break;
      default:
        HeroComponent = MomentCurve;
    }

    return (
      <HeroComponent
        key={`${refreshKey}-bg${bgKey}`}
        {...aosAttributes}
        params={params}
        fields={fields}
      />
    );
  },
};

// Add a new story for Lottie animation
export const DynamicL2HeroWithLottie: Story = {
  args: {
    ...DynamicL2Hero.args,
    Title: "L2Hero with Lottie Animation",
    Brow: "Animated Experience",
    Tag: "Enhanced with dynamic Lottie animations",
    LottieJsonData: JSON.stringify(LottieAnimationData),
  },
  render: DynamicL2Hero.render,
};

DynamicL2HeroWithLottie.storyName = "With Lottie Animation";
DynamicL2HeroWithLottie.parameters = {
  docs: {
    description: {
      story:
        "A variant of the L2Hero that supports Lottie animations. Use the Lottie JSON Data control to provide animation data.",
    },
  },
};
