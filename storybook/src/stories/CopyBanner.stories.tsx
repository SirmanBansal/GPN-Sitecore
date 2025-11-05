import { Meta, StoryObj } from "@storybook/react";
import { Default } from "@components/layout/CopyBanner/copybanner";

import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
} from "@storybook-options";

interface BannerData {
  title: string;
  tag: string;
  details: string;
  ctaText: string;
  ctaHref: string;
  ctaTitle: string;
  backgroundColor: string;
  overrideActionStyle: string;
}

const createBannerStructure = (data: BannerData) => ({
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: data.details } },
  ctasParent: {
    results: [
      {
        displayIn: { targetItem: { value: "header" } },
        ctas: {
          results: [
            {
              ctaTitle: { jsonValue: { value: data.ctaTitle } },
              ctaLink: {
                jsonValue: {
                  value: {
                    text: data.ctaText,
                    href: data.ctaHref,
                    class: "",
                    id: "{8137ACC6-6ACF-490D-95B0-01F0840B1DCF}",
                    querystring: "",
                    anchor: "",
                    target: "",
                    title: data.ctaTitle,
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
            },
          ],
        },
      },
    ],
  },
  backgroundColorVariant: {
    targetItem: {
      value: {
        jsonValue: { value: data.backgroundColor },
      },
    },
  },
});

const meta: Meta<StoryArgs> = {
  title: "Components/CopyBanner",
  argTypes: {
    Title: { control: "text", table: { category: "Banner" } },
    Tag: { control: "text", table: { category: "Banner" } },
    Details: { control: "text", table: { category: "Banner" } },
    CtaText: { control: "text", table: { category: "Banner" } },
    CtaHref: { control: "text", table: { category: "Banner" } },
    CtaTitle: { control: "text", table: { category: "Banner" } },
    OverrideActionStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Banner" },
    },
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Banner" },
    },
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const DynamicCopyBanner: Story = {
  args: {
    Title: "Partner with the right POS and payments provider today",
    Tag: "Uncover pricing, functionality and more",
    Details: "Uncover pricing, functionality and more",
    CtaText: "Learn more",
    CtaHref: "/banner/cta",
    CtaTitle: "Learn more",
    OverrideActionStyle: "btn-cta-primary",
    BackgroundColor: "white",
  },

  render: (args: StoryArgs) => {
    const backendData: BannerData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      ctaText: args.CtaText,
      ctaHref: args.CtaHref,
      ctaTitle: args.CtaTitle,
      backgroundColor: args.BackgroundColor,
      overrideActionStyle: args.OverrideActionStyle,
    };
    return (
      <Default
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
        }}
        fields={{
          data: {
            item: createBannerStructure(backendData),
          },
        }}
      />
    );
  },
};
