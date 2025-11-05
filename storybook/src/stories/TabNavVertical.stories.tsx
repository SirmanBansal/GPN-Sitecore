import { Meta, StoryObj } from "@storybook/react";
import Default from "@components/layout/TabNavVertical/TabNavVertical";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";

import { useAosAnimation } from "@utils/aosHelper";

interface TabData {
  [x: string]: any;
  tabTitle: string;
  tabTag: string;
  tabRichtext: string;
  tabFootnote: string;
  tabToggleHeading: string;
}

const createTabStructure = (data: TabData) => ({
  tabTitle: { jsonValue: { value: data.tabTitle } },
  tabTag: { jsonValue: { value: data.tabTag } },
  tabRichtext: { jsonValue: { value: data.tabRichtext } },
  tabFootnote: { jsonValue: { value: data.tabFootnote } },
  tabToggleHeading: { jsonValue: { value: data.tabToggleHeading } },
  titleHeadingLevel: {
    jsonValue: { value: data.titleHeadingLevel },
  },
});

const meta: Meta<StoryArgs> = {
  title: "Components/TabNavVertical",
  argTypes: {
    "Tab 1 Title": { control: "text", table: { category: "Tab 1" } },
    "Tab 1 Tag": { control: "text", table: { category: "Tab 1" } },
    "Tab 1 Richtext": { control: "text", table: { category: "Tab 1" } },
    "Tab 1 Footnote": { control: "text", table: { category: "Tab 1" } },
    "Tab 1 Toggle Heading": { control: "text", table: { category: "Tab 1" } },

    "Tab 2 Title": { control: "text", table: { category: "Tab 2" } },
    "Tab 2 Tag": { control: "text", table: { category: "Tab 2" } },
    "Tab 2 Richtext": { control: "text", table: { category: "Tab 2" } },
    "Tab 2 Footnote": { control: "text", table: { category: "Tab 2" } },
    "Tab 2 Toggle Heading": { control: "text", table: { category: "Tab 2" } },

    "Tab 3 Title": { control: "text", table: { category: "Tab 3" } },
    "Tab 3 Tag": { control: "text", table: { category: "Tab 3" } },
    "Tab 3 Richtext": { control: "text", table: { category: "Tab 3" } },
    "Tab 3 Footnote": { control: "text", table: { category: "Tab 3" } },
    "Tab 3 Toggle Heading": { control: "text", table: { category: "Tab 3" } },

    "Tab 4 Title": { control: "text", table: { category: "Tab 4" } },
    "Tab 4 Tag": { control: "text", table: { category: "Tab 4" } },
    "Tab 4 Richtext": { control: "text", table: { category: "Tab 4" } },
    "Tab 4 Footnote": { control: "text", table: { category: "Tab 4" } },
    "Tab 4 Toggle Heading": { control: "text", table: { category: "Tab 4" } },

    "Tab 5 Title": { control: "text", table: { category: "Tab 5" } },
    "Tab 5 Tag": { control: "text", table: { category: "Tab 5" } },
    "Tab 5 Richtext": { control: "text", table: { category: "Tab 5" } },
    "Tab 5 Footnote": { control: "text", table: { category: "Tab 5" } },
    "Tab 5 Toggle Heading": { control: "text", table: { category: "Tab 5" } },

    Background: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    TabContentBackground: {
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
    TagFontSize: {
      name: "Tag Font Size",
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
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const DynamicTabNavVertical: Story = {
  args: {
    "Tab 1 Title": "Graphics and illustrations for your brand test",
    "Tab 1 Tag": "Stress free merch for your brand 1",
    "Tab 1 Richtext": `<img height="104" alt="Tab Nav Vertical" width="296" src="/images/TabNavVertical/TabNavVerticalImage.png" />`,
    "Tab 1 Footnote": "Source : Inside Inteeligence, August 2023 Edition 1",
    "Tab 1 Toggle Heading": "Graphics and illustrations for your brand",

    "Tab 2 Title": "Lorem Ipsum Dolor Sit Amet",
    "Tab 2 Tag": "Graphics and illustrations for your brand 2",
    "Tab 2 Richtext": `<img height="486" alt="Tab Nav Vertical" width="648" src="/images/TabNavVertical/TabNavVerticalGirlImage.png" />`,
    "Tab 2 Footnote": "Source : Inside Inteeligence, August 2023 Edition 2",
    "Tab 2 Toggle Heading": "The Quick Brown Fox Jumped also",

    "Tab 3 Title": "Inside Inteeligence, August 2023 Edition",
    "Tab 3 Tag": "Lorem Ipsum Dolor Sit Amet 3",
    "Tab 3 Richtext": `<img height="104" alt="Tab Nav Vertical" width="296" src="/images/TabNavVertical/TabNavVerticalImage.png" />`,
    "Tab 3 Footnote": "Source : Inside Inteeligence, August 2023 Edition 3",
    "Tab 3 Toggle Heading": "Inside Inteeligence, August 2023 Edition",

    "Tab 4 Title": "Lorem Ipsum Dolor Sit Amet",
    "Tab 4 Tag": "Lorem Ipsum Dolor Sit Amet 4",
    "Tab 4 Richtext": `<img height="486" alt="Tab Nav Vertical" width="648" src="/images/TabNavVertical/TabNavVerticalGirlImage.png" />`,
    "Tab 4 Footnote": "Source : Inside Inteeligence, August 2023 Edition 4",
    "Tab 4 Toggle Heading": "Lorem Ipsum Dolor Sit Amet",

    "Tab 5 Title": "The Quick Brown Fox Jumped also",
    "Tab 5 Tag": "Lorem Ipsum Dolor Sit Amet 5",
    "Tab 5 Richtext": `<img height="104" alt="Tab Nav Vertical" width="296" src="/images/TabNavVertical/TabNavVerticalImage.png" />`,
    "Tab 5 Footnote": "Source : Inside Inteeligence, August 2023 Edition 5",
    "Tab 5 Toggle Heading":
      "Lorem Ipsum Dolor Sit Amet consectetur adipiscing elite",

    Background: "",
    TabContentBackground: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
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
    const backendData: TabData[] = [
      {
        tabTitle: args["Tab 1 Title"],
        tabTag: args["Tab 1 Tag"],
        tabRichtext: args["Tab 1 Richtext"],
        tabFootnote: args["Tab 1 Footnote"],
        tabToggleHeading: args["Tab 1 Toggle Heading"],
      },
      {
        tabTitle: args["Tab 2 Title"],
        tabTag: args["Tab 2 Tag"],
        tabRichtext: args["Tab 2 Richtext"],
        tabFootnote: args["Tab 2 Footnote"],
        tabToggleHeading: args["Tab 2 Toggle Heading"],
      },
      {
        tabTitle: args["Tab 3 Title"],
        tabTag: args["Tab 3 Tag"],
        tabRichtext: args["Tab 3 Richtext"],
        tabFootnote: args["Tab 3 Footnote"],
        tabToggleHeading: args["Tab 3 Toggle Heading"],
      },
      {
        tabTitle: args["Tab 4 Title"],
        tabTag: args["Tab 4 Tag"],
        tabRichtext: args["Tab 4 Richtext"],
        tabFootnote: args["Tab 4 Footnote"],
        tabToggleHeading: args["Tab 4 Toggle Heading"],
      },
      {
        tabTitle: args["Tab 5 Title"],
        tabTag: args["Tab 5 Tag"],
        tabRichtext: args["Tab 5 Richtext"],
        tabFootnote: args["Tab 5 Footnote"],
        tabToggleHeading: args["Tab 5 Toggle Heading"],
      },
    ];
    return (
      <Default
        key={`${refreshKey}`}
        {...aosAttributes}
        rendering={{
          componentName: "TabNavVertical",
          pageEditing: false,
          fields: {
            data: {
              item: {
                Title: { jsonValue: { value: args["Tab 1 Title"] } },
                children: { results: backendData.map(createTabStructure) },
              },
            },
          },
        }}
        params={{
          backgroundColorVariant: `{"Value":{"value":"${args.Background}"}}`,
          TabContentCardBackground: `{"Value":{"value":"${args.TabContentBackground}"}}`,
          titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
          titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
          tagFontSize: `{"Value":{"value":"${args.TagFontSize}"}}`,
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
      />
    );
  },
};
