import { Meta, StoryObj } from "@storybook/react";
import CaseStudy from "components/layout/CaseStudy/CaseStudy.tsx";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  CaseStudyLogoImageVariant,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const logoImage = "/images/CaseStudy/LogoImage.svg";
const MainImage = "/images/CaseStudy/CaseStudyMainImage.png";

interface ImageData {
  logosrc: string;
  logoalt: string;
  title: string;
  tag: string;
  ctaTitle: string;
  ctaLink: string;
  overrideActionStyle: string;
  mainImage: string;
  altMainImage: string;
  mainMdImage: string;
  mainSmImage: string;
}

const createItemStructure = (data: ImageData) => ({
  logo: {
    src: data.logosrc,
    jsonValue: {
      value: {
        src: data.logosrc,
        alt: data.logoalt,
      },
    },
  },
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  ctaTitle: { jsonValue: { value: data.ctaTitle } },
  ctaLink: {
    jsonValue: { value: { href: data.ctaLink } },
  },
  overrideActionStyle: {
    targetItem: {
      value: {
        jsonValue: { value: data.overrideActionStyle },
      },
    },
  },
  mainImage: {
    src: data.mainImage,
    jsonValue: {
      value: {
        src: data.mainImage,
        alt: data.altMainImage,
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
});

const meta: Meta = {
  title: "Components/CaseStudy",
  component: CaseStudy,
  argTypes: {
    Title: { control: "text", table: { category: "Content" } },
    Tag: { control: "text", table: { category: "Content" } },

    CTATitle: { control: "text", table: { category: "CTA" } },
    CTALink: { control: "text", table: { category: "CTA" } },

    LogoSrc: { control: "text", table: { category: "Logo Image" } },
    AltLogo: { control: "text", table: { category: "Logo Image" } },

    MainImageSrc: { control: "text", table: { category: "Image" } },
    AltMainImage: { control: "text", table: { category: "Image" } },
    MainMdImageSrc: { control: "text", table: { category: "Image" } },
    MainSmImageSrc: { control: "text", table: { category: "Image" } },

    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Background Color" },
    },
    ContentColumnBackGroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Background Color" },
    },
    TitleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TagFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    ImageVariant: {
      control: "select",
      options: CaseStudyLogoImageVariant,
      table: { category: "Logo Image" },
    },

    CTAStyleType: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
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
    params: { table: { disable: true }, control: { disable: true } },
    fields: { table: { disable: true }, control: { disable: true } },
  },
};

export default meta;

type Story = StoryObj;

export const DynamicCaseStudy: Story = {
  args: {
    Title: "Cross-country financial aid. In under 40 days.",
    Tag: "How do you spread financial aid to thousands of people without bank accounts? When Carrefour Brasil needed to deliver—fast—they came to us. ",
    CTATitle: "Get the full story",
    BackgroundColor: "",
    ContentColumnBackGroundColor: "",
    TitleFontSize: "",
    TagFontSize: "",
    LogoSrc: logoImage,
    MainImageSrc: MainImage,
    ImageVariant: "",
    CTALink: "https://www.google.com",
    CTAStyleType: "",
    AltLogo: "Logo",
    AltMainImage: "MainImage",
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
      logosrc: args.LogoSrc,
      logoalt: args.AltLogo,
      title: args.Title,
      tag: args.Tag,
      ctaTitle: args.CTATitle,
      ctaLink: args.CTALink,
      overrideActionStyle: args.CTAStyleType,
      mainImage: args.MainImageSrc,
      altMainImage: args.AltMainImage,
      mainMdImage: args.MainMdImageSrc,
      mainSmImage: args.MainSmImageSrc,
    };

    return (
      <CaseStudy
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
          foreGroundColorVariant: JSON.stringify({
            Value: {
              value: args.ContentColumnBackGroundColor
                ? `bg-${args.ContentColumnBackGroundColor}`
                : undefined,
            },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: args.TitleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.TagFontSize },
          }),
          imageVariant: JSON.stringify({
            Value: { value: args.ImageVariant },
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

CaseStudy.displayName = "Default";
