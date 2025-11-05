import { Meta, StoryObj } from "@storybook/react";
import { Default } from "@components/layout/Testimonials/QuoteImage/QuoteImage";
import { useState, useEffect } from "react";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_LAYOUT_OPTIONS,
  GLOBAL_QUOTE_MARKS_COLOR_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";
import LottieAnimationData from "./assets/LottieAnimationTest.json";

const mainImage = "/images/QuoteImages/mainimage.png";
const quoteLogo = "/images/QuoteCardImages/quotelogo.png";

interface ImageData {
  quote: string;
  quoteAuthor: string;
  quoteAuthorTag: string;
  backgroundColor: string;
  quoteMarksColor: string;
  mainImageSrc: string;
  mainImageAlt: string;
  mainImageWidth: string;
  mainImageHeight: string;
  quoteLogoSrc: string;
  quoteLogoAlt: string;
  quoteLogoWidth: string;
  quoteLogoHeight: string;
  mainVideoHref: string;
  layoutOption: string;
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: boolean;
  lottieJsonData: string;
}

const createImageStructure = (data: ImageData) => ({
  quote: { jsonValue: { value: data.quote } },
  quoteAuthor: { jsonValue: { value: data.quoteAuthor } },
  quoteAuthorTag: { jsonValue: { value: data.quoteAuthorTag } },
  mainImage: {
    jsonValue: {
      value: {
        src: data.mainImageSrc,
        alt: data.mainImageAlt,
        width: data.mainImageWidth,
        height: data.mainImageHeight,
      },
    },
    src: data.mainImageSrc,
    alt: data.mainImageAlt,
  },
  quoteLogo: {
    jsonValue: {
      value: {
        src: data.quoteLogoSrc,
        alt: data.quoteLogoAlt,
        width: data.quoteLogoWidth,
        height: data.quoteLogoHeight,
      },
    },
    src: data.quoteLogoSrc,
    alt: data.quoteLogoAlt,
  },
  mainVideo: {
    jsonValue: {
      value: {
        href: data.mainVideoHref,
      },
    },
  },
  backgroundColorVariant: {
    targetItem: {
      value: {
        jsonValue: { value: data.backgroundColor },
      },
    },
  },
  quoteMarksColorVariant: {
    targetItem: {
      value: {
        jsonValue: { value: data.quoteMarksColor },
      },
    },
  },
  layoutOption: {
    jsonValue: { value: data.layoutOption },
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
  lottieJsonData: {
    jsonValue: {
      value: data.lottieJsonData,
    },
  },
});

interface StoryArgs {
  Quote: string;
  QuoteAuthor: string;
  QuoteAuthorTag: string;
  BackgroundColor: string;
  QuoteMarksColor: string;
  MainImageSrc: string;
  MainImageAlt: string;
  MainImageWidth: string;
  MainImageHeight: string;
  QuoteLogoSrc: string;
  QuoteLogoAlt: string;
  QuoteLogoWidth: string;
  QuoteLogoHeight: string;
  MainVideoHref: string;
  LayoutOption: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
  LottieJsonData: string; // Add this field
}

const meta: Meta<StoryArgs> = {
  title: "Components/QuoteImage",
  component: Default,
  argTypes: {
    Quote: { control: "text", table: { category: "Quote" } },
    QuoteAuthor: { control: "text", table: { category: "Quote" } },
    QuoteAuthorTag: { control: "text", table: { category: "Quote" } },
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Quote" },
    },
    QuoteMarksColor: {
      control: "select",
      options: GLOBAL_QUOTE_MARKS_COLOR_OPTIONS,
      table: { category: "Quote" },
    },
    MainImageSrc: { control: "text", table: { category: "Media" } },
    MainImageAlt: { control: "text", table: { category: "Media" } },
    MainImageWidth: { control: "text", table: { category: "Media" } },
    MainImageHeight: { control: "text", table: { category: "Media" } },
    MainVideoHref: { control: "text", table: { category: "Media" } },
    LayoutOption: {
      name: "Layout Option",
      control: "select",
      options: GLOBAL_LAYOUT_OPTIONS,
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
      description: "Enter duration in milliseconds (e.g. 1000, 2000, etc)",
      table: { category: "Animation" },
    },
    AnimationEnabled: {
      name: "Animation Enabled",
      control: "boolean",
      table: { category: "Animation" },
    },
    QuoteLogoSrc: {
      control: "text",
      table: { category: "Logo" },
      name: "Quote Logo Source",
      description: "URL for the quote logo image",
    },
    QuoteLogoAlt: {
      control: "text",
      table: { category: "Logo" },
      name: "Quote Logo Alt Text",
      description: "Alternative text for the quote logo",
    },
    QuoteLogoWidth: {
      control: "text",
      table: { category: "Logo" },
      name: "Quote Logo Width",
      description: "Width of the quote logo",
    },
    QuoteLogoHeight: {
      control: "text",
      table: { category: "Logo" },
      name: "Quote Logo Height",
      description: "Height of the quote logo",
    },
    LottieJsonData: {
      name: "Lottie JSON Data",
      control: "text",
      description: "Enter Lottie animation JSON data",
      table: { category: "Animation" },
    },
    params: { table: { disable: true }, control: { disable: true } },
    fields: { table: { disable: true }, control: { disable: true } },
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const DynamicQuoteImage: Story = {
  args: {
    Quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    QuoteAuthor: "Firstname Lastname",
    QuoteAuthorTag: "Full Company Title, Company",
    BackgroundColor: "",
    QuoteMarksColor: "",
    MainImageSrc: mainImage,
    MainImageAlt: "Main image description",
    MainImageWidth: "",
    MainImageHeight: "",
    MainVideoHref: "",
    QuoteLogoSrc: quoteLogo,
    QuoteLogoAlt: "Quote logo description",
    QuoteLogoWidth: "",
    QuoteLogoHeight: "",
    LayoutOption: "",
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

    const [bgKey, setBgKey] = useState(0);
    useEffect(() => {
      setBgKey((prevKey) => prevKey + 1);
    }, [args.BackgroundColor]);

    const backendData: ImageData = {
      quote: args.Quote,
      quoteAuthor: args.QuoteAuthor,
      quoteAuthorTag: args.QuoteAuthorTag,
      backgroundColor: args.BackgroundColor,
      quoteMarksColor: args.QuoteMarksColor,
      mainImageSrc: args.MainImageSrc,
      mainImageAlt: args.MainImageAlt,
      mainImageWidth: args.MainImageWidth,
      mainImageHeight: args.MainImageHeight,
      mainVideoHref: args.MainVideoHref,
      quoteLogoSrc: args.QuoteLogoSrc,
      quoteLogoAlt: args.QuoteLogoAlt,
      quoteLogoWidth: args.QuoteLogoWidth,
      quoteLogoHeight: args.QuoteLogoHeight,
      layoutOption: args.LayoutOption,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
      lottieJsonData: args.LottieJsonData,
    };

    return (
      <Default
        key={`${refreshKey}-${args.LayoutOption}-bg${bgKey}`}
        {...aosAttributes}
        params={{
          backgroundColorVariant: `{"Value":{"value":"${args.BackgroundColor}"}}`,
          quoteMarksColorVariant: `{"Value":{"value":"${args.QuoteMarksColor}"}}`,
          Styles: args.LayoutOption,
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        fields={{
          data: {
            item: createImageStructure(backendData),
          },
        }}
      />
    );
  },
};

export const QuoteImageLottie: Story = {
  ...DynamicQuoteImage,
  args: {
    ...DynamicQuoteImage.args,
    LottieJsonData: JSON.stringify(LottieAnimationData), // Add this line
  },
};
Default.displayName = "QuoteImage";
