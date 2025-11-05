import { Meta, StoryObj } from "@storybook/react";
import {
  ThreeInARow,
  FourInARow,
  FiveInARow,
  SixInARow,
} from "@components/layout/ContentStats/ContentStats";

import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";

import { useAosAnimation } from "@utils/aosHelper";

const Layout_Options_For_Content_Stat = [
  "ThreeInARow",
  "FourInARow",
  "FiveInARow",
  "SixInARow",
];

interface CardData {
  title: string;
  tag: string;
}

const createCardStructure = (data: CardData) => ({
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
});

const meta: Meta<StoryArgs> = {
  title: "Components/Content Stats",
  argTypes: {
    ...["Card 1", "Card 2", "Card 3", "Card 4", "Card 5", "Card 6"].reduce<
      Record<
        string,
        {
          control: string | { type: string; options: string[] };
          table: { category: string };
        }
      >
    >((acc, card) => {
      acc[`${card} Title`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      acc[`${card} Tag`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      return acc;
    }, {}),
    Layout: {
      control: "select",
      options: Layout_Options_For_Content_Stat,
      table: { category: "Layout" },
    },
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Background Color" },
    },
    titleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    tagFontSize: {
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

export const Default: Story = {
  args: {
    "Card 1 Title": "4.6m",
    "Card 1 Tag": "merchant accounts",
    "Card 2 Title": "4k",
    "Card 2 Tag": "tech partners",
    "Card 3 Title": "5k",
    "Card 3 Tag": "financial institutions",
    "Card 4 Title": "10+",
    "Card 4 Tag": "industries",
    "Card 5 Title": "1.5k",
    "Card 5 Tag": "financial institutions",
    "Card 6 Title": "4k",
    "Card 6 Tag": "tech partners",
    Layout: "",
    MainTitle: "Content Stats",
    BackgroundColor: "",
    titleFontSize: "",
    tagFontSize: "",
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
    const backendData: CardData[] = [
      {
        title: args["Card 1 Title"],
        tag: args["Card 1 Tag"],
      },
      {
        title: args["Card 2 Title"],
        tag: args["Card 2 Tag"],
      },
      {
        title: args["Card 3 Title"],
        tag: args["Card 3 Tag"],
      },
      {
        title: args["Card 4 Title"],
        tag: args["Card 4 Tag"],
      },
      {
        title: args["Card 5 Title"],
        tag: args["Card 5 Tag"],
      },
      {
        title: args["Card 6 Title"],
        tag: args["Card 6 Tag"],
      },
    ];
    const componentMap = {
      ThreeInARow: ThreeInARow,
      FourInARow: FourInARow,
      FiveInARow: FiveInARow,
      SixInARow: SixInARow,
    };

    // Select the component based on the variant
    const SelectedComponent =
      componentMap[args.Layout as keyof typeof componentMap] || ThreeInARow;

    return (
      <SelectedComponent
        key={`${refreshKey}`}
        {...aosAttributes}
        fields={{
          data: {
            item: {
              title: {
                jsonValue: {
                  value: args.MainTitle,
                },
              },
              contentItems: {
                results: backendData.map(createCardStructure),
              },
            },
          },
        }}
        params={{
          FieldNames: args.Layout,
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: args.titleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.tagFontSize },
          }),
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
      />
    );
  },
};

// Variants that only specify the layout
export const ThreeInARowVariant: Story = {
  ...Default,
  args: {
    ...Default.args,
    Layout: "ThreeInARow",
  },
};

export const FourInARowVariant: Story = {
  ...Default,
  args: {
    ...Default.args,
    Layout: "FourInARow",
  },
};

export const FiveInARowVariant: Story = {
  ...Default,
  args: {
    ...Default.args,
    Layout: "FiveInARow",
  },
};

export const SixInARowVariant: Story = {
  ...Default,
  args: {
    ...Default.args,
    Layout: "SixInARow",
  },
};
