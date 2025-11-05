import type { Meta, StoryObj } from "@storybook/react";
import { Default as FeaturedHero } from "@/components/layout/FeaturedHero/FeaturedHero";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";
import { useEffect } from "react";
import { useAosAnimation } from "@storybook-utils/aosHelper";

interface FeaturedHeroData {
  id: string;
  title: string;
  tag: string;
  backgroundImage: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  backgroundMdImage: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  backgroundSmImage: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  mainImage: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  mainVideo?: {
    jsonValue: {
      value: {
        href: string;
      };
    };
  };
  vidyardId?: {
    jsonValue: {
      value: string;
    };
  };
  showVideoInModal?: {
    jsonValue: {
      value: boolean;
    };
  };
  focusXDesktop: string;
  focusYDesktop: string;
  focusXTablet: string;
  focusYTablet: string;
  focusXMobile: string;
  focusYMobile: string;
  ctasParent?: {
    results: Array<{
      id: string;
      displayIn: {
        targetItem: {
          value: {
            jsonValue: {
              value: string;
            };
          };
        };
      };
      ctas: {
        results: Array<{
          id: string;
          ctaTitle: {
            jsonValue: {
              value: string;
            };
          };
          ctaLink: {
            jsonValue: {
              value: {
                text: string;
                href: string;
                class: string;
                linktype: string;
              };
            };
          };
          overrideActionStyle: {
            targetItem: {
              value: {
                jsonValue: {
                  value: string;
                };
              };
            };
          };
        }>;
      };
    }>;
  };
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: boolean;
}

interface StoryArgs {
  Title: string;
  Tag: string;
  BackgroundImageSrc: string;
  BackgroundImageAlt: string;
  BackgroundMdImageSrc: string;
  BackgroundMdImageAlt: string;
  BackgroundSmImageSrc: string;
  BackgroundSmImageAlt: string;
  MainImageSrc: string;
  MainImageAlt: string;
  MainVideo: string;
  VidyardId: string;
  ShowVideoInModal: boolean;
  BackgroundColor: string;
  HeroBackground: string;
  HeadingLevel: string;
  TitleFontSize: string;
  TagFontSize: string;
  FocusXDesktop: string;
  FocusYDesktop: string;
  FocusXTablet: string;
  FocusYTablet: string;
  FocusXMobile: string;
  FocusYMobile: string;
  CtaTitle: string;
  CtaHref: string;
  CtaStyle: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
}

const createFeaturedHeroStructure = (data: FeaturedHeroData) => ({
  id: "00000000-0000-0000-0000-000000000000",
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
  backgroundImage: data.backgroundImage,
  backgroundMdImage: data.backgroundMdImage,
  backgroundSmImage: data.backgroundSmImage,
  mainImage: data.mainImage,
  mainVideo: data.mainVideo,
  vidyardId: data.vidyardId,
  showVideoInModal: data.showVideoInModal,
  focusXDesktop: {
    jsonValue: {
      value: data.focusXDesktop,
    },
  },
  focusYDesktop: {
    jsonValue: {
      value: data.focusYDesktop,
    },
  },
  focusXTablet: {
    jsonValue: {
      value: data.focusXTablet,
    },
  },
  focusYTablet: {
    jsonValue: {
      value: data.focusYTablet,
    },
  },
  focusXMobile: {
    jsonValue: {
      value: data.focusXMobile,
    },
  },
  focusYMobile: {
    jsonValue: {
      value: data.focusYMobile,
    },
  },
  ctasParent: data.ctasParent,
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
});

const meta: Meta<StoryArgs> = {
  title: "Components/FeaturedHero",
  argTypes: {
    // Content
    Title: {
      name: "Title",
      control: "text",
      table: { category: "Content" },
    },
    Tag: {
      name: "Tag Line",
      control: "text",
      table: { category: "Content" },
    },

    // Media
    BackgroundImageSrc: {
      name: "Background Desktop Image Src",
      control: "text",
      table: { category: "Media" },
    },
    BackgroundImageAlt: {
      name: "Background Desktop Image Alt Text",
      control: "text",
      table: { category: "Media" },
    },
    BackgroundMdImageSrc: {
      name: "Background Tablet Image Src",
      control: "text",
      table: { category: "Media" },
    },
    BackgroundMdImageAlt: {
      name: "Background Tablet Image Alt Text",
      control: "text",
      table: { category: "Media" },
    },
    BackgroundSmImageSrc: {
      name: "Background Mobile Image Src",
      control: "text",
      table: { category: "Media" },
    },
    BackgroundSmImageAlt: {
      name: "Background Mobile Image Alt Text",
      control: "text",
      table: { category: "Media" },
    },
    MainImageSrc: {
      name: "Main Image Src",
      control: "text",
      table: { category: "Media" },
    },
    MainImageAlt: {
      name: "Main Image Alt Text",
      control: "text",
      table: { category: "Media" },
    },
    MainVideo: {
      name: "Video URL",
      control: "text",
      table: { category: "Media" },
    },
    VidyardId: {
      name: "Vidyard ID",
      control: "text",
      table: { category: "Media" },
    },
    ShowVideoInModal: {
      name: "Show Video in Modal",
      control: "boolean",
      table: { category: "Media" },
    },

    // Styling
    BackgroundColor: {
      name: "Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },
    HeroBackground: {
      name: "Hero Background Style",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },

    // Typography
    HeadingLevel: {
      name: "Heading Level",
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

    // Focus Points
    FocusXDesktop: {
      name: "Desktop X Focus",
      control: "text",
      table: { category: "Focus Points" },
    },
    FocusYDesktop: {
      name: "Desktop Y Focus",
      control: "text",
      table: { category: "Focus Points" },
    },
    FocusXTablet: {
      name: "Tablet X Focus",
      control: "text",
      table: { category: "Focus Points" },
    },
    FocusYTablet: {
      name: "Tablet Y Focus",
      control: "text",
      table: { category: "Focus Points" },
    },
    FocusXMobile: {
      name: "Mobile X Focus",
      control: "text",
      table: { category: "Focus Points" },
    },
    FocusYMobile: {
      name: "Mobile Y Focus",
      control: "text",
      table: { category: "Focus Points" },
    },

    // CTA
    CtaTitle: {
      name: "CTA Title",
      control: "text",
      table: { category: "Call to Action" },
    },
    CtaHref: {
      name: "CTA Link",
      control: "text",
      table: { category: "Call to Action" },
    },
    CtaStyle: {
      name: "CTA Style",
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Call to Action" },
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
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Default: Story = {
  args: {
    Title: "Featured Hero Title",
    Tag: "Featured Hero Tagline",
    BackgroundImageSrc: "/images/FeaturedHero/background.png",
    BackgroundImageAlt: "background-image",
    BackgroundMdImageSrc: "",
    BackgroundMdImageAlt: "",
    BackgroundSmImageSrc: "",
    BackgroundSmImageAlt: "",
    MainImageSrc: "/images/FeaturedHero/main-image.png",
    MainImageAlt: "main-image",
    MainVideo: "/videos/sample-video.mp4",
    VidyardId: "bXhNNTVyn2Q2wRFFEzsh1k",
    ShowVideoInModal: false,
    BackgroundColor: "",
    HeroBackground: "",
    HeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    FocusXDesktop: "",
    FocusYDesktop: "",
    FocusXTablet: "",
    FocusYTablet: "",
    FocusXMobile: "",
    FocusYMobile: "",
    CtaTitle: "Learn More",
    CtaHref: "/learn-more",
    CtaStyle: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
  },

  render: (args: StoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    useEffect(() => {
      // Reinitialize Vidyard when the component mounts or vidyardId changes
      if (window.VidyardV4?.api?.renderDOMPlayers) {
        window.VidyardV4.api.renderDOMPlayers();
      }
    }, [args.VidyardId, args.ShowVideoInModal, args.MainVideo]);

    const backendData: FeaturedHeroData = {
      id: "00000000-0000-0000-0000-000000000000",
      title: args.Title,
      tag: args.Tag,
      backgroundImage: {
        src: args.BackgroundImageSrc,
        jsonValue: {
          value: {
            src: args.BackgroundImageSrc,
            alt: args.BackgroundImageAlt,
          },
        },
      },
      backgroundMdImage: {
        src: args.BackgroundMdImageSrc,
        jsonValue: {
          value: {
            src: args.BackgroundMdImageSrc,
            alt: args.BackgroundMdImageAlt,
          },
        },
      },
      backgroundSmImage: {
        src: args.BackgroundSmImageSrc,
        jsonValue: {
          value: {
            src: args.BackgroundSmImageSrc,
            alt: args.BackgroundSmImageAlt,
          },
        },
      },
      mainImage: {
        src: args.MainImageSrc,
        jsonValue: {
          value: {
            src: args.MainImageSrc,
            alt: args.MainImageAlt,
          },
        },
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
      vidyardId: args.VidyardId
        ? {
            jsonValue: {
              value: args.VidyardId,
            },
          }
        : undefined,
      showVideoInModal: {
        jsonValue: {
          value: args.ShowVideoInModal,
        },
      },
      focusXDesktop: args.FocusXDesktop,
      focusYDesktop: args.FocusYDesktop,
      focusXTablet: args.FocusXTablet,
      focusYTablet: args.FocusYTablet,
      focusXMobile: args.FocusXMobile,
      focusYMobile: args.FocusYMobile,
      ctasParent: {
        results: [
          {
            id: "1",
            displayIn: {
              targetItem: {
                value: {
                  jsonValue: {
                    value: "all",
                  },
                },
              },
            },
            ctas: {
              results: [
                {
                  id: "1",
                  ctaTitle: {
                    jsonValue: {
                      value: args.CtaTitle,
                    },
                  },
                  ctaLink: {
                    jsonValue: {
                      value: {
                        text: args.CtaTitle,
                        href: args.CtaHref,
                        class: "",
                        linktype: "internal",
                      },
                    },
                  },
                  overrideActionStyle: {
                    targetItem: {
                      value: {
                        jsonValue: {
                          value: args.CtaStyle,
                        },
                      },
                    },
                  },
                },
              ],
            },
          },
        ],
      },
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
    };

    return (
      <FeaturedHero
        key={refreshKey}
        {...aosAttributes}
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
          heroBackground: JSON.stringify({
            Value: { value: args.HeroBackground },
          }),
          headingSize: JSON.stringify({
            Value: { value: args.HeadingLevel },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: args.TitleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.TagFontSize },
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
            item: createFeaturedHeroStructure(backendData),
          },
        }}
      />
    );
  },
};
