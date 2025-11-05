import { Meta, StoryObj } from "@storybook/react";
import { Default } from "@components/ProductCards";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
} from "@storybook-options";
import type { MainImage } from "../../../Corporate/src/components/layout/ProductCard/ProductCard.types";

const cardImage= "/images/Product-Cards/product-card.png"
interface CardData {
  title: string;
  tag: string;
  ctaText: string;
  ctaHref: string;
  ctaTitle: string;
  backgroundColor: string;
  overrideActionStyle: string;
  mainImage: MainImage;
  mainMdImage: MainImage;
  mainSmImage: MainImage;
  videoHref: string;
}

const createProductCardStructure = (data: CardData, idx: number) => ({
  id: `${idx + 1}`,
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: "" } },
  ctaLink: {
    jsonValue: {
      value: {
        text: data.ctaText,
        href: data.ctaHref,
        title: data.ctaTitle,
        linktype: "internal",
      },
    },
  },
  ctaTitle: { jsonValue: { value: data.ctaTitle } },
  openInModal: false,
  backgroundColorVariant: {
    targetItem: {
      value: { jsonValue: { value: "" } },
    },
  },
  mainImage: data.mainImage,
  mainMdImage: data.mainMdImage,
  mainSmImage: data.mainSmImage,
  mainVideo: { jsonValue: { value: { href: data.videoHref } } },
  overrideActionStyle: {
    targetItem: {
      value: { jsonValue: { value: data.overrideActionStyle } },
    },
  },
});

interface StoryArgs {
  // Card 1 data
  "Card 1 Title": string;
  "Card 1 Tag": string;
  "Card 1 CTA Text": string;
  "Card 1 CTA Href": string;
  "Card 1 CTA Title": string;
  "Card 1 Override Action Style": string;
  "Card 1 Image Src": string;
  "Card 1 Image Height": number;
  "Card 1 Image Width": number;
  "Card 1 Image Alt": string;
  "Card 1 Video Href": string;
  "Card 1 Md Image Src": string;
  "Card 1 Md Image Height": number;
  "Card 1 Md Image Width": number;
  "Card 1 Md Image Alt": string;
  "Card 1 Sm Image Src": string;
  "Card 1 Sm Image Height": number;
  "Card 1 Sm Image Width": number;
  "Card 1 Sm Image Alt": string;
  
  // Card 2 data
  "Card 2 Title": string;
  "Card 2 Tag": string;
  "Card 2 CTA Text": string;
  "Card 2 CTA Href": string;
  "Card 2 CTA Title": string;
  "Card 2 Override Action Style": string;
  "Card 2 Image Src": string;
  "Card 2 Image Height": number;
  "Card 2 Image Width": number;
  "Card 2 Image Alt": string;
  "Card 2 Video Href": string;
  "Card 2 Md Image Src": string;
  "Card 2 Md Image Height": number;
  "Card 2 Md Image Width": number;
  "Card 2 Md Image Alt": string;
  "Card 2 Sm Image Src": string;
  "Card 2 Sm Image Height": number;
  "Card 2 Sm Image Width": number;
  "Card 2 Sm Image Alt": string;
  
  // Card 3 data
  "Card 3 Title": string;
  "Card 3 Tag": string;
  "Card 3 CTA Text": string;
  "Card 3 CTA Href": string;
  "Card 3 CTA Title": string;
  "Card 3 Override Action Style": string;
  "Card 3 Image Src": string;
  "Card 3 Image Height": number;
  "Card 3 Image Width": number;
  "Card 3 Image Alt": string;
  "Card 3 Video Href": string;
  "Card 3 Md Image Src": string;
  "Card 3 Md Image Height": number;
  "Card 3 Md Image Width": number;
  "Card 3 Md Image Alt": string;
  "Card 3 Sm Image Src": string;
  "Card 3 Sm Image Height": number;
  "Card 3 Sm Image Width": number;
  "Card 3 Sm Image Alt": string;
  
  // Card 4 data
  "Card 4 Title": string;
  "Card 4 Tag": string;
  "Card 4 CTA Text": string;
  "Card 4 CTA Href": string;
  "Card 4 CTA Title": string;
  "Card 4 Override Action Style": string;
  "Card 4 Image Src": string;
  "Card 4 Image Height": number;
  "Card 4 Image Width": number;
  "Card 4 Image Alt": string;
  "Card 4 Video Href": string;
  "Card 4 Md Image Src": string;
  "Card 4 Md Image Height": number;
  "Card 4 Md Image Width": number;
  "Card 4 Md Image Alt": string;
  "Card 4 Sm Image Src": string;
  "Card 4 Sm Image Height": number;
  "Card 4 Sm Image Width": number;
  "Card 4 Sm Image Alt": string;
  
  // Typography settings
  "Title Heading Level": string;
  "Title Font Size": string;
  "Tag Font Size": string;
  
  // Background and layout settings
  "Background": string;
  "Card Background Color": string;
  "FieldNames"?: string;
}

const meta: Meta<StoryArgs> = {
  title: "Components/Product Card",
  argTypes: {
    // Card controls - listed first
    ...["Card 1", "Card 2", "Card 3", "Card 4"].reduce<Record<string, any>>((acc, card) => {
      const cardNum = parseInt(card.replace(/\D/g, ""), 10);
      const ifProp =
        cardNum === 3
          ? { if: { arg: "FieldNames", neq: "TwoCardsInARow" } }
          : cardNum === 4
          ? { if: { arg: "FieldNames", eq: "FourCardsInARow" } }
          : {};
      acc[`${card} Title`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} Tag`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} CTA Text`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} CTA Href`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} CTA Title`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} Override Action Style`] = {
        control: "select",
        options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
        table: { category: card },
        ...ifProp,
      };
      acc[`${card} Image Src`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} Image Height`] = { control: "number", table: { category: card }, ...ifProp };
      acc[`${card} Image Width`] = { control: "number", table: { category: card }, ...ifProp };
      acc[`${card} Image Alt`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} Video Href`] = { control: "text", table: { category: card }, ...ifProp };
      // Add controls for mainMdImage
      acc[`${card} Md Image Src`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} Md Image Height`] = { control: "number", table: { category: card }, ...ifProp };
      acc[`${card} Md Image Width`] = { control: "number", table: { category: card }, ...ifProp };
      acc[`${card} Md Image Alt`] = { control: "text", table: { category: card }, ...ifProp };
      // Add controls for mainSmImage
      acc[`${card} Sm Image Src`] = { control: "text", table: { category: card }, ...ifProp };
      acc[`${card} Sm Image Height`] = { control: "number", table: { category: card }, ...ifProp };
      acc[`${card} Sm Image Width`] = { control: "number", table: { category: card }, ...ifProp };
      acc[`${card} Sm Image Alt`] = { control: "text", table: { category: card }, ...ifProp };
      return acc;
    }, {}),
    
    // Typography settings - listed second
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
    
    // Background settings - listed last
    "Background": {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    "Card Background Color": {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const TwoCards: Story = {
  args: {
    // Card 1 data
    "Card 1 Title": "The quick brown fox jumps.",
    "Card 1 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 1 CTA Text": "Buy Now",
    "Card 1 CTA Href": "/buy-1",
    "Card 1 CTA Title": "Buy Now",
    "Card 1 Override Action Style": "",
    "Card 1 Image Src": cardImage,
    "Card 1 Image Height": 200,
    "Card 1 Image Width": 300,
    "Card 1 Image Alt": "",
    "Card 1 Video Href": "",
    "Card 1 Md Image Src": "",
    "Card 1 Md Image Height": 0,
    "Card 1 Md Image Width": 0,
    "Card 1 Md Image Alt": "",
    "Card 1 Sm Image Src": "",
    "Card 1 Sm Image Height": 0,
    "Card 1 Sm Image Width": 0,
    "Card 1 Sm Image Alt": "",
    
    // Card 2 data
    "Card 2 Title": "The quick brown fox jumps.",
    "Card 2 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 2 CTA Text": "Buy Now",
    "Card 2 CTA Href": "/buy-2",
    "Card 2 CTA Title": "Buy Now",
    "Card 2 Override Action Style": "",
    "Card 2 Image Src": cardImage,
    "Card 2 Image Height": 200,
    "Card 2 Image Width": 300,
    "Card 2 Image Alt": "",
    "Card 2 Video Href": "",
    "Card 2 Md Image Src": "",
    "Card 2 Md Image Height": 0,
    "Card 2 Md Image Width": 0,
    "Card 2 Md Image Alt": "",
    "Card 2 Sm Image Src": "",
    "Card 2 Sm Image Height": 0,
    "Card 2 Sm Image Width": 0,
    "Card 2 Sm Image Alt": "",
    
    // Typography settings
    "Title Heading Level": "",
    "Title Font Size": "",
    "Tag Font Size": "",
    
    // Background settings
    "Background": "",
    "Card Background Color": "",
    
    "FieldNames": "TwoCardsInARow",
  },
  render: (args) => {
    // Create card data individually like ContentCards example
    const backendData: CardData[] = [
      {
        title: args["Card 1 Title"],
        tag: args["Card 1 Tag"],
        ctaText: args["Card 1 CTA Text"],
        ctaHref: args["Card 1 CTA Href"],
        ctaTitle: args["Card 1 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 1 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Image Src"],
              alt: args["Card 1 Image Alt"],
            },
          },
          src: args["Card 1 Image Src"],
          alt: args["Card 1 Image Alt"],
          height: args["Card 1 Image Height"],
          width: args["Card 1 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Md Image Src"],
              alt: args["Card 1 Md Image Alt"],
            },
          },
          src: args["Card 1 Md Image Src"],
          alt: args["Card 1 Md Image Alt"],
          height: args["Card 1 Md Image Height"],
          width: args["Card 1 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Sm Image Src"],
              alt: args["Card 1 Sm Image Alt"],
            },
          },
          src: args["Card 1 Sm Image Src"],
          alt: args["Card 1 Sm Image Alt"],
          height: args["Card 1 Sm Image Height"],
          width: args["Card 1 Sm Image Width"],
        },
        videoHref: args["Card 1 Video Href"],
      },
      {
        title: args["Card 2 Title"],
        tag: args["Card 2 Tag"],
        ctaText: args["Card 2 CTA Text"],
        ctaHref: args["Card 2 CTA Href"],
        ctaTitle: args["Card 2 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 2 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Image Src"],
              alt: args["Card 2 Image Alt"],
            },
          },
          src: args["Card 2 Image Src"],
          alt: args["Card 2 Image Alt"],
          height: args["Card 2 Image Height"],
          width: args["Card 2 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Md Image Src"],
              alt: args["Card 2 Md Image Alt"],
            },
          },
          src: args["Card 2 Md Image Src"],
          alt: args["Card 2 Md Image Alt"],
          height: args["Card 2 Md Image Height"],
          width: args["Card 2 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Sm Image Src"],
              alt: args["Card 2 Sm Image Alt"],
            },
          },
          src: args["Card 2 Sm Image Src"],
          alt: args["Card 2 Sm Image Alt"],
          height: args["Card 2 Sm Image Height"],
          width: args["Card 2 Sm Image Width"],
        },
        videoHref: args["Card 2 Video Href"],
      },
    ];
    
    return (
      <Default
        rendering={{
          componentName: "ProductCard",
          fields: {
            data: {
              item: {
                children: {
                  results: backendData.map((data, idx) => createProductCardStructure(data, idx)),
                },
              },
            },
          } as any,
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
          FieldNames: "TwoCardsInARow",
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
          cardBackground: `{"Value":{"value":"${args["Card Background Color"]}"}}`,
        }}
      />
    );
  },
};

export const ThreeCards: Story = {
  args: {
    // Card 1 data 
    "Card 1 Title": "The quick brown fox jumps.",
    "Card 1 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 1 CTA Text": "Buy Now",
    "Card 1 CTA Href": "/buy-1",
    "Card 1 CTA Title": "Buy Now",
    "Card 1 Override Action Style": "",
    "Card 1 Image Src": cardImage,
    "Card 1 Image Height": 200,
    "Card 1 Image Width": 300,
    "Card 1 Image Alt": "",
    "Card 1 Video Href": "",
    "Card 1 Md Image Src": "",
    "Card 1 Md Image Height": 0,
    "Card 1 Md Image Width": 0,
    "Card 1 Md Image Alt": "",
    "Card 1 Sm Image Src": "",
    "Card 1 Sm Image Height": 0,
    "Card 1 Sm Image Width": 0,
    "Card 1 Sm Image Alt": "",
    
    // Card 2 data
    "Card 2 Title": "The quick brown fox jumps.",
    "Card 2 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 2 CTA Text": "Buy Now",
    "Card 2 CTA Href": "/buy-2",
    "Card 2 CTA Title": "Buy Now",
    "Card 2 Override Action Style": "",
    "Card 2 Image Src": cardImage,
    "Card 2 Image Height": 200,
    "Card 2 Image Width": 300,
    "Card 2 Image Alt": "",
    "Card 2 Video Href": "",
    "Card 2 Md Image Src": "",
    "Card 2 Md Image Height": 0,
    "Card 2 Md Image Width": 0,
    "Card 2 Md Image Alt": "",
    "Card 2 Sm Image Src": "",
    "Card 2 Sm Image Height": 0,
    "Card 2 Sm Image Width": 0,
    "Card 2 Sm Image Alt": "",
    
    // Card 3 data
    "Card 3 Title": "The quick brown fox jumps.",
    "Card 3 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 3 CTA Text": "Buy Now",
    "Card 3 CTA Href": "/buy-3",
    "Card 3 CTA Title": "Buy Now",
    "Card 3 Override Action Style": "",
    "Card 3 Image Src": cardImage,
    "Card 3 Image Height": 200,
    "Card 3 Image Width": 300,
    "Card 3 Image Alt": "",
    "Card 3 Video Href": "",
    "Card 3 Md Image Src": "",
    "Card 3 Md Image Height": 0,
    "Card 3 Md Image Width": 0,
    "Card 3 Md Image Alt": "",
    "Card 3 Sm Image Src": "",
    "Card 3 Sm Image Height": 0,
    "Card 3 Sm Image Width": 0,
    "Card 3 Sm Image Alt": "",
    
    // Typography settings
    "Title Heading Level": "",
    "Title Font Size": "",
    "Tag Font Size": "",
    
    // Background settings
    "Background": "",
    "Card Background Color": "",
    
    "FieldNames": "ThreeCardsInARow",
  },
  render: (args) => {
    // Create card data individually like ContentCards example
    const backendData: CardData[] = [
      {
        title: args["Card 1 Title"],
        tag: args["Card 1 Tag"],
        ctaText: args["Card 1 CTA Text"],
        ctaHref: args["Card 1 CTA Href"],
        ctaTitle: args["Card 1 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 1 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Image Src"],
              alt: args["Card 1 Image Alt"],
            },
          },
          src: args["Card 1 Image Src"],
          alt: args["Card 1 Image Alt"],
          height: args["Card 1 Image Height"],
          width: args["Card 1 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Md Image Src"],
              alt: args["Card 1 Md Image Alt"],
            },
          },
          src: args["Card 1 Md Image Src"],
          alt: args["Card 1 Md Image Alt"],
          height: args["Card 1 Md Image Height"],
          width: args["Card 1 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Sm Image Src"],
              alt: args["Card 1 Sm Image Alt"],
            },
          },
          src: args["Card 1 Sm Image Src"],
          alt: args["Card 1 Sm Image Alt"],
          height: args["Card 1 Sm Image Height"],
          width: args["Card 1 Sm Image Width"],
        },
        videoHref: args["Card 1 Video Href"],
      },
      {
        title: args["Card 2 Title"],
        tag: args["Card 2 Tag"],
        ctaText: args["Card 2 CTA Text"],
        ctaHref: args["Card 2 CTA Href"],
        ctaTitle: args["Card 2 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 2 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Image Src"],
              alt: args["Card 2 Image Alt"],
            },
          },
          src: args["Card 2 Image Src"],
          alt: args["Card 2 Image Alt"],
          height: args["Card 2 Image Height"],
          width: args["Card 2 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Md Image Src"],
              alt: args["Card 2 Md Image Alt"],
            },
          },
          src: args["Card 2 Md Image Src"],
          alt: args["Card 2 Md Image Alt"],
          height: args["Card 2 Md Image Height"],
          width: args["Card 2 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Sm Image Src"],
              alt: args["Card 2 Sm Image Alt"],
            },
          },
          src: args["Card 2 Sm Image Src"],
          alt: args["Card 2 Sm Image Alt"],
          height: args["Card 2 Sm Image Height"],
          width: args["Card 2 Sm Image Width"],
        },
        videoHref: args["Card 2 Video Href"],
      },
      {
        title: args["Card 3 Title"],
        tag: args["Card 3 Tag"],
        ctaText: args["Card 3 CTA Text"],
        ctaHref: args["Card 3 CTA Href"],
        ctaTitle: args["Card 3 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 3 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 3 Image Src"],
              alt: args["Card 3 Image Alt"],
            },
          },
          src: args["Card 3 Image Src"],
          alt: args["Card 3 Image Alt"],
          height: args["Card 3 Image Height"],
          width: args["Card 3 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 3 Md Image Src"],
              alt: args["Card 3 Md Image Alt"],
            },
          },
          src: args["Card 3 Md Image Src"],
          alt: args["Card 3 Md Image Alt"],
          height: args["Card 3 Md Image Height"],
          width: args["Card 3 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 3 Sm Image Src"],
              alt: args["Card 3 Sm Image Alt"],
            },
          },
          src: args["Card 3 Sm Image Src"],
          alt: args["Card 3 Sm Image Alt"],
          height: args["Card 3 Sm Image Height"],
          width: args["Card 3 Sm Image Width"],
        },
        videoHref: args["Card 3 Video Href"],
      },
    ];
    
    return (
      <Default
        rendering={{
          componentName: "ProductCard",
          fields: {
            data: {
              item: {
                children: {
                  results: backendData.map((data, idx) => createProductCardStructure(data, idx)),
                },
              },
            },
          } as any,
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
          FieldNames: "ThreeCardsInARow",
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
          cardBackground: `{"Value":{"value":"${args["Card Background Color"]}"}}`,
        }}
      />
    );
  },
};

export const FourCards: Story = {
  args: {
    // Card 1 data
    "Card 1 Title": "The quick brown fox jumps.",
    "Card 1 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 1 CTA Text": "Buy Now",
    "Card 1 CTA Href": "/buy-1",
    "Card 1 CTA Title": "Buy Now",
    "Card 1 Override Action Style": "",
    "Card 1 Image Src": cardImage,
    "Card 1 Image Height": 200,
    "Card 1 Image Width": 300,
    "Card 1 Image Alt": "",
    "Card 1 Video Href": "",
    "Card 1 Md Image Src": "",
    "Card 1 Md Image Height": 0,
    "Card 1 Md Image Width": 0,
    "Card 1 Md Image Alt": "",
    "Card 1 Sm Image Src": "",
    "Card 1 Sm Image Height": 0,
    "Card 1 Sm Image Width": 0,
    "Card 1 Sm Image Alt": "",
    
    // Card 2 data
    "Card 2 Title": "The quick brown fox jumps.",
    "Card 2 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 2 CTA Text": "Buy Now",
    "Card 2 CTA Href": "/buy-2",
    "Card 2 CTA Title": "Buy Now",
    "Card 2 Override Action Style": "",
    "Card 2 Image Src": cardImage,
    "Card 2 Image Height": 200,
    "Card 2 Image Width": 300,
    "Card 2 Image Alt": "",
    "Card 2 Video Href": "",
    "Card 2 Md Image Src": "",
    "Card 2 Md Image Height": 0,
    "Card 2 Md Image Width": 0,
    "Card 2 Md Image Alt": "",
    "Card 2 Sm Image Src": "",
    "Card 2 Sm Image Height": 0,
    "Card 2 Sm Image Width": 0,
    "Card 2 Sm Image Alt": "",
    
    // Card 3 data
    "Card 3 Title": "The quick brown fox jumps.",
    "Card 3 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 3 CTA Text": "Buy Now",
    "Card 3 CTA Href": "/buy-3",
    "Card 3 CTA Title": "Buy Now",
    "Card 3 Override Action Style": "",
    "Card 3 Image Src": cardImage,
    "Card 3 Image Height": 200,
    "Card 3 Image Width": 300,
    "Card 3 Image Alt": "",
    "Card 3 Video Href": "",
    "Card 3 Md Image Src": "",
    "Card 3 Md Image Height": 0,
    "Card 3 Md Image Width": 0,
    "Card 3 Md Image Alt": "",
    "Card 3 Sm Image Src": "",
    "Card 3 Sm Image Height": 0,
    "Card 3 Sm Image Width": 0,
    "Card 3 Sm Image Alt": "",
    
    // Card 4 data
    "Card 4 Title": "The quick brown fox jumps.",
    "Card 4 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 4 CTA Text": "Buy Now",
    "Card 4 CTA Href": "/buy-4",
    "Card 4 CTA Title": "Buy Now",
    "Card 4 Override Action Style": "",
    "Card 4 Image Src": cardImage,
    "Card 4 Image Height": 200,
    "Card 4 Image Width": 300,
    "Card 4 Image Alt": "",
    "Card 4 Video Href": "",
    "Card 4 Md Image Src": "",
    "Card 4 Md Image Height": 0,
    "Card 4 Md Image Width": 0,
    "Card 4 Md Image Alt": "",
    "Card 4 Sm Image Src": "",
    "Card 4 Sm Image Height": 0,
    "Card 4 Sm Image Width": 0,
    "Card 4 Sm Image Alt": "",
    
    // Typography settings
    "Title Heading Level": "",
    "Title Font Size": "",
    "Tag Font Size": "",
    
    // Background settings
    "Background": "",
    "Card Background Color": "",
    
    "FieldNames": "FourCardsInARow",
  },
  render: (args) => {
    // Create card data individually like ContentCards example
    const backendData: CardData[] = [
      {
        title: args["Card 1 Title"],
        tag: args["Card 1 Tag"],
        ctaText: args["Card 1 CTA Text"],
        ctaHref: args["Card 1 CTA Href"],
        ctaTitle: args["Card 1 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 1 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Image Src"],
              alt: args["Card 1 Image Alt"],
            },
          },
          src: args["Card 1 Image Src"],
          alt: args["Card 1 Image Alt"],
          height: args["Card 1 Image Height"],
          width: args["Card 1 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Md Image Src"],
              alt: args["Card 1 Md Image Alt"],
            },
          },
          src: args["Card 1 Md Image Src"],
          alt: args["Card 1 Md Image Alt"],
          height: args["Card 1 Md Image Height"],
          width: args["Card 1 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 1 Sm Image Src"],
              alt: args["Card 1 Sm Image Alt"],
            },
          },
          src: args["Card 1 Sm Image Src"],
          alt: args["Card 1 Sm Image Alt"],
          height: args["Card 1 Sm Image Height"],
          width: args["Card 1 Sm Image Width"],
        },
        videoHref: args["Card 1 Video Href"],
      },
      {
        title: args["Card 2 Title"],
        tag: args["Card 2 Tag"],
        ctaText: args["Card 2 CTA Text"],
        ctaHref: args["Card 2 CTA Href"],
        ctaTitle: args["Card 2 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 2 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Image Src"],
              alt: args["Card 2 Image Alt"],
            },
          },
          src: args["Card 2 Image Src"],
          alt: args["Card 2 Image Alt"],
          height: args["Card 2 Image Height"],
          width: args["Card 2 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Md Image Src"],
              alt: args["Card 2 Md Image Alt"],
            },
          },
          src: args["Card 2 Md Image Src"],
          alt: args["Card 2 Md Image Alt"],
          height: args["Card 2 Md Image Height"],
          width: args["Card 2 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 2 Sm Image Src"],
              alt: args["Card 2 Sm Image Alt"],
            },
          },
          src: args["Card 2 Sm Image Src"],
          alt: args["Card 2 Sm Image Alt"],
          height: args["Card 2 Sm Image Height"],
          width: args["Card 2 Sm Image Width"],
        },
        videoHref: args["Card 2 Video Href"],
      },
      {
        title: args["Card 3 Title"],
        tag: args["Card 3 Tag"],
        ctaText: args["Card 3 CTA Text"],
        ctaHref: args["Card 3 CTA Href"],
        ctaTitle: args["Card 3 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 3 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 3 Image Src"],
              alt: args["Card 3 Image Alt"],
            },
          },
          src: args["Card 3 Image Src"],
          alt: args["Card 3 Image Alt"],
          height: args["Card 3 Image Height"],
          width: args["Card 3 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 3 Md Image Src"],
              alt: args["Card 3 Md Image Alt"],
            },
          },
          src: args["Card 3 Md Image Src"],
          alt: args["Card 3 Md Image Alt"],
          height: args["Card 3 Md Image Height"],
          width: args["Card 3 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 3 Sm Image Src"],
              alt: args["Card 3 Sm Image Alt"],
            },
          },
          src: args["Card 3 Sm Image Src"],
          alt: args["Card 3 Sm Image Alt"],
          height: args["Card 3 Sm Image Height"],
          width: args["Card 3 Sm Image Width"],
        },
        videoHref: args["Card 3 Video Href"],
      },
      {
        title: args["Card 4 Title"],
        tag: args["Card 4 Tag"],
        ctaText: args["Card 4 CTA Text"],
        ctaHref: args["Card 4 CTA Href"],
        ctaTitle: args["Card 4 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 4 Override Action Style"],
        mainImage: {
          jsonValue: {
            value: {
              src: args["Card 4 Image Src"],
              alt: args["Card 4 Image Alt"],
            },
          },
          src: args["Card 4 Image Src"],
          alt: args["Card 4 Image Alt"],
          height: args["Card 4 Image Height"],
          width: args["Card 4 Image Width"],
        },
        mainMdImage: {
          jsonValue: {
            value: {
              src: args["Card 4 Md Image Src"],
              alt: args["Card 4 Md Image Alt"],
            },
          },
          src: args["Card 4 Md Image Src"],
          alt: args["Card 4 Md Image Alt"],
          height: args["Card 4 Md Image Height"],
          width: args["Card 4 Md Image Width"],
        },
        mainSmImage: {
          jsonValue: {
            value: {
              src: args["Card 4 Sm Image Src"],
              alt: args["Card 4 Sm Image Alt"],
            },
          },
          src: args["Card 4 Sm Image Src"],
          alt: args["Card 4 Sm Image Alt"],
          height: args["Card 4 Sm Image Height"],
          width: args["Card 4 Sm Image Width"],
        },
        videoHref: args["Card 4 Video Href"],
      },
    ];
    
    return (
      <Default
        rendering={{
          componentName: "ProductCard",
          fields: {
            data: {
              item: {
                children: {
                  results: backendData.map((data, idx) => createProductCardStructure(data, idx)),
                },
              },
            },
          } as any,
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          tagFontSize: `{"Value":{"value":"${args["Tag Font Size"]}"}}`,
          FieldNames: "FourCardsInARow",
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
          cardBackground: `{"Value":{"value":"${args["Card Background Color"]}"}}`,
        }}
      />
    );
  },
};