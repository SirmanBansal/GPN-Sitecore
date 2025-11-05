import { Meta, StoryObj } from "@storybook/react";
import {
  Wide,
  Split_50_50,
  TallWideVideo,
  TallWideImage,
} from "@components/layout/Hero/L1Hero";
import { useState, useEffect } from "react";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_CTA_LAYOUT_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";
import LottieAnimationData from "./assets/LottieAnimationTest.json";

const defaultImage = "/images/Heroes/main.png";
const defaultVideo = "/videos/sample-video.mp4";

interface StoryArgs {
  // Layout
  LayoutType: "wide" | "split50" | "tallWideVideo" | "tallWideImage";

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

  // Image Dimensions
  BackgroundImageHeight: number;
  BackgroundImageWidth: number;
  BackgroundMdImageHeight: number;
  BackgroundMdImageWidth: number;
  BackgroundSmImageHeight: number;
  BackgroundSmImageWidth: number;
  MainImageHeight: number;
  MainImageWidth: number;
  MainMdImageHeight: number;
  MainMdImageWidth: number;
  MainSmImageHeight: number;
  MainSmImageWidth: number;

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
  title: "Components/L1Hero",
  argTypes: {
    LayoutType: {
      control: "select",
      options: ["wide", "split50", "tallWideVideo", "tallWideImage"],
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
    LottieJsonData: {
      name: "Lottie JSON Data",
      control: "text",
      description: "Enter Lottie animation JSON data",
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
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const DynamicL1Hero: Story = {
  args: {
    // Layout
    LayoutType: "wide",

    // Content
    Title: "Welcome to Our Platform",
    Brow: "Featured",
    Tag: "Discover our innovative solutions",

    // Media
    BackgroundImage: defaultImage,
    BackgroundMdImage: "",
    BackgroundSmImage: "",
    MainImage: defaultImage,
    MainMdImage: "",
    MainSmImage: "",
    BackgroundVideo: defaultVideo,
    MainVideo: "",

    // Image Dimensions
    BackgroundImageHeight: 0,
    BackgroundImageWidth: 0,
    BackgroundMdImageHeight: 0,
    BackgroundMdImageWidth: 0,
    BackgroundSmImageHeight: 0,
    BackgroundSmImageWidth: 0,
    MainImageHeight: 0,
    MainImageWidth: 0,
    MainMdImageHeight: 0,
    MainMdImageWidth: 0,
    MainSmImageHeight: 0,
    MainSmImageWidth: 0,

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
    HeadingSize: "",
    TitleFontSize: "",
    TagFontSize: "",

    // Animation
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,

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
          backgroundImage: {
            src: args.BackgroundImage,
            alt: "",
            height: args.BackgroundImageHeight,
            width: args.BackgroundImageWidth,
          },
          backgroundMdImage: {
            src: args.BackgroundMdImage,
            alt: "",
            height: args.BackgroundMdImageHeight,
            width: args.BackgroundMdImageWidth,
          },
          backgroundSmImage: {
            src: args.BackgroundSmImage,
            alt: "",
            height: args.BackgroundSmImageHeight,
            width: args.BackgroundSmImageWidth,
          },
          mainImage: {
            src: args.MainImage,
            alt: "",
            height: args.MainImageHeight,
            width: args.MainImageWidth,
          },
          mainMdImage: {
            src: args.MainMdImage,
            alt: "",
            height: args.MainMdImageHeight,
            width: args.MainMdImageWidth,
          },
          mainSmImage: {
            src: args.MainSmImage,
            alt: "",
            height: args.MainSmImageHeight,
            width: args.MainSmImageWidth,
          },
          backgroundVideo: args.BackgroundVideo
            ? {
                jsonValue: {
                  value: {
                    href: args.BackgroundVideo,
                  },
                },
              }
            : undefined,
          mainVideo: args.MainVideo
            ? {
                jsonValue: {
                  value: {
                    href: args.MainVideo,
                  },
                },
              }
            : undefined,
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
                            title: args.Cta1Title,
                            text: args.Cta1Text,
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
                                  title: args.Cta2Title,
                                  text: args.Cta2Text,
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
        },
      },
    };

    const params = {
      backgroundColorVariant: `{"Value":{"value":"${args.BackgroundColor}"}}`,
      headingSize: `{"Value":{"value":"${args.HeadingSize}"}}`,
      titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
      tagFontSize: `{"Value":{"value":"${args.TagFontSize}"}}`,
      animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
      animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled ? "1" : "0",
    };

    let HeroComponent;
    switch (args.LayoutType) {
      case "wide":
        HeroComponent = Wide;
        break;
      case "split50":
        HeroComponent = Split_50_50;
        break;
      case "tallWideVideo":
        HeroComponent = TallWideVideo;
        break;
      case "tallWideImage":
        HeroComponent = TallWideImage;
        break;
      default:
        HeroComponent = Wide;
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

export const DynamicL1HeroWithLottie: Story = {
  args: {
    // Layout
    LayoutType: "split50",

    // Content
    Title: "Welcome to Our Platform",
    Brow: "Featured",
    Tag: "Discover our innovative solutions",

    // Media
    BackgroundImage: "",
    BackgroundMdImage: "",
    BackgroundSmImage: "",
    MainImage: "",
    MainMdImage: "",
    MainSmImage: "",
    BackgroundVideo: "",
    MainVideo: "",

    // Image Dimensions
    BackgroundImageHeight: 0,
    BackgroundImageWidth: 0,
    BackgroundMdImageHeight: 0,
    BackgroundMdImageWidth: 0,
    BackgroundSmImageHeight: 0,
    BackgroundSmImageWidth: 0,
    MainImageHeight: 0,
    MainImageWidth: 0,
    MainMdImageHeight: 0,
    MainMdImageWidth: 0,
    MainSmImageHeight: 0,
    MainSmImageWidth: 0,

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
    HeadingSize: "",
    TitleFontSize: "",
    TagFontSize: "",

    // Animation
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    LottieJsonData: JSON.stringify(LottieAnimationData),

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
          backgroundImage: {
            src: args.BackgroundImage,
            alt: "",
            height: args.BackgroundImageHeight,
            width: args.BackgroundImageWidth,
          },
          backgroundMdImage: {
            src: args.BackgroundMdImage,
            alt: "",
            height: args.BackgroundMdImageHeight,
            width: args.BackgroundMdImageWidth,
          },
          backgroundSmImage: {
            src: args.BackgroundSmImage,
            alt: "",
            height: args.BackgroundSmImageHeight,
            width: args.BackgroundSmImageWidth,
          },
          mainImage: {
            src: args.MainImage,
            alt: "",
            height: args.MainImageHeight,
            width: args.MainImageWidth,
          },
          mainMdImage: {
            src: args.MainMdImage,
            alt: "",
            height: args.MainMdImageHeight,
            width: args.MainMdImageWidth,
          },
          mainSmImage: {
            src: args.MainSmImage,
            alt: "",
            height: args.MainSmImageHeight,
            width: args.MainSmImageWidth,
          },
          backgroundVideo: args.BackgroundVideo
            ? {
                jsonValue: {
                  value: {
                    href: args.BackgroundVideo,
                  },
                },
              }
            : undefined,
          mainVideo: args.MainVideo
            ? {
                jsonValue: {
                  value: {
                    href: args.MainVideo,
                  },
                },
              }
            : undefined,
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
                            title: args.Cta1Title,
                            text: args.Cta1Text,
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
                                  title: args.Cta2Title,
                                  text: args.Cta2Text,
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
      case "wide":
        HeroComponent = Wide;
        break;
      case "split50":
        HeroComponent = Split_50_50;
        break;
      case "tallWideVideo":
        HeroComponent = TallWideVideo;
        break;
      case "tallWideImage":
        HeroComponent = TallWideImage;
        break;
      default:
        HeroComponent = Wide;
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

DynamicL1HeroWithLottie.storyName = "With Lottie Animation";
DynamicL1HeroWithLottie.parameters = {
  docs: {
    description: {
      story:
        "A variant of the L1Hero that supports Lottie animations. Use the Lottie JSON Data control to provide animation data.",
    },
  },
};
