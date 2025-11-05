import type { Meta, StoryObj } from "@storybook/react";
import { Default as ImageInsetTestimonial } from "@/components/layout/ImageInsetTestimonial/ImageInsetTestimonial";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@storybook-utils/aosHelper";
interface TestimonialData {
  quote: string;
  quoteAuthor: string;
  quoteAuthorTag: string;
  backgroundImage: {
    src: string;
    alt: string;
  };
  backgroundMdImage: {
    src: string;
    alt: string;
  };
  backgroundSmImage: {
    src: string;
    alt: string;
  };
  logo?: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  textBackgroundColor: string;
  backgroundColorVariant: string;
  titleFontSize: string;
  tagFontSize: string;
  descriptionFontSize: string;
  focusXDesktop: string;
  focusYDesktop: string;
  focusXTablet: string;
  focusYTablet: string;
  focusXMobile: string;
  focusYMobile: string;
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: boolean;
}

interface StoryArgs {
  Quote: string;
  QuoteAuthor: string;
  QuoteAuthorTag: string;
  BackgroundImageSrc: string;
  BackgroundImageAlt: string;
  BackgroundMdImageSrc: string;
  BackgroundMdImageAlt: string;
  BackgroundSmImageSrc: string;
  BackgroundSmImageAlt: string;
  LogoImage: string;
  LogoImageAlt: string;
  TextBackgroundColor: string;
  BackgroundColor: string;
  TitleFontSize: string;
  TagFontSize: string;
  DescriptionFontSize: string;
  FocusXDesktop: string;
  FocusYDesktop: string;
  FocusXTablet: string;
  FocusYTablet: string;
  FocusXMobile: string;
  FocusYMobile: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
}

const createTestimonialStructure = (data: TestimonialData) => ({
  quote: {
    jsonValue: {
      value: data.quote,
    },
  },
  quoteAuthor: {
    jsonValue: {
      value: data.quoteAuthor,
    },
  },
  quoteAuthorTag: {
    jsonValue: {
      value: data.quoteAuthorTag,
    },
  },
  backgroundImage: {
    src: data.backgroundImage.src,
    jsonValue: {
      value: {
        src: data.backgroundImage.src,
        alt: data.backgroundImage.alt,
      },
    },
  },
  backgroundMdImage: {
    src: data.backgroundMdImage.src,
    jsonValue: {
      value: {
        src: data.backgroundMdImage.src,
        alt: data.backgroundMdImage.alt,
      },
    },
  },
  backgroundSmImage: {
    src: data.backgroundSmImage.src,
    jsonValue: {
      value: {
        src: data.backgroundSmImage.src,
        alt: data.backgroundSmImage.alt,
      },
    },
  },
  logo: data.logo,
  textBackgroundColor: {
    jsonValue: {
      fields: {
        Value: {
          value: data.textBackgroundColor,
        },
      },
    },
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
  id: "00000000-0000-0000-0000-000000000000",
});

const meta: Meta<StoryArgs> = {
  title: "Components/ImageInsetTestimonial",
  argTypes: {
    // Content
    Quote: {
      name: "Quote Text",
      control: "text",
      table: { category: "Content" },
    },
    QuoteAuthor: {
      name: "Author Name",
      control: "text",
      table: { category: "Content" },
    },
    QuoteAuthorTag: {
      name: "Author Title",
      control: "text",
      table: { category: "Content" },
    },

    // Images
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
      name: "Background Table Image Alt Text",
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
    LogoImage: {
      name: "Logo Image",
      control: "text",
      table: { category: "Media" },
    },
    LogoImageAlt: {
      name: "Logo Image Alt Text",
      control: "text",
      table: { category: "Media" },
    },

    // Styling
    TextBackgroundColor: {
      name: "Text Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },
    BackgroundColor: {
      name: "Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },

    // Typography
    TitleFontSize: {
      name: "Quote Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TagFontSize: {
      name: "Author Name Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    DescriptionFontSize: {
      name: "Author Title Font Size",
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
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Default: Story = {
  args: {
    Quote: "The quick brown fox jumps over the lazy dog",
    QuoteAuthor: "John Doe",
    QuoteAuthorTag: "CEO, Company Name",
    BackgroundImageSrc: "/images/ImageInsetTestimonial/background-img.png",
    BackgroundImageAlt: "background-image",
    BackgroundMdImageSrc: "",
    BackgroundMdImageAlt: "",
    BackgroundSmImageSrc: "",
    BackgroundSmImageAlt: "",
    LogoImage: "/images/ImageInsetTestimonial/logo.png",
    LogoImageAlt: "logo-image",
    TextBackgroundColor: "",
    BackgroundColor: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    FocusXDesktop: "",
    FocusYDesktop: "",
    FocusXTablet: "",
    FocusYTablet: "",
    FocusXMobile: "",
    FocusYMobile: "",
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

    const backendData: TestimonialData = {
      quote: args.Quote,
      quoteAuthor: args.QuoteAuthor,
      quoteAuthorTag: args.QuoteAuthorTag,
      backgroundImage: {
        src: args.BackgroundImageSrc,
        alt: args.BackgroundImageAlt,
      },
      backgroundMdImage: {
        src: args.BackgroundMdImageSrc,
        alt: args.BackgroundMdImageAlt,
      },
      backgroundSmImage: {
        src: args.BackgroundSmImageSrc,
        alt: args.BackgroundSmImageAlt,
      },
      logo: args.LogoImage
        ? {
            src: args.LogoImage,
            jsonValue: {
              value: {
                src: args.LogoImage,
                alt: args.LogoImageAlt,
              },
            },
          }
        : undefined,
      textBackgroundColor: args.TextBackgroundColor,
      backgroundColorVariant: args.BackgroundColor,
      titleFontSize: args.TitleFontSize,
      tagFontSize: args.TagFontSize,
      descriptionFontSize: args.DescriptionFontSize,
      focusXDesktop: args.FocusXDesktop,
      focusYDesktop: args.FocusYDesktop,
      focusXTablet: args.FocusXTablet,
      focusYTablet: args.FocusYTablet,
      focusXMobile: args.FocusXMobile,
      focusYMobile: args.FocusYMobile,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
    };

    return (
      <ImageInsetTestimonial
        key={refreshKey}
        {...aosAttributes}
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: backendData.backgroundColorVariant },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: backendData.titleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: backendData.tagFontSize },
          }),
          descriptionFontSize: JSON.stringify({
            Value: { value: backendData.descriptionFontSize },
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
            item: createTestimonialStructure(backendData),
          },
        }}
      />
    );
  },
};
