import React, { useState, useEffect } from "react";
import { Meta, StoryFn } from "@storybook/react";
import {
  ThreeInARow,
  FourInARow,
  FourInARowWithAction,
} from "@components/layout/HiLoCards/HiLoCards";
import { PromoHiLoDataprop } from "@components/layout/HiLoCards/PromoHiLoCard.type";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_ANIMATION_DURATION_OPTIONS,
  GLOBAL_ANIMATION_ENABLED_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const hiLoImage = "/images/PromoHiLo/hiLoImage.png";

export default {
  title: "Components/PromoHiLo",
  component: FourInARowWithAction,
  argTypes: {
    // Make fields and params non-editable
    fields: {
      table: {
        disable: true,
      },
    },
    params: {
      table: {
        disable: true,
      },
    },
    variant: {
      control: "select",
      options: ["three-in-row", "four-in-row", "four-in-row-action"],
      table: { category: "Layout" },
    },
    backgroundColorVariant: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    // Animation Controls
    animationType: {
      control: "select",
      options: GLOBAL_ANIMATION_OPTIONS,
      table: { category: "Animation" },
      name: "Animation Type",
    },
    animationEasing: {
      control: "select",
      options: GLOBAL_EASING_OPTIONS,
      table: { category: "Animation" },
      name: "Animation Easing",
    },
    animationDuration: {
      control: "text",
      description: "Enter duration in milliseconds (e.g. 800, 1000, etc)",
      table: { category: "Animation" },
      name: "Animation Duration",
    },
    animationEnabled: {
      control: "boolean",
      table: { category: "Animation" },
      name: "Animation Enabled",
    },
    header: {
      control: "text",
      name: "Header Title",
      table: { category: "Header" },
    },
    // Card 1
    "card1.title": {
      control: "text",
      name: "Card 1 Title",
      table: { category: "Card 1" },
    },
    "card1.tag": {
      control: "text",
      name: "Card 1 Tag",
      table: { category: "Card 1" },
    },
    "card1.bodyCopy": {
      control: "text",
      name: "Card 1 Description",
      table: { category: "Card 1" },
    },
    "card1.imageSrc": {
      control: "text",
      name: "Card 1 Image",
      table: { category: "Card 1" },
    },
    "card1.imageMdSrc": {
      control: "text",
      name: "Card 1 Medium Image",
      table: { category: "Card 1" },
    },
    "card1.imageSmSrc": {
      control: "text",
      name: "Card 1 Small Image",
      table: { category: "Card 1" },
    },
    "card1.imageAlt": {
      control: "text",
      name: "Card 1 Image Alt",
      table: { category: "Card 1" },
    },
    "card1.ctaTitle": {
      control: "text",
      name: "Card 1 CTA Title",
      table: { category: "Card 1" },
    },
    "card1.ctaLink": {
      control: "text",
      name: "Card 1 CTA Link",
      table: { category: "Card 1" },
    },
    "card1.ctaStyle": {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      name: "Card 1 CTA Style",
      table: { category: "Card 1" },
    },
    // Card 2
    "card2.title": {
      control: "text",
      name: "Card 2 Title",
      table: { category: "Card 2" },
    },
    "card2.tag": {
      control: "text",
      name: "Card 2 Tag",
      table: { category: "Card 2" },
    },
    "card2.bodyCopy": {
      control: "text",
      name: "Card 2 Description",
      table: { category: "Card 2" },
    },
    "card2.imageSrc": {
      control: "text",
      name: "Card 2 Image",
      table: { category: "Card 2" },
    },
    "card2.imageMdSrc": {
      control: "text",
      name: "Card 2 Medium Image",
      table: { category: "Card 2" },
    },
    "card2.imageSmSrc": {
      control: "text",
      name: "Card 2 Small Image",
      table: { category: "Card 2" },
    },
    "card2.imageAlt": {
      control: "text",
      name: "Card 2 Image Alt",
      table: { category: "Card 2" },
    },
    "card2.ctaTitle": {
      control: "text",
      name: "Card 2 CTA Title",
      table: { category: "Card 2" },
    },
    "card2.ctaLink": {
      control: "text",
      name: "Card 2 CTA Link",
      table: { category: "Card 2" },
    },
    "card2.ctaStyle": {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      name: "Card 2 CTA Style",
      table: { category: "Card 2" },
    },
    // Card 3
    "card3.title": {
      control: "text",
      name: "Card 3 Title",
      table: { category: "Card 3" },
    },
    "card3.tag": {
      control: "text",
      name: "Card 3 Tag",
      table: { category: "Card 3" },
    },
    "card3.bodyCopy": {
      control: "text",
      name: "Card 3 Description",
      table: { category: "Card 3" },
    },
    "card3.imageSrc": {
      control: "text",
      name: "Card 3 Image",
      table: { category: "Card 3" },
    },
    "card3.imageMdSrc": {
      control: "text",
      name: "Card 3 Medium Image",
      table: { category: "Card 3" },
    },
    "card3.imageSmSrc": {
      control: "text",
      name: "Card 3 Small Image",
      table: { category: "Card 3" },
    },
    "card3.imageAlt": {
      control: "text",
      name: "Card 3 Image Alt",
      table: { category: "Card 3" },
    },
    "card3.ctaTitle": {
      control: "text",
      name: "Card 3 CTA Title",
      table: { category: "Card 3" },
    },
    "card3.ctaLink": {
      control: "text",
      name: "Card 3 CTA Link",
      table: { category: "Card 3" },
    },
    "card3.ctaStyle": {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      name: "Card 3 CTA Style",
      table: { category: "Card 3" },
    },
    // Card 4
    "card4.title": {
      control: "text",
      name: "Card 4 Title",
      table: { category: "Card 4" },
    },
    "card4.tag": {
      control: "text",
      name: "Card 4 Tag",
      table: { category: "Card 4" },
    },
    "card4.bodyCopy": {
      control: "text",
      name: "Card 4 Description",
      table: { category: "Card 4" },
    },
    "card4.imageSrc": {
      control: "text",
      name: "Card 4 Image",
      table: { category: "Card 4" },
    },
    "card4.imageMdSrc": {
      control: "text",
      name: "Card 4 Medium Image",
      table: { category: "Card 4" },
    },
    "card4.imageSmSrc": {
      control: "text",
      name: "Card 4 Small Image",
      table: { category: "Card 4" },
    },
    "card4.imageAlt": {
      control: "text",
      name: "Card 4 Image Alt",
      table: { category: "Card 4" },
    },
    "card4.ctaTitle": {
      control: "text",
      name: "Card 4 CTA Title",
      table: { category: "Card 4" },
    },
    "card4.ctaLink": {
      control: "text",
      name: "Card 4 CTA Link",
      table: { category: "Card 4" },
    },
    "card4.ctaStyle": {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      name: "Card 4 CTA Style",
      table: { category: "Card 4" },
    },
  },
} as Meta<typeof FourInARowWithAction>;

const Template: StoryFn<typeof FourInARowWithAction> = (args) => {
  // Use the AOS animation hook
  const { refreshKey, aosAttributes } = useAosAnimation(
    args.animationType,
    args.animationEasing,
    args.animationDuration,
    args.animationEnabled
  );

  const createCard = (index: number) => {
    const cardImageSrc = args[`card${index}.imageSrc`];
    const cardImageAlt = args[`card${index}.imageAlt`];

    return {
      mainTitle: {
        jsonValue: {
          value: args[`card${index}.title`],
        },
      },
      tag: {
        jsonValue: {
          value: args[`card${index}.tag`],
        },
      },
      bodyCopy: {
        jsonValue: {
          value: args[`card${index}.bodyCopy`],
        },
      },
      mainImage: {
        jsonValue: {
          value: {
            src: cardImageSrc,
            alt: cardImageAlt,
          },
        },
        src: cardImageSrc,
        alt: cardImageAlt,
      },
      mainMdImage: {
        jsonValue: {
          value: {
            src: args[`card${index}.imageMdSrc`],
            alt: cardImageAlt,
          },
        },
        src: args[`card${index}.imageMdSrc`],
        alt: cardImageAlt,
      },
      mainSmImage: {
        jsonValue: {
          value: {
            src: args[`card${index}.imageSmSrc`],
            alt: cardImageAlt,
          },
        },
        src: args[`card${index}.imageSmSrc`],
        alt: cardImageAlt,
      },
      ctaTitle: {
        jsonValue: {
          value: args[`card${index}.ctaTitle`],
        },
      },
      ctaLink: {
        jsonValue: {
          value: {
            href: args[`card${index}.ctaLink`],
            text: args[`card${index}.ctaTitle`],
            linktype: "external",
          },
        },
      },
      overrideActionStyle: {
        targetItem: {
          value: {
            jsonValue: {
              value: args[`card${index}.ctaStyle`],
            },
          },
        },
      },
    };
  };

  const formattedArgs: PromoHiLoDataprop = {
    params: {
      backgroundColorVariant: JSON.stringify({
        Value: { value: args.backgroundColorVariant },
      }),
      animationType: args.animationType,
      animationEasing: args.animationEasing,
      animationDuration: args.animationDuration,
      animationEnabled: args.animationEnabled,
    },
    fields: {
      data: {
        item: {
          header: { jsonValue: { value: args.header } },
          children: {
            results: Array(args.variant === "three-in-row" ? 3 : 4)
              .fill(null)
              .map((_, index) => createCard(index + 1)),
          },
        },
      },
    },
  };

  const Component = {
    "three-in-row": ThreeInARow,
    "four-in-row": FourInARow,
    "four-in-row-action": FourInARowWithAction,
  }[args.variant];

  return (
    <div key={refreshKey} {...aosAttributes}>
      <Component {...formattedArgs} />
    </div>
  );
};

export const Default = Template.bind({});
Default.args = {
  variant: "four-in-row-action",
  backgroundColorVariant: "",
  // Animation defaults
  animationType: "fade-up",
  animationEasing: "ease-in-out",
  animationDuration: "",
  animationEnabled: true,
  header: "PromoHiLo Cards Example",
  // Card 1
  "card1.title": "First Card Title",
  "card1.tag": "Featured",
  "card1.bodyCopy": "This is the first card's description.",
  "card1.imageSrc": hiLoImage,
  "card1.imageMdSrc": "",
  "card1.imageSmSrc": "",
  "card1.imageAlt": "First Card Image",
  "card1.ctaTitle": "Learn More",
  "card1.ctaLink": "https://example.com/1",
  "card1.ctaStyle": "",
  // Card 2
  "card2.title": "Second Card Title",
  "card2.tag": "New",
  "card2.bodyCopy": "This is the second card's description.",
  "card2.imageSrc": hiLoImage,
  "card2.imageMdSrc": "",
  "card2.imageSmSrc": "",
  "card2.imageAlt": "Second Card Image",
  "card2.ctaTitle": "Discover",
  "card2.ctaLink": "https://example.com/2",
  "card2.ctaStyle": "",
  // Card 3
  "card3.title": "Third Card Title",
  "card3.tag": "Popular",
  "card3.bodyCopy": "This is the third card's description.",
  "card3.imageSrc": hiLoImage,
  "card3.imageMdSrc": "",
  "card3.imageSmSrc": "",
  "card3.imageAlt": "Third Card Image",
  "card3.ctaTitle": "Get Started",
  "card3.ctaLink": "https://example.com/3",
  "card3.ctaStyle": "",
  // Card 4
  "card4.title": "Fourth Card Title",
  "card4.tag": "Special",
  "card4.bodyCopy": "This is the fourth card's description.",
  "card4.imageSrc": hiLoImage,
  "card4.imageMdSrc": "",
  "card4.imageSmSrc": "",
  "card4.imageAlt": "Fourth Card Image",
  "card4.ctaTitle": "View More",
  "card4.ctaLink": "https://example.com/4",
  "card4.ctaStyle": "",
};

export const ThreeCardsRounded = Template.bind({});
ThreeCardsRounded.args = {
  ...Default.args,
  variant: "three-in-row",
  animationType: "fade-right",
};

export const FourCardsBasic = Template.bind({});
FourCardsBasic.args = {
  ...Default.args,
  variant: "four-in-row",
  animationType: "fade-left",
};
