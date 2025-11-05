import { Meta, StoryObj } from "@storybook/react";
import { ContentList } from "@components/layout/List/ContentList";

import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

interface ListItemData {
  title: string;
  tag: string;
  links: Array<{
    text: string;
    href: string;
  }>;
}

interface ListData {
  title: string;
  tag: string;
  details: string;
  contentItems: ListItemData[];
}

const createListStructure = (data: ListData) => ({
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: data.details } },
  contentItems: {
    results: data.contentItems.map((item) => ({
      title: { jsonValue: { value: item.title } },
      tag: { jsonValue: { value: item.tag } },
      details: { jsonValue: { value: item.details } },
      linkList: {
        results: [
          {
            links: {
              results: item.links.map((link) => ({
                link: {
                  jsonValue: {
                    value: {
                      text: link.text,
                      href: link.href,
                    },
                  },
                },
              })),
            },
          },
        ],
      },
    })),
  },
});

const meta: Meta = {
  title: "Components/Content List",
  component: ContentList,
  argTypes: {
    params: { table: { disable: true }, control: { disable: true } },
    fields: { table: { disable: true }, control: { disable: true } },
    Title: { control: "text", table: { category: "Main Content" } },
    Tag: { control: "text", table: { category: "Main Content" } },
    Details: { control: "text", table: { category: "Main Content" } },
    BackgroundColorVariant: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Background" },
    },
    ToggleSticky: {
      control: "boolean",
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
    DescriptionFontSize: {
      name: "Description Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    ...["Item 1", "Item 2", "Item 3", "Item 4"].reduce<
      Record<string, { control: string; table: { category: string } }>
    >((acc, item) => {
      acc[`${item} Title`] = {
        control: "text",
        table: { category: "Item Content" },
      };
      acc[`${item} Tag`] = {
        control: "text",
        table: { category: "Item Content" },
      };
      acc[`${item} Link 1 Text`] = {
        control: "text",
        table: { category: "Item Content" },
      };
      acc[`${item} Link 1 Href`] = {
        control: "text",
        table: { category: "Item Content" },
      };
      acc[`${item} Link 2 Text`] = {
        control: "text",
        table: { category: "Item Content" },
      };
      acc[`${item} Link 2 Href`] = {
        control: "text",
        table: { category: "Item Content" },
      };
      // Add more links as needed
      return acc;
    }, {}),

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

type Story = StoryObj;

export const DefaultContentList: Story = {
  args: {
    Title: "The quick brown fox jumps over the lazy dog",
    Tag: "The quick brown fox jumps over",
    Details:
      "Praesent tincidunt libero ut nunc luctus faucibus. Donec sodales felis vitae mi tempus, sed pulvinar risus pellentesque. Vivamus varius dolor eget lorem gravida posuere.",
    BackgroundColorVariant: "",
    ToggleSticky: false,
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    "Item 1 Title": "Link export fill prototype image scrolling share export",
    "Item 1 Tag":
      "Effect figma pen follower line comment distribute bold layer. Layout community line vector horizontal strikethrough.",
    "Item 1 Link 1 Text": "Home",
    "Item 1 Link 1 Href": "/link1",
    "Item 1 Link 2 Text": "Accordion",
    "Item 1 Link 2 Href": "/link2",
    "Item 2 Title": "Link export fill prototype image scrolling share export",
    "Item 2 Tag":
      "Effect figma pen follower line comment distribute bold layer. Layout community line vector horizontal strikethrough.",
    "Item 2 Link 1 Text": "Home",
    "Item 2 Link 1 Href": "/link2",
    "Item 2 Link 2 Text": "Accordion",
    "Item 2 Link 2 Href": "/link2",
    "Item 3 Title": "Link export fill prototype image scrolling share export",
    "Item 3 Tag":
      "Effect figma pen follower line comment distribute bold layer. Layout community line vector horizontal strikethrough.",
    "Item 3 Link 1 Text": "Home",
    "Item 3 Link 1 Href": "/link1",
    "Item 3 Link 2 Text": "Accordion",
    "Item 3 Link 2 Href": "/link2",
    "Item 4 Title": "Link export fill prototype image scrolling share export",
    "Item 4 Tag":
      "Effect figma pen follower line comment distribute bold layer. Layout community line vector horizontal strikethrough.",
    "Item 4 Link 1 Text": "Home",
    "Item 4 Link 1 Href": "/link2",
    "Item 4 Link 2 Text": "Accordion",
    "Item 4 Link 2 Href": "/link2",
    // Add more args for additional items and links as needed
  },

  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );
    const listData: ListData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      contentItems: [
        {
          title: args["Item 1 Title"],
          tag: args["Item 1 Tag"],
          links: [
            {
              text: args["Item 1 Link 1 Text"],
              href: args["Item 1 Link 1 Href"],
            },
            {
              text: args["Item 1 Link 2 Text"],
              href: args["Item 1 Link 2 Href"],
            },
          ],
        },
        {
          title: args["Item 2 Title"],
          tag: args["Item 2 Tag"],
          links: [
            {
              text: args["Item 2 Link 1 Text"],
              href: args["Item 2 Link 1 Href"],
            },
            {
              text: args["Item 2 Link 2 Text"],
              href: args["Item 2 Link 2 Href"],
            },
          ],
        },
        {
          title: args["Item 3 Title"],
          tag: args["Item 3 Tag"],
          links: [
            {
              text: args["Item 3 Link 1 Text"],
              href: args["Item 3 Link 1 Href"],
            },
            {
              text: args["Item 3 Link 2 Text"],
              href: args["Item 3 Link 2 Href"],
            },
          ],
        },
        {
          title: args["Item 4 Title"],
          tag: args["Item 4 Tag"],
          links: [
            {
              text: args["Item 4 Link 1 Text"],
              href: args["Item 4 Link 1 Href"],
            },
            {
              text: args["Item 4 Link 2 Text"],
              href: args["Item 4 Link 2 Href"],
            },
          ],
        },
      ],
    };

    return (
      <ContentList
        key={`${refreshKey}`}
        {...aosAttributes}
        fields={{
          data: {
            item: createListStructure(listData),
          },
        }}
        params={{
          backgroundColorVariant: `{"Value":{"value":"${args.BackgroundColorVariant}"}}`,
          ToggleSticky: args.ToggleSticky ? "1" : "0",
          titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
          titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
          descriptionFontSize: `{"Value":{"value":"${args.DescriptionFontSize}"}}`,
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
