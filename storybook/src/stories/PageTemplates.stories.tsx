import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import {
  Split_40_40_40,
  Middle_1x10x1,
  Middle_1x5x5x1,
  Split_80_20,
  Split_50_50,
  Middle_2x8x2,
  Split_70_30,
  Split_60_40,
  Middle_2x4x4x2,
  Split_5x1x6,
  Split_30_70,
} from "@components/layout/PageTemplates/PageTemplates";
import { useAosAnimation } from "@utils/aosHelper";
import {
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
} from "@storybook-options";

const meta: Meta = {
  title: "Components /PageTemplates",

  argTypes: {
    backgroundColorVariant: {
      name: "Background Color",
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
    centerContent: {
      name: "Content HTML",
      control: "text",
      table: { category: "Content" },
    },
    leftContent: {
      name: "Left Column HTML",
      control: "text",
      table: { category: "Content" },
    },
    rightContent: {
      name: "Right Column HTML",
      control: "text",
      table: { category: "Content" },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Split40x40x40: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftColumnContent:
      '<h5 class="xs">Connection selection pixel fill community variant</h5><p>Edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>',
    middleColumnContent:
      '<h5 class="xs">Connection selection pixel fill community variant</h5><p>Edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>',
    rightColumnContent:
      '<h5 class="xs">Connection selection pixel fill community variant</h5><p>Edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>',
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Split_40_40_40
        {...aosAttributes}
        params={{
          FieldNames: "Split_40_40_40",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          styles: '{"NonNumeric":{"value":false},"Icon":{"value":""}}',
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "dc343b87-da1d-41b8-b610-c6d29b2bbff2",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Split_40_40_40",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "left-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftColumnContent,
                  },
                },
              },
            ],
            "colmiddle-1": [
              {
                uid: "middle-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.middleColumnContent,
                  },
                },
              },
            ],
            "colright-1": [
              {
                uid: "right-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.rightColumnContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Center: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    centerContent:
      '<h3 class="md">Center-aligned content with spacing</h3><p class="md">This is the Middle_1x10x1 template with 1 column of content centered with 1 unit margins on each side. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>',
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Middle_1x10x1
        {...aosAttributes}
        params={{
          FieldNames: "Middle_1x10x1",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "middle-1x10x1",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "e6eef8c3-4a47-4fd1-9f42-b8c5a7de761f",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Middle_1x10x1",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "center-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.centerContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Col6X6: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent:
      '<h5 class="xs">Connection selection pixel fill community variant</h5><p>Edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>',
    rightContent:
      '<h5 class="xs">Connection selection pixel fill community variant</h5><p>Edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>',
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Split_50_50
        {...aosAttributes}
        params={{
          FieldNames: "Split_50_50",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "split-50x50",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "b12ef8d7-3825-4c7a-9d0f-12eb34567abc",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Split_50_50",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "550f2597-82ad-4a71-a6df-bda9cc5378f9",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                  DynamicPlaceholderId: "2",
                },
                fields: {
                  Text: {
                    value:
                      '<h5 class="xs">Connection selection pixel fill community variant</h5><p>Edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>',
                  },
                },
              },
            ],
            "colright-1": [
              {
                uid: "07daa41e-d379-4ed9-b1e4-895f3a0d787d",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                  DynamicPlaceholderId: "3",
                },
                fields: {
                  Text: {
                    value:
                      '<h5 class="xs">Connection selection pixel fill community variant</h5><p>Edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>',
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Middle1x5x5x1: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent: `<h5 class="xs">Left Column Content</h5>
<p class="md">This is the left column content in the Middle_1x5x5x1 template. This layout has 5 units for each content column, with 1 unit margin on each side.</p>`,
    rightContent: `<h5 class="xs">Right Column Content</h5>
<p class="md">This is the right column content in the Middle_1x5x5x1 template. Content is evenly distributed between the two columns with spacing on the edges.</p>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Middle_1x5x5x1
        {...aosAttributes}
        params={{
          FieldNames: "Middle_1x5x5x1",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "middle-1x5x5x1",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "a54cf8d7-3825-4c7a-9d0f-12eb34567890",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Middle_1x5x5x1",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "left-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftContent,
                  },
                },
              },
            ],
            "colright-1": [
              {
                uid: "right-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.rightContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Split80x20: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent: `<h3 class="md">Wide Column Layout - 80/20 Split</h3>
<p class="md">This template provides a wide column that takes up 80% of the available space, with 20% allocated for margins or additional padding. Perfect for focused content where you want to maintain readable line lengths while giving the content prominence.</p>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Split_80_20
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          FieldNames: "Split_80_20",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "split-80",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "c25ef8d7-3825-4c7a-9d0f-12eb34567def",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Split_80_20",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "main-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Middle2x8x2: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    centerContent: `<h3 class="md">Middle 2x8x2 Layout</h3>
<p class="md">This template provides a centered column that takes up 8 units of the available space, with 2 units allocated for margins on each side. Perfect for focused content where you want to maintain readable line lengths while giving the content prominence.</p>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Middle_2x8x2
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          FieldNames: "Middle_2x8x2",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "middle-2x8x2",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "d37ef8d7-3825-4c7a-9d0f-12eb34567def",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Middle_2x8x2",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "center-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.centerContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Split7030: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent: `<h3 class="md">Primary Column - 70%</h3>
<p class="md">This is the wider column in the 70/30 layout, taking up 70% of the available space. This column is ideal for your main content where you want to provide more detailed information or a focal point.</p>`,
    rightContent: `<h5 class="xs">Secondary Column - 30%</h5>
<p class="md">This narrower column takes up 30% of the available space, perfect for supplementary content, navigation, or supporting information that complements the main content.</p>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Split_70_30
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          FieldNames: "Split_70_30",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "split-70x30",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "e48ef8d7-3825-4c7a-9d0f-12eb34567def",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Split_70_30",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "left-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftContent,
                  },
                },
              },
            ],
            "colright-1": [
              {
                uid: "right-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.rightContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Split6040: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent: `<h3 class="md">Main Column - 60%</h3>
<p class="md">This column takes up 60% of the available space, making it the primary focus area. This balanced asymmetric layout gives prominence to your main content while still providing substantial space for supporting information.</p>`,
    rightContent: `<h5 class="xs">Secondary Column - 40%</h5>
<p class="md">This column occupies 40% of the available space. The 60/40 split creates visual interest through asymmetry while maintaining a balanced feel. Perfect for complementary content that deserves significant attention but shouldn't overpower the main message.</p>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Split_60_40
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          FieldNames: "Split_60_40",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "split-60x40",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "f59ef8d7-3825-4c7a-9d0f-12eb34567def",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Split_60_40",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "left-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftContent,
                  },
                },
              },
            ],
            "colright-1": [
              {
                uid: "right-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.rightContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Middle2x4x4x2: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent: `<h5 class="xs">Left Content Column</h5>
<p class="md">This column is part of the 2x4x4x2 layout with margins of 2 units on each side and two 4-unit content columns in the middle. This provides a balanced layout with adequate spacing.</p>`,
    rightContent: `<h5 class="xs">Right Content Column</h5>
<p class="md">This column is the second content area in the 2x4x4x2 layout. The equal-width content columns work well for presenting related information side by side with adequate breathing space.</p>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Middle_2x4x4x2
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          FieldNames: "Middle_2x4x4x2",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "middle-2x4x4x2",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "g67ef8d7-3825-4c7a-9d0f-12eb34567def",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Middle_2x4x4x2",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "left-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftContent,
                  },
                },
              },
            ],
            "colright-1": [
              {
                uid: "right-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.rightContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Split5x1x6: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent: `<h3 class="md">Beyond payments</h3>
<h5 class="xs">— a powerful back office</h5>
<p class="md">Ellipse edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>`,
    rightContent: `<ul class="bulleted-list">
  <li>
    <h5 class="xs">Link export fill prototype image scrolling share export</h5>
    <p class="md">Effect figma pen follower line comment distribute bold layer. Layout community line vector horizontal strikethrough.</p>
  </li>
  <li>
    <h5 class="xs">Link export fill prototype image scrolling share export</h5>
    &nbsp;
  </li>
  <div class="flex pt-xs">
    <a class="btn btn-cta-primary" href="/buildguideheadless">Schedule a callback</a>&nbsp;
    <a class="btn btn-cta-tertiary" href="tel:+4402030484377">+44 0203 0484377</a>
  </div>
</ul>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Split_5x1x6
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          FieldNames: "Split_5x1x6",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "split-5x1x6",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "h78ef8d7-3825-4c7a-9d0f-12eb34567def",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Split_5x1x6",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "e6eef8c3-4a47-4fd1-9f42-b8c5a7de761f",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftContent,
                  },
                },
              },
            ],
            "colmiddle-{*}": [],
            "colright-1": [
              {
                uid: "aa195816-bb3e-4c97-8d45-50044ef0b776",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.rightContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Split5x1x6Action: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent: `<h3 class="md">Beyond payments</h3>
<h5 class="xs">— a powerful back office</h5>
<p class="md">Ellipse edit opacity opacity frame outline thumbnail. Rectangle auto flatten blur overflow flatten. Figjam figjam union asset thumbnail arrange selection hand. Layout align strikethrough.</p>`,
    rightContent: `<ul class="bulleted-list">
  <li>
    <h5 class="xs">Link export fill prototype image scrolling share export</h5>
    <p class="md">Effect figma pen follower line comment distribute bold layer. Layout community line vector horizontal strikethrough.</p>
  </li>
  <li>
    <h5 class="xs">Link export fill prototype image scrolling share export</h5>
    &nbsp;
  </li>
  <div class="flex pt-xs">
    <a class="btn btn-cta-primary" href="/buildguideheadless">Schedule a callback</a>&nbsp;
    <a class="btn btn-cta-tertiary" href="tel:+4402030484377">+44 0203 0484377</a>
  </div>
</ul>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Split_5x1x6
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          FieldNames: "Split_5x1x6",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "split-5x1x6",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "h78ef8d7-3825-4c7a-9d0f-12eb34567def",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Split_5x1x6",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "e6eef8c3-4a47-4fd1-9f42-b8c5a7de761f",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftContent,
                  },
                },
              },
            ],
            "colmiddle-{*}": [],
            "colright-1": [
              {
                uid: "aa195816-bb3e-4c97-8d45-50044ef0b776",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.rightContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};

export const Split3070: Story = {
  args: {
    backgroundColorVariant: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: false,
    leftContent: `<h5 class="xs">Secondary Column - 30%</h5>
<p class="md">This is the narrower column in the 30/70 layout, taking up 30% of the available space. Due to the reverse-layout class, this appears on the left side in this configuration.</p>`,
    rightContent: `<h3 class="md">Primary Column - 70%</h3>
<p class="md">This is the wider column in the 30/70 layout, taking up 70% of the available space. This column appears on the right side in this layout, which is the reverse of the standard 70/30 layout, giving you flexibility in your design.</p>`,
  },
  render: (args: any) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <Split_30_70
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          FieldNames: "Split_30_70",
          DynamicPlaceholderId: "1",
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.backgroundColorVariant },
          }),
          className: "split-70x30 reverse-layout",
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        rendering={{
          uid: "i89ef8d7-3825-4c7a-9d0f-12eb34567def",
          componentName: "PageTemplates",
          params: {
            FieldNames: "Split_30_70",
            DynamicPlaceholderId: "1",
          },
          placeholders: {
            "colleft-1": [
              {
                uid: "left-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.leftContent,
                  },
                },
              },
            ],
            "colright-1": [
              {
                uid: "right-column-content",
                componentName: "RichText",
                params: {
                  FieldNames: "Default",
                },
                fields: {
                  Text: {
                    value: args.rightContent,
                  },
                },
              },
            ],
          },
        }}
        placeholders={{}}
      />
    );
  },
};
