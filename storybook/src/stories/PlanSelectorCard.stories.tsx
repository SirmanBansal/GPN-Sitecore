import { Meta, StoryObj } from "@storybook/react";
import {
  ThreeInRow,
  FourInRow,
  FiveInRow,
} from "@components/layout/PlanSelectorCard/PlanSelectorCard";
import {
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

interface StoryArgs {
  ComponentTitle: string;
  Disclaimer: string;
  "Card 1 Title": string;
  "Card 1 Tag": string;
  "Card 1 Details": string;
  "Card 1 Details2": string;
  "Card 1 CTA Text": string;
  "Card 1 CTA Href": string;
  "Card 1 CTA Title": string;
  "Card 1 Override Action Style": string;

  "Card 2 Title": string;
  "Card 2 Tag": string;
  "Card 2 Details": string;
  "Card 2 Details2": string;
  "Card 2 CTA Text": string;
  "Card 2 CTA Href": string;
  "Card 2 CTA Title": string;
  "Card 2 Override Action Style": string;

  "Card 3 Title": string;
  "Card 3 Tag": string;
  "Card 3 Details": string;
  "Card 3 Details2": string;
  "Card 3 CTA Text": string;
  "Card 3 CTA Href": string;
  "Card 3 CTA Title": string;
  "Card 3 Override Action Style": string;

  "Card 4 Title": string;
  "Card 4 Tag": string;
  "Card 4 Details": string;
  "Card 4 Details2": string;
  "Card 4 CTA Text": string;
  "Card 4 CTA Href": string;
  "Card 4 CTA Title": string;
  "Card 4 Override Action Style": string;

  "Card 5 Title": string;
  "Card 5 Tag": string;
  "Card 5 Details": string;
  "Card 5 Details2": string;
  "Card 5 CTA Text": string;
  "Card 5 CTA Href": string;
  "Card 5 CTA Title": string;
  "Card 5 Override Action Style": string;

  // Common typography settings
  "Title Heading Level": string;
  "Title Font Size": string;
  "Tag Font Size": string;

  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
}

const meta: Meta<StoryArgs> = {
  title: "Components/Plan Selector Cards",
  argTypes: {
    ComponentTitle: {
      control: "text",
      table: { category: "Component" },
    },
    Disclaimer: {
      control: "text",
      table: { category: "Component" },
    },
    ...["Card 1", "Card 2", "Card 3", "Card 4", "Card 5"].reduce<
      Record<
        string,
        { control: string; options?: string[]; table: { category: string } }
      >
    >((acc, card) => {
      acc[`${card} Title`] = { control: "text", table: { category: card } };
      acc[`${card} Tag`] = { control: "text", table: { category: card } };
      acc[`${card} Details`] = { control: "text", table: { category: card } };
      acc[`${card} Details2`] = { control: "text", table: { category: card } };
      acc[`${card} CTA Text`] = { control: "text", table: { category: card } };
      acc[`${card} CTA Href`] = { control: "text", table: { category: card } };
      acc[`${card} CTA Title`] = { control: "text", table: { category: card } };
      acc[`${card} Override Action Style`] = {
        control: "select",
        options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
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

const baseArgs = {
  ComponentTitle: "Plan Selector Cards",
  Disclaimer: "Choose the right plan for your needs",
  "Card 1 Title": "Basic Plan",
  "Card 1 Tag": "Perfect for small businesses",
  "Card 1 Details": "Basic plan details and features",
  "Card 1 Details2": "Additional benefits and support",
  "Card 1 CTA Text": "Learn More",
  "Card 1 CTA Href": "/plans/basic",
  "Card 1 CTA Title": "Learn More about Basic Plan",
  "Card 1 Override Action Style": "",

  "Card 2 Title": "Standard Plan",
  "Card 2 Tag": "Ideal for growing businesses",
  "Card 2 Details": "Standard plan details and features",
  "Card 2 Details2": "Additional benefits and support",
  "Card 2 CTA Text": "Learn More",
  "Card 2 CTA Href": "/plans/standard",
  "Card 2 CTA Title": "Learn More about Standard Plan",
  "Card 2 Override Action Style": "",

  "Card 3 Title": "Premium Plan",
  "Card 3 Tag": "For established businesses",
  "Card 3 Details": "Premium plan details and features",
  "Card 3 Details2": "Additional benefits and support",
  "Card 3 CTA Text": "Learn More",
  "Card 3 CTA Href": "/plans/premium",
  "Card 3 CTA Title": "Learn More about Premium Plan",
  "Card 3 Override Action Style": "",

  "Card 4 Title": "Enterprise Plan",
  "Card 4 Tag": "For large organizations",
  "Card 4 Details": "Enterprise plan details and features",
  "Card 4 Details2": "Additional benefits and support",
  "Card 4 CTA Text": "Learn More",
  "Card 4 CTA Href": "/plans/enterprise",
  "Card 4 CTA Title": "Learn More about Enterprise Plan",
  "Card 4 Override Action Style": "",

  "Card 5 Title": "Ultimate Plan",
  "Card 5 Tag": "For enterprise-level needs",
  "Card 5 Details": "Ultimate plan details and features",
  "Card 5 Details2": "Additional benefits and support",
  "Card 5 CTA Text": "Learn More",
  "Card 5 CTA Href": "/plans/ultimate",
  "Card 5 CTA Title": "Learn More about Ultimate Plan",
  "Card 5 Override Action Style": "",

  // Common typography settings
  "Title Heading Level": "",
  "Title Font Size": "",
  "Tag Font Size": "",

  AnimationType: "",
  AnimationEasing: "",
  AnimationDuration: "",
  AnimationEnabled: true,
};

export const ThreeInRowStory: Story = {
  args: {
    ...baseArgs,
    ComponentTitle: "Three Plans",
    Disclaimer: "Choose from three plans",
  },
  argTypes: {
    // Hide controls for cards 4 and 5
    "Card 4 Title": { table: { disable: true } },
    "Card 4 Tag": { table: { disable: true } },
    "Card 4 Details": { table: { disable: true } },
    "Card 4 Details2": { table: { disable: true } },
    "Card 4 CTA Text": { table: { disable: true } },
    "Card 4 CTA Href": { table: { disable: true } },
    "Card 4 CTA Title": { table: { disable: true } },
    "Card 4 Override Action Style": { table: { disable: true } },

    "Card 5 Title": { table: { disable: true } },
    "Card 5 Tag": { table: { disable: true } },
    "Card 5 Details": { table: { disable: true } },
    "Card 5 Details2": { table: { disable: true } },
    "Card 5 CTA Text": { table: { disable: true } },
    "Card 5 CTA Href": { table: { disable: true } },
    "Card 5 CTA Title": { table: { disable: true } },
    "Card 5 Override Action Style": { table: { disable: true } },
  },
  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <ThreeInRow
        key={`${refreshKey}`}
        {...aosAttributes}
        rendering={{
          componentName: "PlanSelectorCard",
          params: {
            titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
            tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
            titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          },
          fields: {
            data: {
              item: {
                title: { jsonValue: { value: args.ComponentTitle } },
                disclaimer: { jsonValue: { value: args.Disclaimer } },
                caseStudyCards: {
                  results: [
                    {
                      id: "1",
                      title: { jsonValue: { value: args["Card 1 Title"] } },
                      tag: { jsonValue: { value: args["Card 1 Tag"] } },
                      details: { jsonValue: { value: args["Card 1 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 1 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 1 CTA Text"],
                            href: args["Card 1 CTA Href"],
                            title: args["Card 1 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 1 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "2",
                      title: { jsonValue: { value: args["Card 2 Title"] } },
                      tag: { jsonValue: { value: args["Card 2 Tag"] } },
                      details: { jsonValue: { value: args["Card 2 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 2 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 2 CTA Text"],
                            href: args["Card 2 CTA Href"],
                            title: args["Card 2 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 2 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "3",
                      title: { jsonValue: { value: args["Card 3 Title"] } },
                      tag: { jsonValue: { value: args["Card 3 Tag"] } },
                      details: { jsonValue: { value: args["Card 3 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 3 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 3 CTA Text"],
                            href: args["Card 3 CTA Href"],
                            title: args["Card 3 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 3 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
          FieldNames: "ThreeInRow",
        }}
      />
    );
  },
};

export const FourInRowStory: Story = {
  args: {
    ...baseArgs,
    ComponentTitle: "Four Plans",
    Disclaimer: "Choose from four plans",
  },
  argTypes: {
    // Hide controls for card 5
    "Card 5 Title": { table: { disable: true } },
    "Card 5 Tag": { table: { disable: true } },
    "Card 5 Details": { table: { disable: true } },
    "Card 5 Details2": { table: { disable: true } },
    "Card 5 CTA Text": { table: { disable: true } },
    "Card 5 CTA Href": { table: { disable: true } },
    "Card 5 CTA Title": { table: { disable: true } },
    "Card 5 Override Action Style": { table: { disable: true } },
  },
  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <FourInRow
        key={`${refreshKey}`}
        {...aosAttributes}
        rendering={{
          componentName: "PlanSelectorCard",
          params: {
            titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
            tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
            titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          },
          fields: {
            data: {
              item: {
                title: { jsonValue: { value: args.ComponentTitle } },
                disclaimer: { jsonValue: { value: args.Disclaimer } },
                caseStudyCards: {
                  results: [
                    {
                      id: "1",
                      title: { jsonValue: { value: args["Card 1 Title"] } },
                      tag: { jsonValue: { value: args["Card 1 Tag"] } },
                      details: { jsonValue: { value: args["Card 1 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 1 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 1 CTA Text"],
                            href: args["Card 1 CTA Href"],
                            title: args["Card 1 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 1 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "2",
                      title: { jsonValue: { value: args["Card 2 Title"] } },
                      tag: { jsonValue: { value: args["Card 2 Tag"] } },
                      details: { jsonValue: { value: args["Card 2 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 2 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 2 CTA Text"],
                            href: args["Card 2 CTA Href"],
                            title: args["Card 2 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 2 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "3",
                      title: { jsonValue: { value: args["Card 3 Title"] } },
                      tag: { jsonValue: { value: args["Card 3 Tag"] } },
                      details: { jsonValue: { value: args["Card 3 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 3 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 3 CTA Text"],
                            href: args["Card 3 CTA Href"],
                            title: args["Card 3 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 3 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "4",
                      title: { jsonValue: { value: args["Card 4 Title"] } },
                      tag: { jsonValue: { value: args["Card 4 Tag"] } },
                      details: { jsonValue: { value: args["Card 4 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 4 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 4 CTA Text"],
                            href: args["Card 4 CTA Href"],
                            title: args["Card 4 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 4 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
          FieldNames: "FourInRow",
        }}
      />
    );
  },
};

export const FiveInRowStory: Story = {
  args: {
    ...baseArgs,
    ComponentTitle: "Five Plans",
    Disclaimer: "Choose from five plans",
  },
  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    return (
      <FiveInRow
        key={`${refreshKey}`}
        {...aosAttributes}
        rendering={{
          componentName: "PlanSelectorCard",
          params: {
            titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
            tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
            titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          },
          fields: {
            data: {
              item: {
                title: { jsonValue: { value: args.ComponentTitle } },
                disclaimer: { jsonValue: { value: args.Disclaimer } },
                caseStudyCards: {
                  results: [
                    {
                      id: "1",
                      title: { jsonValue: { value: args["Card 1 Title"] } },
                      tag: { jsonValue: { value: args["Card 1 Tag"] } },
                      details: { jsonValue: { value: args["Card 1 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 1 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 1 CTA Text"],
                            href: args["Card 1 CTA Href"],
                            title: args["Card 1 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 1 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "2",
                      title: { jsonValue: { value: args["Card 2 Title"] } },
                      tag: { jsonValue: { value: args["Card 2 Tag"] } },
                      details: { jsonValue: { value: args["Card 2 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 2 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 2 CTA Text"],
                            href: args["Card 2 CTA Href"],
                            title: args["Card 2 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 2 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "3",
                      title: { jsonValue: { value: args["Card 3 Title"] } },
                      tag: { jsonValue: { value: args["Card 3 Tag"] } },
                      details: { jsonValue: { value: args["Card 3 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 3 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 3 CTA Text"],
                            href: args["Card 3 CTA Href"],
                            title: args["Card 3 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 3 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "4",
                      title: { jsonValue: { value: args["Card 4 Title"] } },
                      tag: { jsonValue: { value: args["Card 4 Tag"] } },
                      details: { jsonValue: { value: args["Card 4 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 4 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 4 CTA Text"],
                            href: args["Card 4 CTA Href"],
                            title: args["Card 4 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 4 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                    {
                      id: "5",
                      title: { jsonValue: { value: args["Card 5 Title"] } },
                      tag: { jsonValue: { value: args["Card 5 Tag"] } },
                      details: { jsonValue: { value: args["Card 5 Details"] } },
                      details2: {
                        jsonValue: { value: args["Card 5 Details2"] },
                      },
                      ctaLink: {
                        jsonValue: {
                          value: {
                            text: args["Card 5 CTA Text"],
                            href: args["Card 5 CTA Href"],
                            title: args["Card 5 CTA Title"],
                            linktype: "internal",
                          },
                        },
                      },
                      overrideActionStyle: {
                        targetItem: {
                          value: {
                            jsonValue: {
                              value: args["Card 5 Override Action Style"],
                            },
                          },
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
          FieldNames: "FiveInRow",
        }}
      />
    );
  },
};
