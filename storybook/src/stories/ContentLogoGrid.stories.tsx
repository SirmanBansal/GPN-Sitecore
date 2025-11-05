import type { Meta, StoryObj } from "@storybook/react";
import { Default as ContentLogoGrid } from "@/components/layout/ContentLogoGrid/ContentLogoGrid";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_ANIMATION_ENABLED_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@storybook-utils/aosHelper";

// Replace the single logoPath with an array of the first 10 logos
const logoPaths = [
  "/images/logos/payment-method-72x48amazon.svg",
  "/images/logos/payment-method-72x48american-express.svg",
  "/images/logos/payment-method-72x48applepay.svg",
  "/images/logos/payment-method-72x48blue-circle.svg",
  "/images/logos/payment-method-72x48discover.svg",
  "/images/logos/payment-method-72x48ec.svg",
  "/images/logos/payment-method-72x48girocard.svg",
  "/images/logos/payment-method-72x48JCB.svg",
  "/images/logos/payment-method-72x48maestro.svg",
  "/images/logos/payment-method-72x48master-card.svg",
];

interface LogoGridData {
  title: string;
  details: string;
  ctaTitle: string;
  ctaHref: string;
  overrideActionStyle: string;
  backgroundColorVariant: string;
  titleHeadingLevel: string;
  titleFontSize: string;
  descriptionFontSize: string;
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: string;
  logoPaths: string[];
}

interface StoryArgs {
  Title: string;
  Details: string;
  CtaTitle: string;
  CtaHref: string;
  OverrideActionStyle: string;
  BackgroundColor: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  DescriptionFontSize: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: string;
  LogoPaths: string[];
}

const createLogoGridStructure = (data: LogoGridData) => ({
  title: {
    jsonValue: {
      value: data.title,
    },
  },
  details: {
    jsonValue: {
      value: data.details,
    },
  },
  ctaTitle: data.ctaTitle,
  ctaLink: {
    jsonValue: {
      value: {
        text: data.ctaTitle,
        href: data.ctaHref,
        class: "",
        id: "{00000000-0000-0000-0000-000000000000}",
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
  logos: {
    results: data.logoPaths.map((path, index) => ({
      id: String(Math.random()),
      image: {
        jsonValue: {
          value: {
            src: path,
            alt: `Logo ${index + 1}`,
          },
        },
        src: path,
      },
    })),
  },
  backgroundColorVariant: {
    targetItem: {
      value: {
        jsonValue: { value: data.backgroundColorVariant },
      },
    },
  },
  titleHeadingLevel: {
    jsonValue: { value: data.titleHeadingLevel },
  },
  titleFontSize: {
    jsonValue: { value: data.titleFontSize },
  },
  descriptionFontSize: {
    jsonValue: { value: data.descriptionFontSize },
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
});

const meta: Meta<StoryArgs> = {
  title: "Components/ContentLogoGrid",
  argTypes: {
    Title: {
      name: "Title Text",
      control: "text",
      table: { category: "Content" },
    },
    Details: {
      name: "Description Text",
      control: "text",
      table: { category: "Content" },
    },
    CtaTitle: {
      name: "Button Text",
      control: "text",
      table: { category: "Content" },
    },
    CtaHref: {
      name: "Button Link",
      control: "text",
      table: { category: "Content" },
    },
    OverrideActionStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Content" },
    },
    BackgroundColor: {
      name: "Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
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
    DescriptionFontSize: {
      name: "Description Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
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
      description: "Enter duration in milliseconds (e.g. 1000, 2000, etc)",
      table: { category: "Animation" },
    },
    AnimationEnabled: {
      name: "Animation Enabled",
      control: "select",
      options: GLOBAL_ANIMATION_ENABLED_OPTIONS,
      table: { category: "Animation" },
    },
    LogoPaths: {
      name: "Logo Paths",
      control: "object",
      description: "Array of paths to logo images",
      table: { category: "Logos" },
      defaultValue: logoPaths,
    },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Default: Story = {
  args: {
    Title: "The quick brown fox jumps over",
    Details: "The quick brown fox jumps over the lazy dog",
    CtaTitle: "Contact Us",
    CtaHref: "/contact",
    OverrideActionStyle: "",
    BackgroundColor: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    DescriptionFontSize: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: "On",
    LogoPaths: logoPaths,
  },

  render: (args: StoryArgs) => {
    // Use our custom AOS animation hook to handle all AOS-related logic
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    const backendData: LogoGridData = {
      title: args.Title,
      details: args.Details,
      ctaTitle: args.CtaTitle,
      ctaHref: args.CtaHref,
      overrideActionStyle: args.OverrideActionStyle,
      backgroundColorVariant: args.BackgroundColor,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      descriptionFontSize: args.DescriptionFontSize,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
      logoPaths: args.LogoPaths,
    };

    return (
      <ContentLogoGrid
        key={refreshKey}
        {...aosAttributes}
        params={{
          titleHeadingLevel: JSON.stringify({
            Value: { value: backendData.titleHeadingLevel },
          }),
          backgroundColorVariant: JSON.stringify({
            Value: { value: backendData.backgroundColorVariant },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: backendData.titleFontSize },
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
          animationEnabled: args.AnimationEnabled === "On" ? "1" : "0",
        }}
        fields={{
          componentName: "ContentLogoGrid",
          pageEditing: false,
          data: {
            item: createLogoGridStructure(backendData),
          },
        }}
      />
    );
  },
};
