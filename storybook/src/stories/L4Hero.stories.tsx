import { Meta, StoryObj } from "@storybook/react";
import L4Hero from "@components/layout/Hero/L4Hero";

import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
} from "@storybook-options";

interface HeroData {
  title: string;
  tag: string;
  ctas: Array<{
    ctaTitle: string;
    ctaLink: string;
    overrideActionStyle: string;
  }>;
}

const createHeroStructure = (data: HeroData) => ({
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  ctasParent: {
    results: [
      {
        ctas: {
          results: data.ctas.map((cta) => ({
            ctaTitle: {
              jsonValue: {
                value: cta.ctaTitle,
              },
            },
            ctaLink: {
              jsonValue: {
                value: {
                  href: cta.ctaLink,
                  text: cta.ctaTitle,
                  linktype: "internal",
                  title: cta.ctaTitle,
                },
              },
            },
            overrideActionStyle: {
              targetItem: {
                value: {
                  jsonValue: {
                    value: cta.overrideActionStyle,
                  },
                },
              },
            },
          })),
        },
      },
    ],
  },
});

const meta: Meta = {
  title: "Components/L4 Hero",
  argTypes: {
    Title: { control: "text", table: { category: "Hero" } },
    Tag: { control: "text", table: { category: "Hero" } },
    ...["CTA 1", "CTA 2", "CTA 3"].reduce<
      Record<
        string,
        {
          control: string | { type: string };
          options?: string[];
          table: { category: string };
        }
      >
    >((acc, label) => {
      acc[`${label} Title`] = {
        control: "text",
        table: { category: "CTA" },
      };
      acc[`${label} Link`] = {
        control: "text",
        table: { category: "CTA" },
      };
      acc[`${label} Style`] = {
        control: "select",
        options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS, // or your own styles
        table: { category: "CTA" },
      };
      return acc;
    }, {}),
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    HeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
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
  },
};

export default meta;

type Story = StoryObj;

export const DefaultL4Hero: Story = {
  args: {
    Title: "Empower Your Business with Cutting-Edge Solutions",
    Tag: "Innovative strategies for the modern world",
    "CTA 1 Title": "Button 1",
    "CTA 1 Link": "https://www.google.com",
    "CTA 1 Style": "",
    "CTA 2 Title": "Button 2",
    "CTA 2 Link": "https://www.google.com",
    "CTA 2 Style": "",
    "CTA 3 Title": "Button 3",
    "CTA 3 Link": "https://www.google.com",
    "CTA 3 Style": "",
    BackgroundColor: "",
    HeadingLevel:"",
    TitleFontSize:"",
    TagFontSize:"",
  },

  render: (args: StoryArgs) => {
    const heroData: HeroData = {
      title: args.Title,
      tag: args.Tag,
      ctas: [
        {
          ctaTitle: args["CTA 1 Title"],
          ctaLink: args["CTA 1 Link"],
          overrideActionStyle: args["CTA 1 Style"],
        },
        {
          ctaTitle: args["CTA 2 Title"],
          ctaLink: args["CTA 2 Link"],
          overrideActionStyle: args["CTA 2 Style"],
        },
        {
          ctaTitle: args["CTA 3 Title"],
          ctaLink: args["CTA 3 Link"],
          overrideActionStyle: args["CTA 3 Style"],
        },
      ],
    };

    return (
      <L4Hero
        fields={{
          componentName: "L4 Hero",
          data: {
            item: createHeroStructure(heroData),
          },
        }}
        params={{
          backgroundColorVariant: `{"Value":{"value":"${args.BackgroundColor}"}}`,
          titleFontSize: JSON.stringify({
            Value: { value: args.TitleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.TagFontSize },
          }),
          titleHeadingLevel: `{"Value":{"value":"${args.HeadingLevel}"}}`,
        }}
      />
    );
  },
};
