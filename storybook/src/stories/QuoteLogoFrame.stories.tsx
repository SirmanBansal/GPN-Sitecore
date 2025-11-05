import { Meta, StoryObj } from "@storybook/react";
import QuoteLogoFrameCard from "components/layout/QuoteLogoFrame/QuoteLogoFrame.tsx";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const quoteLogos = "/images/QuoteCardImages/quotelogo.png";

interface ImageData {
  quote: string;
  quoteAuthor: string;
  quoteAuthorTag: string;
  quoteLogoSrc: string;
  quoteLogoAlt: string;
}

const createItemStructure = (data: ImageData) => ({
  quote: { jsonValue: { value: data.quote } },
  quoteAuthor: { jsonValue: { value: data.quoteAuthor } },
  quoteAuthorTag: { jsonValue: { value: data.quoteAuthorTag } },
  quoteLogo: {
    src: data.quoteLogoSrc,
    jsonValue: {
      value: {
        src: data.quoteLogoSrc,
        alt: data.quoteLogoAlt,
      },
    },
  },
});

const meta: Meta = {
  title: "Components/QuoteLogoFrameCard",
  component: QuoteLogoFrameCard,
  argTypes: {
    Quote: { control: "text", table: { category: "Content" } },
    QuoteAuthor: { control: "text", table: { category: "Content" } },
    QuoteAuthorTag: { control: "text", table: { category: "Content" } },

    QuoteLogoSrc: { control: "text", table: { category: "Image" } },
    QuoteLogoAlt: {
      control: "text",
      table: { category: "Image" },
    },
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Background Color" },
    },
    ForegroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Foreground Color" },
    },
    titleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    tagFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    descriptionFontSize: {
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
      control: "boolean",
      table: { category: "Animation" },
    },
    rendering: { table: { disable: true }, control: { disable: true } },
    params: { table: { disable: true }, control: { disable: true } },
    fields: { table: { disable: true }, control: { disable: true } },
  },
};

export default meta;

type Story = StoryObj;

export const DynamicQuoteLogoFrame: Story = {
  args: {
    Quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    QuoteAuthor: "Firstname Lastnamek",
    QuoteAuthorTag: "Full Company Title, Company",
    BackgroundColor: "",
    ForegroundColor: "",
    titleFontSize: "",
    tagFontSize: "",
    descriptionFontSize: "",
    QuoteLogoSrc: quoteLogos,
    QuoteLogoAlt: "Image",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
  },

  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );
    const backendData: ImageData = {
      quote: args.Quote,
      quoteAuthor: args.QuoteAuthor,
      quoteAuthorTag: args.QuoteAuthorTag,
      quoteLogoSrc: args.QuoteLogoSrc,
      quoteLogoAlt: args.QuoteLogoAlt,
    };

    return (
      <QuoteLogoFrameCard
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
          foregroundColorVariant: JSON.stringify({
            Value: { value: args.ForegroundColor },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: args.titleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.tagFontSize },
          }),
          descriptionFontSize: JSON.stringify({
            Value: { value: args.descriptionFontSize },
          }),
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        fields={{
          data: {
            item: createItemStructure(backendData),
          },
        }}
      />
    );
  },
};

QuoteLogoFrameCard.displayName = "QuoteLogoFrame";
