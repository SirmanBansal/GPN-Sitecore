import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import Accordion from "@components/layout/Accordion/Accordion";
import { AccordionProps } from "@components/layout/Accordion/Accordion.types";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
} from "@storybook-options";

interface StoryArgs {
  title: string;
  trayHeading1: string;
  trayContent1: string;
  trayHeading2: string;
  trayContent2: string;
  Background: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  CanOpenMultiple: boolean;
  ExpandedByDefault: boolean;
  ExpandOnHover: boolean;
  enableFAQSchema: boolean;
}

export default {
  title: "Components/Accordion",
  component: Accordion,
  argTypes: {
    title: { control: "text", name: "Accordion Title" },
    trayHeading1: { control: "text", name: "Item 1 Heading" },
    trayContent1: { control: "text", name: "Item 1 Content" },
    trayHeading2: { control: "text", name: "Item 2 Heading" },
    trayContent2: { control: "text", name: "Item 2 Content" },
    Background: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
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
    CanOpenMultiple: {
      name: "Can Open Multiple",
      control: "boolean",
      description: "Allow multiple accordion items to be open at once",
      table: { category: "Accordion Behavior" },
    },
    ExpandedByDefault: {
      name: "Expanded By Default",
      control: "boolean",
      description: "Expand the first accordion item by default",
      table: { category: "Accordion Behavior" },
    },
    ExpandOnHover: {
      name: "Expand On Hover",
      control: "boolean",
      description: "Expand accordion items when hovering over them",
      table: { category: "Accordion Behavior" },
    },
    enableFAQSchema: {
      name: "Enable FAQ Schema",
      control: "boolean",
      description: "Add structured data for SEO (FAQ schema)",
      table: { category: "SEO" },
    },
    params: { table: { disable: true } },
    fields: { table: { disable: true } },
  },
} as Meta<typeof Accordion>;

const Template: StoryFn<typeof Accordion> = (args: StoryArgs) => {
  const formattedArgs: AccordionProps = {
    params: {
      backgroundColorVariant: `{"Value":{"value":"${args.Background}"}}`,
      titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
      titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
      CanOpenMultiple: args.CanOpenMultiple ? "1" : "0",
      ExpandedByDefault: args.ExpandedByDefault ? "1" : "0",
      ExpandOnHover: args.ExpandOnHover ? "1" : "0",
      enableFAQSchema: args.enableFAQSchema ? "1" : "0",
    },
    fields: {
      data: {
        item: {
          title: { jsonValue: { value: args.title } },
          enableFAQSchema: { jsonValue: { value: args.enableFAQSchema } },
          accordionItems: {
            results: [
              {
                trayHeading: { jsonValue: { value: args.trayHeading1 } },
                trayContent: { jsonValue: { value: args.trayContent1 } },
              },
              {
                trayHeading: { jsonValue: { value: args.trayHeading2 } },
                trayContent: { jsonValue: { value: args.trayContent2 } },
              },
            ],
          },
        },
      },
    },
  };

  return <Accordion key={`${args.Background}`} {...formattedArgs} />;
};

export const Default = Template.bind({});
Default.args = {
  title: "Frequently Asked Questions",
  trayHeading1:
    "How do I become a professional organization partner, and what is the sign-up process?",
  trayContent1:
    "We are excited to partner with you and recognize that all professional organizations vary. For this reason, we have established a dedicated Business Development team, and they're ready to discuss partnership opportunities and guide you through every step of the sign-up process. <br/><br/>Contact us at Bizdev@e-hps.com.",
  trayHeading2: "Will members get special offers, pricing or discounts?",
  trayContent2:
    "One solution, discount or offer doesn't fit all, which is why we collaborate with our partners to find the best suited products and promotions for their members.",
  Background: "",
  TitleHeadingLevel: "",
  TitleFontSize: "",
  CanOpenMultiple: true,
  ExpandedByDefault: false,
  ExpandOnHover: false,
  enableFAQSchema: true,
};
