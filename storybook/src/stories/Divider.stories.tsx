import { Meta, StoryObj } from "@storybook/react";
import {
  CentreRightLeftCurveGlow,
  RightToLeftCurveGlow,
  RightToLeftCurve,
  CenterRightLeftCenterGlow,
} from "@components/layout/Divider/Divider";
import { GLOBAL_BACKGROUND_COLOR_OPTIONS } from "@storybook-options";

const meta: Meta = {
  title: "Components/Dividers",
  component: CentreRightLeftCurveGlow,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "CentreRightLeftCurveGlow",
        "RightToLeftCurveGlow",
        "RightToLeftCurve",
        "CenterRightLeftCenterGlow",
      ],
      table: { category: "Divider" },
    },
    fullBackground: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      name: "Background Color",
      table: { category: "Styling" },
    },
    topBackground: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      name: "Top Background Color",
      table: { category: "Styling" },
    },
  },
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<{
  variant: string;
  fullBackground: string;
  topBackground: string;
}>;

export const Default: Story = {
  render: (args) => {
    // Map of component variants
    const componentMap = {
      CentreRightLeftCurveGlow: CentreRightLeftCurveGlow,
      RightToLeftCurveGlow: RightToLeftCurveGlow,
      RightToLeftCurve: RightToLeftCurve,
      CenterRightLeftCenterGlow: CenterRightLeftCenterGlow,
    };

    // Select the component based on the variant
    const SelectedComponent =
      componentMap[args.variant] || CentreRightLeftCurveGlow;

    return (
      <SelectedComponent
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.fullBackground },
          }),
          topBackgroundColor: JSON.stringify({
            Value: { value: args.topBackground },
          }),
        }}
        fields={{
          variant: args.variant as any,
          fullBackground: args.fullBackground,
          topBackground: args.topBackground,
        }}
      />
    );
  },
  args: {
    variant: "CentreRightLeftCurveGlow",
    fullBackground: "white",
    topBackground: "white",
  },
};

// Additional stories for each variant
export const CentreRightLeftCurveGlowVariant: Story = {
  ...Default,
  args: {
    variant: "CentreRightLeftCurveGlow",
    fullBackground: "white",
    topBackground: "base",
  },
};

export const RightToLeftCurveGlowVariant: Story = {
  ...Default,
  args: {
    variant: "RightToLeftCurveGlow",
    fullBackground: "base",
    topBackground: "white",
  },
};

export const RightToLeftCurveVariant: Story = {
  ...Default,
  args: {
    variant: "RightToLeftCurve",
    fullBackground: "primary",
    topBackground: "secondary",
  },
};

export const CenterRightLeftCenterGlowVariant: Story = {
  ...Default,
  args: {
    variant: "CenterRightLeftCenterGlow",
    fullBackground: "secondary",
    topBackground: "base",
  },
};
