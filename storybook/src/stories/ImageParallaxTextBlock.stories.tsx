import { Meta, StoryObj } from "@storybook/react";
import { useState, useEffect } from "react";
import { Default as ImageParallaxTextBlock } from "@components/layout/ImageParallaxTextBlock/ImageParallaxTextBlock";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_MEDIA_SIZE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const Image = "/images/ImageParallaxTextBlock/image.png";

interface ImageParallaxData {
  title: string;
  tag: string;
  details: string;
  ctaTitle: string;
  ctaLink: string;
  overrideActionStyle: string;
  alt: string;
  mainImage: string;
  mainMdImage: string;
  mainSmImage: string;
  backgroundColor: string;
  focusXDesktop: string;
  focusYDesktop: string;
  focusXTablet: string;
  focusYTablet: string;
  focusXMobile: string;
  focusYMobile: string;
  mediaSize: string;
  ctaLayout: string;
}

const createParallaxStructure = (data: ImageParallaxData) => ({
  data: {
    item: {
      title: { jsonValue: { value: data.title } },
      tag: { jsonValue: { value: data.tag } },
      details: { jsonValue: { value: data.details } },

      ctaTitle: {
        jsonValue: {
          value: data.ctaTitle,
        },
      },
      ctaLink: {
        jsonValue: {
          value: {
            href: data.ctaLink,
            text: data.ctaTitle,
            linktype: "internal",
            title: data.ctaTitle,
          },
        },
      },
      overrideActionStyle: {
        targetItem: {
          value: {
            jsonValue: {
              value: data.overrideActionStyle,
            },
          },
        },
      },

      mainImage: {
        src: data.mainImage,
        jsonValue: {
          value: {
            src: data.mainImage,
            alt: data.alt,
          },
        },
      },
      mainMdImage: {
        src: data.mainMdImage,
        jsonValue: {
          value: {
            src: data.mainMdImage,
          },
        },
      },
      mainSmImage: {
        src: data.mainSmImage,
        jsonValue: {
          value: {
            src: data.mainSmImage,
          },
        },
      },
      textboxBackgroundColor: {
        jsonValue: {
          fields: {
            Value: {
              value: data.backgroundColor,
            },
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
    },
  },
});

const meta: Meta = {
  title: "Components/ImageParallaxTextBlock",
  component: ImageParallaxTextBlock,
  argTypes: {
    Title: {
      name: "Title",
      control: "text",
      table: { category: "Content" },
    },
    Tag: {
      name: "Tag",
      control: "text",
      table: { category: "Content" },
    },
    Details: {
      name: "Details",
      control: "text",
      table: { category: "Content" },
    },
    MediaAlt: {
      control: "text",
      table: { category: "Image" },
    },
    BackgroundColor: {
      name: "Card Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    ComponentBackgroundColor: {
      name: "Component Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    HeadingLevel: {
      name: "Heading Level",
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    MainImageSrc: { control: "text", table: { category: "Image" } },
    MainMdImageSrc: { control: "text", table: { category: "Image" } },
    MainSmImageSrc: { control: "text", table: { category: "Image" } },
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

    CTATitle: { control: "text", table: { category: "CTA" } },
    CTALink: { control: "text", table: { category: "CTA" } },
    CTAStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
    },
    CTALayout: { control: "text", table: { category: "CTA" } },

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
    params: { table: { disable: true }, control: { disable: true } },
    fields: { table: { disable: true }, control: { disable: true } },
    rendering: { table: { disable: true }, control: { disable: true } },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: {
    Title: "The quick brown fox jumps over",
    Tag: "Sample Tag",
    Details:
      "<p>Ut quis vestibulum nisl. Morbi venenatis bibendum quam sed faucibus. Nullam ac dui non dictum. </p>",
    BackgroundColor: "",
    ComponentBackgroundColor: "",
    HeadingLevel: "",
    MainImageSrc: Image,
    MainMdImageSrc: "",
    MainSmImageSrc: "",
    MediaAlt: "Sample Image",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    CTATitle: "Learn More",
    CTALink: "https://www.google.com",
    CTAStyle: "",
    CTALayout: "",
  },

  render: (args) => {
    const [bgKey, setBgKey] = useState(0);
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    // Force re-render when background colors change
    useEffect(() => {
      setBgKey((prevKey) => prevKey + 1);
    }, [args.BackgroundColor, args.ComponentBackgroundColor]);

    const backendData: ImageParallaxData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      ctaTitle: args.CTATitle,
      ctaLink: args.CTALink,
      overrideActionStyle: args.CTAStyle,
      mainImage: args.MainImageSrc,
      mainMdImage: args.MainMdImageSrc,
      mainSmImage: args.MainSmImageSrc,
      backgroundColor: args.BackgroundColor,
      alt: args.MediaAlt,
      focusXDesktop: args.FocusXDesktop,
      focusYDesktop: args.FocusYDesktop,
      focusXTablet: args.FocusXTablet,
      focusYTablet: args.FocusYTablet,
      focusXMobile: args.FocusXMobile,
      focusYMobile: args.FocusYMobile,
      mediaSize: args.MediaSize,
      ctaLayout: args.CTALayout,
    };

    return (
      <div className="imageparallaxtextblock">
        <ImageParallaxTextBlock
          {...aosAttributes}
          key={`${refreshKey}-parallax-${bgKey}`}
          params={{
            backgroundColorVariant: `{"Value":{"value":"${args.ComponentBackgroundColor}"}}`,
            headingSize: `{"Value":{"value":"${args.HeadingLevel}"}}`,
            animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
            animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
            animationDuration: args.AnimationDuration,
            animationEnabled: args.AnimationEnabled ? "1" : "0",
          }}
          fields={createParallaxStructure(backendData)}
        />
      </div>
    );
  },
};
