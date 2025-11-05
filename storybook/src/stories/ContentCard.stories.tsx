import { Meta, StoryObj } from "@storybook/react";
import ContentCards from "@components/layout/ContentCards/ContentCardsText";
import { useState, useEffect } from "react";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_LAYOUT_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

interface CardData {
  title: string;
  tag: string;
  details: string;
  ctaText: string;
  ctaHref: string;
  ctaTitle: string;
  backgroundColor: string;
  overrideActionStyle: string;
  titleHeadingLevel: string;
  titleFontSize: string;
  tagFontSize: string;
  layoutOption: string;
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: boolean;
}

const createCardStructure = (data: CardData) => ({
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: data.details } },
  cta: {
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
  ctaTitle: { jsonValue: { value: data.ctaTitle } },
  openInModal: data.openInModal,
  backgroundColorVariant: {
    targetItem: {
      value: {
        jsonValue: { value: data.backgroundColor },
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
  titleHeadingLevel: {
    jsonValue: { value: data.titleHeadingLevel },
  },
  titleFontSize: {
    jsonValue: { value: data.titleFontSize },
  },
  tagFontSize: {
    jsonValue: { value: data.tagFontSize },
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
});

interface StoryArgs {
  "Card 1 Title": string;
  "Card 1 Tag": string;
  "Card 1 Details": string;
  "Card 1 CTA Text": string;
  "Card 1 CTA Href": string;
  "Card 1 CTA Title": string;
  "Card 1 Background Color": string;
  "Card 1 Override Action Style": string;

  "Card 2 Title": string;
  "Card 2 Tag": string;
  "Card 2 Details": string;
  "Card 2 CTA Text": string;
  "Card 2 CTA Href": string;
  "Card 2 CTA Title": string;
  "Card 2 Background Color": string;
  "Card 2 Override Action Style": string;

  "Card 3 Title": string;
  "Card 3 Tag": string;
  "Card 3 Details": string;
  "Card 3 CTA Text": string;
  "Card 3 CTA Href": string;
  "Card 3 CTA Title": string;
  "Card 3 Background Color": string;
  "Card 3 Override Action Style": string;

  "Card 4 Title": string;
  "Card 4 Tag": string;
  "Card 4 Details": string;
  "Card 4 CTA Text": string;
  "Card 4 CTA Href": string;
  "Card 4 CTA Title": string;
  "Card 4 Background Color": string;
  "Card 4 Override Action Style": string;

  // Common typography settings for all cards
  "Title Heading Level": string;
  "Title Font Size": string;
  "Tag Font Size": string;

  Layout: string;
  Background: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
}

const meta: Meta<StoryArgs> = {
  title: "Components/Content Cards",
  argTypes: {
    ...["Card 1", "Card 2", "Card 3", "Card 4"].reduce<
      Record<
        string,
        {
          control: string | { type: string; options: string[] };
          table: { category: string };
        }
      >
    >((acc, card) => {
      acc[`${card} Title`] = { control: "text", table: { category: card } };
      acc[`${card} Tag`] = { control: "text", table: { category: card } };
      acc[`${card} Details`] = { control: "text", table: { category: card } };
      acc[`${card} CTA Text`] = { control: "text", table: { category: card } };
      acc[`${card} CTA Href`] = { control: "text", table: { category: card } };
      acc[`${card} CTA Title`] = { control: "text", table: { category: card } };
      acc[`${card} Override Action Style`] = {
        control: "select",
        options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
        table: { category: card },
      };
      acc[`${card} Background Color`] = {
        control: "select",
        options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
        table: { category: card },
      };
      return acc;
    }, {}),

    // Common typography settings
    "Title Heading Level": {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    "Title Font Size": {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    "Tag Font Size": {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },

    Layout: {
      control: "select",
      options: GLOBAL_LAYOUT_OPTIONS,
      table: { category: "Layout" },
    },
    Background: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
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
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const DynamicContentCards: Story = {
  args: {
    "Card 1 Title": "Nullam quis lorem ac risus cursus test",
    "Card 1 Tag":
      "Praesent cursus est vitae laoreet pretium. Vivamus et finibus enim, a rutrum tellus. Praesent at ligula sed enim imperdiet imperdiet.",
    "Card 1 Details": "Details 1",
    "Card 1 CTA Text": "Learn more",
    "Card 1 CTA Href": "/Cards/1",
    "Card 1 CTA Title": "Learn more",
    "Card 1 Background Color": "base",
    "Card 1 Override Action Style": "btn-cta-primary",

    "Card 2 Title": "Integer pretium libero quis dolor dignissim ultrices",
    "Card 2 Tag":
      "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas",
    "Card 2 Details": "Details 2",
    "Card 2 CTA Text": "Learn more",
    "Card 2 CTA Href": "/Cards/2",
    "Card 2 CTA Title": "Learn more",
    "Card 2 Background Color": "base",
    "Card 2 Override Action Style": "Link-glow-base",

    "Card 3 Title": "Aliquam ultrices eros sit amet placerat pulvinar",
    "Card 3 Tag":
      "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas",
    "Card 3 Details": "Details 3",
    "Card 3 CTA Text": "Learn more",
    "Card 3 CTA Href": "/Cards/3",
    "Card 3 CTA Title": "Learn more",
    "Card 3 Background Color": "base",
    "Card 3 Override Action Style": "Link-glow-base",

    "Card 4 Title": "Praesent commodo sapien ac pellentesque dapibus",
    "Card 4 Tag":
      "Aliquam varius mi et massa aliquet tristique. Sed rhoncus lectus aliquam",
    "Card 4 Details": "Details 4",
    "Card 4 CTA Text": "Learn more",
    "Card 4 CTA Href": "/Cards/4",
    "Card 4 CTA Title": "Learn more",
    "Card 4 Background Color": "base",
    "Card 4 Override Action Style": "btn-cta-primary",

    // Common typography settings
    "Title Heading Level": "h2",
    "Title Font Size": "medium",
    "Tag Font Size": "small",

    Layout: "TwoCards",
    Background: "subtle-2",
    AnimationType: "fade-up",
    AnimationEasing: "ease-in-out",
    AnimationDuration: "800",
    AnimationEnabled: true,
  },

  render: (args: StoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    // Add state for background color changes
    const [bgKey, setBgKey] = useState(0);
    useEffect(() => {
      setBgKey((prevKey) => prevKey + 1);
    }, [args.Background]);

    const backendData: CardData[] = [
      {
        title: args["Card 1 Title"],
        tag: args["Card 1 Tag"],
        details: args["Card 1 Details"],
        ctaText: args["Card 1 CTA Text"],
        ctaHref: args["Card 1 CTA Href"],
        ctaTitle: args["Card 1 CTA Title"],
        backgroundColor: args["Card 1 Background Color"],
        overrideActionStyle: args["Card 1 Override Action Style"],
        titleHeadingLevel: args["Title Heading Level"],
        titleFontSize: args["Title Font Size"],
        tagFontSize: args["Tag Font Size"],
        layoutOption: args.Layout,
        animationType: args.AnimationType,
        animationEasing: args.AnimationEasing,
        animationDuration: args.AnimationDuration,
        animationEnabled: args.AnimationEnabled,
      },
      {
        title: args["Card 2 Title"],
        tag: args["Card 2 Tag"],
        details: args["Card 2 Details"],
        ctaText: args["Card 2 CTA Text"],
        ctaHref: args["Card 2 CTA Href"],
        ctaTitle: args["Card 2 CTA Title"],
        backgroundColor: args["Card 2 Background Color"],
        overrideActionStyle: args["Card 2 Override Action Style"],
        titleHeadingLevel: args["Title Heading Level"],
        titleFontSize: args["Title Font Size"],
        tagFontSize: args["Tag Font Size"],
        layoutOption: args.Layout,
        animationType: args.AnimationType,
        animationEasing: args.AnimationEasing,
        animationDuration: args.AnimationDuration,
        animationEnabled: args.AnimationEnabled,
      },
      {
        title: args["Card 3 Title"],
        tag: args["Card 3 Tag"],
        details: args["Card 3 Details"],
        ctaText: args["Card 3 CTA Text"],
        ctaHref: args["Card 3 CTA Href"],
        ctaTitle: args["Card 3 CTA Title"],
        backgroundColor: args["Card 3 Background Color"],
        overrideActionStyle: args["Card 3 Override Action Style"],
        titleHeadingLevel: args["Title Heading Level"],
        titleFontSize: args["Title Font Size"],
        tagFontSize: args["Tag Font Size"],
        layoutOption: args.Layout,
        animationType: args.AnimationType,
        animationEasing: args.AnimationEasing,
        animationDuration: args.AnimationDuration,
        animationEnabled: args.AnimationEnabled,
      },
      {
        title: args["Card 4 Title"],
        tag: args["Card 4 Tag"],
        details: args["Card 4 Details"],
        ctaText: args["Card 4 CTA Text"],
        ctaHref: args["Card 4 CTA Href"],
        ctaTitle: args["Card 4 CTA Title"],
        backgroundColor: args["Card 4 Background Color"],
        overrideActionStyle: args["Card 4 Override Action Style"],
        titleHeadingLevel: args["Title Heading Level"],
        titleFontSize: args["Title Font Size"],
        tagFontSize: args["Tag Font Size"],
        layoutOption: args.Layout,
        animationType: args.AnimationType,
        animationEasing: args.AnimationEasing,
        animationDuration: args.AnimationDuration,
        animationEnabled: args.AnimationEnabled,
      },
    ];

    return (
      <ContentCards
        key={`${refreshKey}-bg${bgKey}`}
        {...aosAttributes}
        rendering={{
          componentName: "Content Cards",
          pageEditing: false,
          fields: {
            data: {
              item: {
                children: { results: backendData.map(createCardStructure) },
              },
            },
          },
        }}
        params={{
          FieldNames: args.Layout,
          backgroundColorVariant: `{"Value":{"value":"${args.Background}"}}`,
          cardType: '{"Value":{"value":"action"}}',
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
        }}
      ></ContentCards>
    );
  },
};
