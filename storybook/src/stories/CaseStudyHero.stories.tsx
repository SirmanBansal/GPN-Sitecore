import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import { Default as CaseStudyHero } from "@components/layout/CaseStudyHero/CaseStudyHero";
import { CaseStudyHeroProps } from "@components/layout/CaseStudyHero/CaseStudyHero.types";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
} from "@storybook-options";
const caseStudyImage = "/images/CaseStudyHero/caseSectionMain.png";
const caseStudyLogo = "/images/CaseStudyHero/logoCaseStudy.svg";

export default {
  title: "Components/CaseStudyHero",
  component: CaseStudyHero,
  argTypes: {
    title: { control: "text", name: "Case Study Title" },
    details: { control: "text", name: "Case Study Details" },
    ctaTitle: { control: "text", name: "CTA Title" },
    ctaText: { control: "text", name: "CTA Text" },
    ctaHref: { control: "text", name: "CTA Link" },
    overrideActionStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
    },
    backgroundColorVariant: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
    },
    titleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    descriptionFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    params: { table: { disable: true }, control: { disable: true } },
    fields: { table: { disable: true }, control: { disable: true } },
    logoWidth: {
      control: "text",
      name: "Logo Width",
      table: { category: "Logo Dimensions" },
    },
    logoHeight: {
      control: "text",
      name: "Logo Height",
      table: { category: "Logo Dimensions" },
    },
    titleHeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      name: "Title Heading Level",
      table: { category: "Typography" },
    },
    logoAltText: {
      control: "text",
      name: "Logo Alt Text",
      description: "Alternative text for the logo image",
      table: { category: "Accessibility" },
    },
    mainImageAltText: {
      control: "text",
      name: "Main Image Alt Text",
      description: "Alternative text for the main image",
      table: { category: "Accessibility" },
    },
  },
} as Meta<typeof CaseStudyHero>;

const Template: StoryFn<typeof CaseStudyHero> = (args) => {
  const formattedArgs: CaseStudyHeroProps = {
    params: {
      backgroundColorVariant: JSON.stringify({
        Value: { value: args.backgroundColorVariant },
      }),
      titleFontSize: JSON.stringify({
        Value: { value: args.titleFontSize },
      }),
      descriptionFontSize: JSON.stringify({
        Value: { value: args.descriptionFontSize },
      }),
      titleHeadingLevel: JSON.stringify({
        Value: { value: args.titleHeadingLevel },
      }),
    },
    fields: {
      data: {
        item: {
          title: { jsonValue: { value: args.title } },
          details: { jsonValue: { value: args.details } },
          ctaTitle: { jsonValue: { value: args.ctaTitle } },
          ctaLink: {
            jsonValue: {
              value: {
                text: args.ctaText,
                href: args.ctaHref,
                class: "",
                id: "",
                querystring: "",
                anchor: "",
                target: "",
                title: args.ctaTitle,
                linktype: "internal",
              },
            },
          },
          overrideActionStyle: {
            targetItem: {
              value: {
                jsonValue: {
                  value: args.overrideActionStyle,
                },
              },
            },
          },
          logo: {
            jsonValue: {
              value: {
                src: args.logo,
                alt: args.logoAltText,
                width: args.logoWidth,
                height: args.logoHeight,
              },
            },
            src: args.logo,
            alt: args.logoAltText,
            width: args.logoWidth,
            height: args.logoHeight,
          },
          mainImage: {
            jsonValue: {
              value: {
                src: args.mainImage,
                alt: args.mainImageAltText,
              },
            },
            src: args.mainImage,
            alt: args.mainImageAltText,
          },
          mainMdImage: {
            jsonValue: {
              value: {
                src: args.mainMdImage,
                alt: "",
              },
            },
            src: args.mainMdImage,
            alt: "",
          },
          mainSmImage: {
            jsonValue: {
              value: {
                src: args.mainSmImage,
                alt: "",
              },
            },
            src: args.mainSmImage,
            alt: "",
          },
        },
      },
    },
  };
  return <CaseStudyHero {...formattedArgs} />;
};

export const Default = Template.bind({});
Default.args = {
  title: "Case Study: Transforming Business Operations",
  details: `<p>In recent years, the quick service restaurant industry had become increasingly competitive with customer demands for convenience and speed of service adding even more pressure. That's why Pizzaville, with more than 75 locations across Southern Ontario, teamed up with Global Payments to create new online and portable options for their customers to order and pay – in advance, in-store or at the door. Not only did Pizzaville outpace their competition, they solidified their reputation as a company that meets the needs of their customers. It's innovation that delivers. And it's fueled by expertise, adaptability and market-leading technology.</p>`,
  ctaTitle: "Learn More",
  ctaText: "Learn More",
  ctaHref: "https://example.com",
  backgroundColorVariant: "",
  titleFontSize: "",
  descriptionFontSize: "",
  overrideActionStyle: "",
  logo: caseStudyLogo,
  logoWidth: "211",
  logoHeight: "31",
  mainImage: caseStudyImage,
  mainMdImage: "",
  mainSmImage: "",
  titleHeadingLevel: "",
  logoAltText: "",
  mainImageAltText: "",
};
