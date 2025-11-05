import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import { Default as FeatureContent } from "@components/layout/FeatureContent/FeatureContent";
import { FeatureContentDataProps } from "@components/layout/FeatureContent/FeatureContent.types";
import {
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_ANIMATION_ENABLED_OPTIONS,
  GLOBAL_ANIMATION_DURATION_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

export default {
  title: "Components/FeatureContent",
  component: FeatureContent,
  parameters: {
    controls: {
      exclude: ["params", "fields"],
    },
  },
  argTypes: {
    params: {
      table: {
        disable: true,
      },
    },
    fields: {
      table: {
        disable: true,
      },
    },
    title: {
      control: "text",
      name: "Feature Title",
      table: { category: "Content" },
    },
    brow: {
      control: "text",
      name: "Feature Brow",
      table: { category: "Content" },
    },
    tag: {
      control: "text",
      name: "Feature Tag",
      table: { category: "Content" },
    },
    details: {
      control: "text",
      name: "Feature Details",
      table: { category: "Content" },
    },
    chartTitle: {
      control: "text",
      name: "Chart Title",
      table: { category: "Chart" },
    },
    chartTag: {
      control: "text",
      name: "Chart Tag",
      table: { category: "Chart" },
    },
    chartFootnote: {
      control: "text",
      name: "Chart Footnote",
      table: { category: "Chart" },
    },
    chartRTE: {
      control: "text",
      name: "Chart Content",
      table: { category: "Chart" },
    },
    TitleFontSize: {
      name: "Title Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TagFontSize: {
      name: "Tag Font Size",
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
    TitleHeadingLevel: {
      name: "Title Heading Level",
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    ctaTitle: {
      control: "text",
      name: "CTA Title",
      table: { category: "CTA" },
    },
    ctaText: {
      control: "text",
      name: "CTA Text",
      table: { category: "CTA" },
    },
    ctaHref: {
      control: "text",
      name: "CTA Link",
      table: { category: "CTA" },
    },
    overrideActionStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
    },
    backgroundColorVariant: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Style" },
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
  },
} as Meta<typeof FeatureContent>;

const Template: StoryFn<typeof FeatureContent> = (args) => {
  const { refreshKey, aosAttributes } = useAosAnimation(
    args.AnimationType,
    args.AnimationEasing,
    args.AnimationDuration,
    args.AnimationEnabled
  );

  const formattedArgs: FeatureContentDataProps = {
    params: {
      backgroundColorVariant: JSON.stringify({
        Value: { value: args.backgroundColorVariant },
      }),
      titleFontSize: JSON.stringify({
        Value: { value: args.TitleFontSize },
      }),
      tagFontSize: JSON.stringify({
        Value: { value: args.TagFontSize },
      }),
      descriptionFontSize: JSON.stringify({
        Value: { value: args.DescriptionFontSize },
      }),
      titleHeadingLevel: JSON.stringify({
        Value: { value: args.TitleHeadingLevel },
      }),
      animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
      animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled ? "1" : "0",
    },
    fields: {
      data: {
        item: {
          ...args,
          title: { jsonValue: { value: args.title } },
          brow: { jsonValue: { value: args.brow } },
          tag: { jsonValue: { value: args.tag } },
          details: { jsonValue: { value: args.details } },
          chartTitle: { jsonValue: { value: args.chartTitle } },
          chartTag: { jsonValue: { value: args.chartTag } },
          chartFootnote: { jsonValue: { value: args.chartFootnote } },
          chartRTE: { jsonValue: { value: args.chartRTE } },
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
        },
      },
    },
  };

  return (
    <FeatureContent key={refreshKey} {...formattedArgs} {...aosAttributes} />
  );
};

export const Default = Template.bind({});
Default.args = {
  title: "The quick brown fox jumps over",
  brow: "Article",
  tag: "Sed iaculis auctor turpis a accumsan. Quisque consequat ante non auctor sodales. Morbi nec suscipit lorem. Morbi pretium ipsum at libero aliquam laoreet.",
  details:
    "<span>Check Charts, sources, footnotes, copyright and disclaimers</span>",
  chartTitle: "Performance Metrics",
  chartTag: "2024 Overview",
  chartFootnote: "Data based on industry analysis.",
  chartRTE:
    '<img src="https://gpn-sc-p-cm.dataweavers.io/buildguide/-/media/feature/gpn/enterprise-components/featurecontent/feature-cart-content.png?rev=7027fb57e13f44468ac19cfdda9271e2" alt="" loading="lazy">',
  ctaTitle: "Learn More",
  ctaText: "Learn More",
  ctaHref: "https://example.com",
  overrideActionStyle: "",
  backgroundColorVariant: "",
  TitleFontSize: "",
  TagFontSize: "",
  DescriptionFontSize: "",
  TitleHeadingLevel: "",
  AnimationType: "",
  AnimationEasing: "",
  AnimationDuration: "",
  AnimationEnabled: true,
};
