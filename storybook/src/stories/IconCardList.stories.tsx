import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import IconCardList from "@components/layout/IconCardList/IconCardList";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const iconCardImage = "/images/IconCardList/icon-card.png";
const svgImage = "/images/IconCardList/svgIconCardList.svg";
const ICON_COLOR_VARIANT_CLASS_MAP: Record<string, string> = {
  "Include icon background": "with-background",
  "Include dark icon background": "with-background icon-bg-colour-medium",
  "Include medium icon background": "with-background icon-bg-colour-dark",
  Base: "base",
  Black: "black",
  "Black On Medium": "black-on-medium",
  "Plain Black": "plainblack",
  White: "white",
  "White On Base": "white-on-base",
  "White On Black": "white-on-black",
};

export default {
  title: "Components/IconCardList",
  component: IconCardList,
  argTypes: {
    // Add these to hide rendering and params
    rendering: {
      table: {
        disable: true,
      },
    },
    params: {
      table: {
        disable: true,
      },
    },
    cssClass: {
      table: { disable: true },
    },
    backgroundColorVariant: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    titleHeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Layout" },
    },

    // List Title and CTA
    listTitle: {
      control: "text",
      table: { category: "Header" },
    },
    listCtaTitle: {
      control: "text",
      table: { category: "Header" },
    },
    listCtaLink: {
      control: "text",
      table: { category: "Header" },
    },
    listOverridingStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Header" },
    },
    // Cards
    ...Array.from({ length: 4 }).reduce(
      (acc: Record<string, any>, _, index) => ({
        ...acc,
        [`card${index + 1}.title`]: {
          control: "text",
          name: `Card ${index + 1} Title`,
          table: { category: `Card ${index + 1}` },
        },
        [`card${index + 1}.details`]: {
          control: "text",
          name: `Card ${index + 1} Details`,
          table: { category: `Card ${index + 1}` },
        },
        [`card${index + 1}.tag`]: {
          control: "text",
          name: `Card ${index + 1} Tag`,
          table: { category: `Card ${index + 1}` },
        },
        [`card${index + 1}.image`]: {
          control: "text",
          name: `Card ${index + 1} Image URL`,

          table: { category: `Card ${index + 1}` },
        },
        [`card${index + 1}.iconUrl`]: {
          control: "text",
          name: `Card ${index + 1} SVG Icon URL`,

          table: { category: `Card ${index + 1}` },
        },
        [`card${index + 1}.iconColor`]: {
          control: "select",
          options: ICON_COLOR_VARIANT_CLASS_MAP,
          name: `Card ${index + 1} Icon Color`,
          table: { category: `Card ${index + 1}` },
        },
        [`card${index + 1}.ctaTitle`]: {
          control: "text",
          name: `Card ${index + 1} CTA Title`,
          table: { category: `Card ${index + 1}` },
        },
        [`card${index + 1}.ctaLink`]: {
          control: "text",
          name: `Card ${index + 1} CTA Link`,
          table: { category: `Card ${index + 1}` },
        },
        [`card${index + 1}.overridingStyle`]: {
          control: "select",
          options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
          name: `Card ${index + 1} CTA Style Override`,
          description: "Overrides the default styling of the CTA button/link",
          table: { category: `Card ${index + 1}` },
        },
      }),
      {}
    ),
    // Animation Controls using global options
    animationType: {
      name: "Animation Type",
      control: "select",
      options: GLOBAL_ANIMATION_OPTIONS,
      table: { category: "Animation" },
    },
    animationEasing: {
      name: "Animation Easing",
      control: "select",
      options: GLOBAL_EASING_OPTIONS,
      table: { category: "Animation" },
    },
    animationDuration: {
      name: "Animation Duration (ms)",
      control: "text",
      description: "Enter duration in milliseconds (e.g. 1000, 2000, etc)",
      table: { category: "Animation" },
    },
    animationEnabled: {
      name: "Animation Enabled",
      control: "boolean",
      table: { category: "Animation" },
    },
  },
} as Meta<typeof IconCardList>;

const Template: StoryFn<typeof IconCardList> = (args: any) => {
  const { refreshKey, aosAttributes } = useAosAnimation(
    args.animationType,
    args.animationEasing,
    args.animationDuration,
    args.animationEnabled
  );

  const createCard = (index: number) => ({
    title: {
      jsonValue: {
        value: args[`card${index}.title`],
      },
    },
    details: {
      jsonValue: {
        value: args[`card${index}.details`],
      },
    },
    icon: args[`card${index}.iconUrl`]
      ? {
          jsonValue: {
            url:  args[`card${index}.iconUrl`],
          },
        }
      : "",
    iconColourVariant: {
      targetItem: {
        value: {
          jsonValue: {
            value:
              ICON_COLOR_VARIANT_CLASS_MAP[args[`card${index}.iconColor`]] ||
              args[`card${index}.iconColor`] ||
              "",
          },
        },
      },
    },

    tag: {
      jsonValue: {
        value: args[`card${index}.tag`],
      },
    },
    mainImage: {
      jsonValue: {
        value: {
          src: args[`card${index}.image`],
          alt: `Card ${index} image`,
          width: "96",
          height: "96",
        },
      },
      src: args[`card${index}.image`],
      alt: `Card ${index} image`,
      height: 96,
      width: 96,
    },
    ctaTitle: {
      jsonValue: {
        value: args[`card${index}.ctaTitle`],
      },
    },
    ctaLink: {
      jsonValue: {
        value: {
          text: args[`card${index}.ctaTitle`],
          anchor: "",
          linktype: "internal",
          class: "",
          title: "",
          target: "|Custom",
          querystring: "",
          id: "{C5E84544-E83F-4217-B3CD-363C370B63E3}",
          href: args[`card${index}.ctaLink`],
        },
      },
    },
    overrideActionStyle: {
      targetItem: {
        value: {
          jsonValue: {
            value: args[`card${index}.overridingStyle`],
          },
        },
      },
    },
  });

  const formattedProps = {
    params: {
      titleHeadingLevel: JSON.stringify({
        Value: { value: args.titleHeadingLevel },
      }),
      backgroundColorVariant: JSON.stringify({
        Value: { value: args.backgroundColorVariant },
      }),
      animationType: `{"Value":{"value":"${args.animationType}"}}`,
      animationEasing: `{"Value":{"value":"${args.animationEasing}"}}`,
      animationDuration: args.animationDuration,
      animationEnabled: args.animationEnabled ? "1" : "0",
    },
    cssClass: args.cssClass,
    rendering: {
      fields: {
        data: {
          item: {
            listTitle: {
              jsonValue: {
                value: args.listTitle,
              },
            },
            ctaTitle: {
              jsonValue: {
                value: args.listCtaTitle,
              },
            },
            ctaLink: {
              jsonValue: {
                value: {
                  href: args.listCtaLink,
                  text: args.listCtaTitle,
                  linktype: "internal",
                  target: "|Custom",
                },
              },
            },
            overrideActionStyle: {
              targetItem: {
                value: {
                  jsonValue: {
                    value: args.listOverridingStyle,
                  },
                },
              },
            },
            children: {
              results: Array(4)
                .fill(null)
                .map((_, index) => createCard(index + 1)),
            },
          },
        },
      },
    },
  };

  return (
    <div key={refreshKey} {...aosAttributes}>
      <IconCardList {...formattedProps} />
    </div>
  );
};

const defaultData = {
  backgroundColorVariant: "",
  titleHeadingLevel: "",
  cssClass: "",
  // List header
  listTitle: "Connection selection pixel fill community variant",
  listCtaTitle: "View All",
  listCtaLink: "/",
  listOverridingStyle: "",
  // Card 1
  "card1.title": "the quick brown fox jumps over",
  "card1.details": "the quick brown fox jumps over the lazy dog",
  "card1.tag": "",
  "card1.image": "", // Empty string will use default icon
  "card1.iconColor": "",
  "card1.ctaTitle": "Learn more",
  "card1.ctaLink": "/",
  "card1.overridingStyle": "",
  "card2.title": "the quick brown fox jumps over",
  "card2.details": "the quick brown fox jumps over the lazy dog",
  "card2.tag": "",
  "card2.image": "",
  "card2.iconColor": "",
  "card2.ctaTitle": "Learn more",
  "card2.ctaLink": "/",
  "card2.overridingStyle": "",
  "card3.title": "the quick brown fox jumps over",
  "card3.details": "the quick brown fox jumps over the lazy dog",
  "card3.tag": "",
  "card3.image": "",
  "card3.iconColor": "",
  "card3.ctaTitle": "Learn more",
  "card3.ctaLink": "/",
  "card3.overridingStyle": "",
  "card4.title": "the quick brown fox jumps over",
  "card4.details": "the quick brown fox jumps over the lazy dog",
  "card4.tag": "",
  "card4.image": "",
  "card4.iconColor": "",
  "card4.ctaTitle": "Learn more",
  "card4.ctaLink": "/",
  "card4.overridingStyle": "",

  animationType: "",
  animationEasing: "",
  animationDuration: "",
  animationEnabled: true,
};
export const FourInRowXlIcon = Template.bind({});
FourInRowXlIcon.args = {
  ...defaultData,
  cssClass: "four-in-row xl-icon",
  "card1.image": iconCardImage,
  "card2.image": iconCardImage,
  "card3.image": iconCardImage,
  "card4.image": iconCardImage,
};

FourInRowXlIcon.parameters = {
  docs: {
    description: {
      story:
        "Four cards in a row layout with extra-large icons. This variant features larger icons (96x96px) with background colors, making it ideal for showcasing enterprise solutions or main product features. Each card includes a title, description, tag, and call-to-action button.",
    },
  },
};
export const TwoInRowXlIcon = Template.bind({});
TwoInRowXlIcon.args = {
  ...defaultData,
  cssClass: "two-in-row xl-icon",
  "card1.image": iconCardImage,
  "card2.image": iconCardImage,
  "card3.image": iconCardImage,
  "card4.image": iconCardImage,
};

TwoInRowXlIcon.parameters = {
  docs: {
    description: {
      story:
        "Two cards in a row layout with extra-large icons. This variant features larger icons (96x96px) with background colors, making it ideal for showcasing primary features or services. Each card includes a title, description, tag, and call-to-action button.",
    },
  },
};
export const FourInRowSmIcon = Template.bind({});
FourInRowSmIcon.args = {
  ...defaultData,
  cssClass: "four-in-row sm-icon",
  "card1.iconUrl": svgImage,
  "card2.iconUrl": svgImage,
  "card3.iconUrl": svgImage,
  "card4.iconUrl": svgImage,
};

FourInRowSmIcon.parameters = {
  docs: {
    description: {
      story:
        "Four cards in a row layout with small icons. This variant features smaller SVG icons that are dynamically loaded and rendered with color variants. Each card includes a title, description, tag, and call-to-action button.",
    },
  },
};
export const TwoInRowSmIcon = Template.bind({});
TwoInRowSmIcon.args = {
  ...defaultData,
  cssClass: "two-in-row sm-icon",
  "card1.iconUrl": svgImage,
  "card2.iconUrl": svgImage,
  "card3.iconUrl": svgImage,
  "card4.iconUrl": svgImage,
};

TwoInRowSmIcon.parameters = {
  docs: {
    description: {
      story:
        "Two cards in a row layout with small icons. This variant features smaller SVG icons that are dynamically loaded and rendered with color variants. Each card includes a title, description, tag, and call-to-action button.",
    },
  },
};
export const ThreeInRowSmIcon = Template.bind({});
ThreeInRowSmIcon.args = {
  ...defaultData,
  cssClass: "three-in-row sm-icon",
  "card1.iconUrl": svgImage,
  "card2.iconUrl": svgImage,
  "card3.iconUrl": svgImage,
  "card4.iconUrl": svgImage,
};

ThreeInRowSmIcon.parameters = {
  docs: {
    description: {
      story:
        "Three cards in a row layout with small icons. This variant features smaller SVG icons that are dynamically loaded and rendered with color variants. Each card includes a title, description, tag, and call-to-action button.",
    },
  },
};
export const ThreeInRowSmIconLeftIcon = Template.bind({});
ThreeInRowSmIconLeftIcon.args = {
  ...defaultData,
  cssClass: "three-in-row sm-icon left-icon",
  "card1.iconUrl": svgImage,
  "card2.iconUrl": svgImage,
  "card3.iconUrl": svgImage,
  "card4.iconUrl": svgImage,
};

ThreeInRowSmIconLeftIcon.parameters = {
  docs: {
    description: {
      story:
        "Three cards in a row layout with small icons positioned on the left side of each card. This variant features smaller SVG icons that are dynamically loaded and rendered with color variants. The left-aligned icons create a more text-focused layout, ideal for feature descriptions or service listings. Each card includes a title, description, tag, and call-to-action button.",
    },
  },
};

export const TwoInRowHorizontalIcon = Template.bind({});
TwoInRowHorizontalIcon.args = {
  ...defaultData,
  cssClass: "two-in-row horizontal-icon",
  "card1.iconUrl": svgImage,
  "card2.iconUrl": svgImage,
  "card3.iconUrl": svgImage,
  "card4.iconUrl": svgImage,
};

TwoInRowHorizontalIcon.parameters = {
  docs: {
    description: {
      story:
        "Two cards in a row layout with horizontally positioned icons. This variant features SVG icons placed horizontally alongside content, creating a more spacious layout ideal for detailed feature descriptions. Each card includes a title, description, tag, and call-to-action button.",
    },
  },
};

export const FourInRowLeftIcon = Template.bind({});
FourInRowLeftIcon.args = {
  ...defaultData,
  cssClass: "four-in-row left-icon",
  "card1.iconUrl": svgImage,
  "card2.iconUrl": svgImage,
  "card3.iconUrl": svgImage,
  "card4.iconUrl": svgImage,
};

FourInRowLeftIcon.parameters = {
  docs: {
    description: {
      story:
        "Four cards in a row layout with left-aligned icons. This variant features SVG icons positioned on the left side of each card, creating a text-focused layout that maximizes content visibility while maintaining a compact design. Each card includes a title, description, tag, and call-to-action button.",
    },
  },
};
