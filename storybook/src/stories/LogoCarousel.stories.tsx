import { Meta, StoryObj } from "@storybook/react";
import { Small4x, Small6x, XtraSmall8x, OffsetOuter } from "@/components/layout/LogoCarousel/LogoCarousel";
import { CarouselProps } from "@/components/layout/LogoCarousel/LogoCarousel.types";
import { GLOBAL_BACKGROUND_COLOR_OPTIONS } from "@storybook-options";
import { useState, useEffect } from "react";
const logo1 = "/images/LogoCarousel/Visa.svg";
const logo2 = "/images/LogoCarousel/Mastercardmastercard.svg";
const logo3 = "/images/LogoCarousel/UnionPayunionpay.svg";
const logo4 = "/images/LogoCarousel/JCBjcb.svg";
const logo5 = "/images/LogoCarousel/american-express.svg";
const logo6 = "/images/LogoCarousel/applepay.svg";
const logo7 = "/images/LogoCarousel/circle.svg";
const logo8 = "/images/LogoCarousel/girocard.svg";
const logo9 = "/images/LogoCarousel/gpay.svg";
const logo10 = "/images/LogoCarousel/stripe.svg";
const logo11 = "/images/LogoCarousel/discover.svg"; 

interface LogoCarouselStoryArgs {
  BackgroundColorVariant: string;
  ImageWidth: string;
  ImageHeight: string;
  VariableWidth: boolean;
  Loop: boolean;
  Logo1Url: string;
  Logo2Url: string;
  Logo3Url: string;
  Logo4Url: string;
  Logo5Url: string;
  Logo6Url: string;
  Logo7Url: string;
  Logo8Url: string;
  Logo9Url: string;
  Logo10Url: string;
  Logo11Url: string;  
}

const createCarouselStructure = (args: LogoCarouselStoryArgs): CarouselProps["fields"] => {
  const logoUrls = [
    args.Logo1Url,
    args.Logo2Url,
    args.Logo3Url,
    args.Logo4Url,
    args.Logo5Url,
    args.Logo6Url,
    args.Logo7Url,
    args.Logo8Url,
    args.Logo9Url,
    args.Logo10Url,
    args.Logo11Url,
  ].filter(url => url !== "");

  return {
    data: {
      item: {
        children: {
          results: logoUrls.map((url, index) => ({
            id: `img-${index + 1}`,
            Image: {
              jsonValue: {
                value: {
                  src: url.trim(),
                  alt: `Logo ${index + 1}`,
                  height: args.ImageHeight,
                  width: args.ImageWidth,
                },
              },
              src: url.trim(),
              alt: `Logo ${index + 1}`,
              height: args.ImageHeight,
              width: args.ImageWidth,
            },
          })),
        },
      },
    },
  };
};

const meta: Meta<LogoCarouselStoryArgs> = {
  title: "Components/LogoCarousel",
  argTypes: {
    BackgroundColorVariant: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
      description: "Background color of the carousel"
    },
    Logo1Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 1"
    },
    Logo2Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 2"
    },
    Logo3Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 3"
    },
    Logo4Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 4"
    },
    Logo5Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 5"
    },
    Logo6Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 6"
    },
    Logo7Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 7"
    },
    Logo8Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 8"
    },
    Logo9Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 9"
    },
    Logo10Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 10"
    },
    Logo11Url: {
      control: "text",
      table: { category: "Logos" },
      description: "URL for Logo 11"
    },
    ImageWidth: {
      control: "text",
      table: { category: "Media" },
      description: "Width of logo images in pixels"
    },
    ImageHeight: {
      control: "text",
      table: { category: "Media" },
      description: "Height of logo images in pixels"
    },
    VariableWidth: {
      control: "boolean",
      table: { category: "Layout" },
      description: "Enable variable width slides"
    },
    Loop: {
      control: "boolean",
      table: { category: "Behavior" },
      description: "Enable looping (infinite scroll)"
    }
  },
};

export default meta;

type Story = StoryObj<LogoCarouselStoryArgs>;

const defaultArgs: LogoCarouselStoryArgs = {
  BackgroundColorVariant: "",
  Logo1Url: logo1,
  Logo2Url: logo2,
  Logo3Url: logo3,
  Logo4Url: logo4,
  Logo5Url: logo5,
  Logo6Url: logo6,
  Logo7Url: logo7,
  Logo8Url: logo8,
  Logo9Url: logo9,
  Logo10Url: logo10,
  Logo11Url: logo11,
  ImageWidth: "200",
  ImageHeight: "104",
  VariableWidth: false,
  Loop: true
};

const createStoryRender = (Component: typeof Small4x) => {
  return (args: LogoCarouselStoryArgs) => {
    const fields = createCarouselStructure(args);
    const [key, setKey] = useState(0);

    useEffect(() => {
      setKey(prev => prev + 1);
    }, [
      args.BackgroundColorVariant,
      args.Logo1Url,
      args.Logo2Url,
      args.Logo3Url,
      args.Logo4Url,
      args.Logo5Url,
      args.Logo6Url,
      args.Logo7Url,
      args.Logo8Url,
      args.Logo9Url,
      args.Logo10Url,
      args.Logo11Url,
      args.ImageWidth,
      args.ImageHeight,
      args.VariableWidth
    ]);

    const params: CarouselProps["params"] = {
      backgroundColorVariant: JSON.stringify({ Value: { value: args.BackgroundColorVariant } }),
      VariableWidth: JSON.stringify(args.VariableWidth),
      Loop: args.Loop
    };

    return (
      <Component
        key={key}
        fields={fields}
        params={params}
      />
    );
  };
};

export const Small4xCarousel: Story = {
  args: defaultArgs,
  render: createStoryRender(Small4x)
};

export const Small6xCarousel: Story = {
  args: defaultArgs,
  render: createStoryRender(Small6x)
};

export const XtraSmall8xCarousel: Story = {
  args: defaultArgs,
  render: createStoryRender(XtraSmall8x)
};

export const OffsetOuterCarousel: Story = {
  args: defaultArgs,
  render: createStoryRender(OffsetOuter)
};
