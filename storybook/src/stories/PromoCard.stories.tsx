import { Meta, StoryObj } from "@storybook/react";
import PromoCards from "@components/layout/PromoCard/PromoCard";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
} from "@storybook-options";

const cardImage= "/images/PromoCard/promocard.png"
const cardVideo = "/videos/big_bunny.mp4";

interface CardData {
  title: string;
  tag: string;
  details: string;
  ctaText: string;
  ctaHref: string;
  ctaTitle: string;
  backgroundColor: string;
  overrideActionStyle: string;
  imageSrc: string;
  imageHeight: number;
  imageWidth: number;
  imageAlt: string;
  videoHref: string;
}

const createPromoCardStructure = (data: CardData, idx: number) => ({
  id: `${idx + 1}`,
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: data.details } },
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
  mainImage: {
    jsonValue: {
      value: {
        src: data.imageSrc,
        alt: data.imageAlt,
        width: data.imageWidth,
        height: data.imageHeight,
      },
    },
    src: data.imageSrc,
    alt: data.imageAlt,
    height: data.imageHeight,
    width: data.imageWidth,
  },
  mainMdImage: {
    jsonValue: {
      value: {
        src: data.imageSrc,
        alt: data.imageAlt,
        width: data.imageWidth,
        height: data.imageHeight,
      },
    },
    src: data.imageSrc,
    alt: data.imageAlt,
    height: data.imageHeight,
    width: data.imageWidth,
  },
  mainSmImage: {
    jsonValue: {
      value: {
        src: data.imageSrc,
        alt: data.imageAlt,
        width: data.imageWidth,
        height: data.imageHeight,
      },
    },
    src: data.imageSrc,
    alt: data.imageAlt,
    height: data.imageHeight,
    width: data.imageWidth,
  },
  mainVideo: { jsonValue: { value: { href: data.videoHref } } },
  vidyardId: { jsonValue: { value: "" } },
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
  "Card 1 Details": string;
  "Card 1 CTA Text": string;
  "Card 1 CTA Href": string;
  "Card 1 CTA Title": string;
  "Card 1 Override Action Style": string;
  "Card 1 Image Src": string;
  "Card 1 Image Height": number;
  "Card 1 Image Width": number;
  "Card 1 Image Alt": string;
  "Card 1 Video Href": string;
  
  // Card 2 data
  "Card 2 Title": string;
  "Card 2 Tag": string;
  "Card 2 Details": string;
  "Card 2 CTA Text": string;
  "Card 2 CTA Href": string;
  "Card 2 CTA Title": string;
  "Card 2 Override Action Style": string;
  "Card 2 Image Src": string;
  "Card 2 Image Height": number;
  "Card 2 Image Width": number;
  "Card 2 Image Alt": string;
  "Card 2 Video Href": string;
  
  // Card 3 data
  "Card 3 Title": string;
  "Card 3 Tag": string;
  "Card 3 Details": string;
  "Card 3 CTA Text": string;
  "Card 3 CTA Href": string;
  "Card 3 CTA Title": string;
  "Card 3 Override Action Style": string;
  "Card 3 Image Src": string;
  "Card 3 Image Height": number;
  "Card 3 Image Width": number;
  "Card 3 Image Alt": string;
  "Card 3 Video Href": string;
  
  // Card 4 data
  "Card 4 Title": string;
  "Card 4 Tag": string;
  "Card 4 Details": string;
  "Card 4 CTA Text": string;
  "Card 4 CTA Href": string;
  "Card 4 CTA Title": string;
  "Card 4 Override Action Style": string;
  "Card 4 Image Src": string;
  "Card 4 Image Height": number;
  "Card 4 Image Width": number;
  "Card 4 Image Alt": string;
  "Card 4 Video Href": string;
  
  // Typography settings
  "Title Heading Level": string;
  "Title Font Size": string;
  "Description Font Size": string;
  
  // Background and layout settings
  "Background": string;
  "FieldNames"?: string;
}

const meta: Meta<StoryArgs> = {
  title: "Components/Promo Card",
  argTypes: {
    // Card controls - listed first
    ...["Card 1", "Card 2"].reduce<Record<string, { control: any; table: { category: string } }>>(
      (acc, card) => {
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
        acc[`${card} Image Src`] = { control: "text", table: { category: card } };
        acc[`${card} Image Height`] = { control: "number", table: { category: card } };
        acc[`${card} Image Width`] = { control: "number", table: { category: card } };
        acc[`${card} Image Alt`] = { control: "text", table: { category: card } };
        acc[`${card} Video Href`] = { control: "text", table: { category: card } };
        return acc;
      },
      {}
    ),
    
    // Card 3 controls
    ...["Card 3"].reduce<Record<string, { control: any; table: { category: string }; if: { arg: string; neq: string } }>>(
      (acc, card) => {
        acc[`${card} Title`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} Tag`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} Details`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} CTA Text`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} CTA Href`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} CTA Title`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} Override Action Style`] = {
          control: "select",
          options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' }
        };
        acc[`${card} Image Src`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} Image Height`] = { 
          control: "number", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} Image Width`] = { 
          control: "number", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} Image Alt`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        acc[`${card} Video Href`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', neq: 'TwoCardInRow' } 
        };
        return acc;
      },
      {}
    ),
    
    // Card 4 controls
    ...["Card 4"].reduce<Record<string, { control: any; table: { category: string }; if: { arg: string; eq: string } }>>(
      (acc, card) => {
        acc[`${card} Title`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} Tag`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} Details`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} CTA Text`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} CTA Href`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} CTA Title`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} Override Action Style`] = {
          control: "select",
          options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' }
        };
        acc[`${card} Image Src`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} Image Height`] = { 
          control: "number", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} Image Width`] = { 
          control: "number", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} Image Alt`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        acc[`${card} Video Href`] = { 
          control: "text", 
          table: { category: card },
          if: { arg: 'FieldNames', eq: 'FourCardInRow' } 
        };
        return acc;
      },
      {}
    ),
    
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
    "Description Font Size": {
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
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const TwoCards: Story = {
  args: {
    // Card 1 data
    "Card 1 Title": "The quick brown fox jumps.",
    "Card 1 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 1 Details": "",
    "Card 1 CTA Text": "Learn More",
    "Card 1 CTA Href": "/learn-more-1",
    "Card 1 CTA Title": "Learn More",
    "Card 1 Override Action Style": "",
    "Card 1 Image Src": cardImage,
    "Card 1 Image Height": 156,
    "Card 1 Image Width": 312,
    "Card 1 Image Alt": "Promo card image",
    "Card 1 Video Href": cardVideo,
    
    // Card 2 data
    "Card 2 Title": "The quick brown fox jumps.",
    "Card 2 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 2 Details": "",
    "Card 2 CTA Text": "Learn More",
    "Card 2 CTA Href": "/learn-more-2",
    "Card 2 CTA Title": "Learn More",
    "Card 2 Override Action Style": "",
    "Card 2 Image Src": cardImage,
    "Card 2 Image Height": 156,
    "Card 2 Image Width": 312,
    "Card 2 Image Alt": "Promo card image",
    "Card 2 Video Href": cardVideo,
    
    // Typography settings
    "Title Heading Level": "",
    "Title Font Size": "",
    "Description Font Size": "",
    
    // Background settings
    "Background": "",
    
    "FieldNames": "TwoCardInRow",
  },
  render: (args) => {
    // Create card data individually
    const backendData: CardData[] = [
      {
        title: args["Card 1 Title"],
        tag: args["Card 1 Tag"],
        details: args["Card 1 Details"],
        ctaText: args["Card 1 CTA Text"],
        ctaHref: args["Card 1 CTA Href"],
        ctaTitle: args["Card 1 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 1 Override Action Style"],
        imageSrc: args["Card 1 Image Src"],
        imageHeight: args["Card 1 Image Height"],
        imageWidth: args["Card 1 Image Width"],
        imageAlt: args["Card 1 Image Alt"],
        videoHref: args["Card 1 Video Href"],
      },
      {
        title: args["Card 2 Title"],
        tag: args["Card 2 Tag"],
        details: args["Card 2 Details"],
        ctaText: args["Card 2 CTA Text"],
        ctaHref: args["Card 2 CTA Href"],
        ctaTitle: args["Card 2 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 2 Override Action Style"],
        imageSrc: args["Card 2 Image Src"],
        imageHeight: args["Card 2 Image Height"],
        imageWidth: args["Card 2 Image Width"],
        imageAlt: args["Card 2 Image Alt"],
        videoHref: args["Card 2 Video Href"],
      },
    ];
    
    return (
      <PromoCards
        rendering={{
          componentName: "PromoCard",
          params: {
            titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
            descriptionFontSize: `{"Value":{"value":"${args["Description Font Size"]}"}}`,
            FieldNames: "TwoCardInRow",
            titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
            backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
          },
          fields: {
            data: {
              item: {
                children: {
                  results: backendData.map((data, idx) => createPromoCardStructure(data, idx)),
                },
              },
            },
          } as any,
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          descriptionFontSize: `{"Value":{"value":"${args["Description Font Size"]}"}}`,
          FieldNames: "TwoCardInRow",
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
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
    "Card 1 Details": "",
    "Card 1 CTA Text": "Learn More",
    "Card 1 CTA Href": "/learn-more-1",
    "Card 1 CTA Title": "Learn More",
    "Card 1 Override Action Style": "",
    "Card 1 Image Src": cardImage,
    "Card 1 Image Height": 156,
    "Card 1 Image Width": 312,
    "Card 1 Image Alt": "Promo card image",
    "Card 1 Video Href": cardVideo,
    
    // Card 2 data
    "Card 2 Title": "The quick brown fox jumps.",
    "Card 2 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 2 Details": "",
    "Card 2 CTA Text": "Learn More",
    "Card 2 CTA Href": "/learn-more-2",
    "Card 2 CTA Title": "Learn More",
    "Card 2 Override Action Style": "",
    "Card 2 Image Src": cardImage,
    "Card 2 Image Height": 156,
    "Card 2 Image Width": 312,
    "Card 2 Image Alt": "Promo card image",
    "Card 2 Video Href": cardVideo,
    
    // Card 3 data
    "Card 3 Title": "The quick brown fox jumps.",
    "Card 3 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 3 Details": "",
    "Card 3 CTA Text": "Learn More",
    "Card 3 CTA Href": "/learn-more-3",
    "Card 3 CTA Title": "Learn More",
    "Card 3 Override Action Style": "",
    "Card 3 Image Src": cardImage,
    "Card 3 Image Height": 156,
    "Card 3 Image Width": 312,
    "Card 3 Image Alt": "Promo card image",
    "Card 3 Video Href": cardVideo,
    
    // Typography settings
    "Title Heading Level": "",
    "Title Font Size": "",
    "Description Font Size": "",
    
    // Background settings
    "Background": "",
    
    "FieldNames": "ThreeCardInRow",
  },
  render: (args) => {
    // Create card data individually
    const backendData: CardData[] = [
      {
        title: args["Card 1 Title"],
        tag: args["Card 1 Tag"],
        details: args["Card 1 Details"],
        ctaText: args["Card 1 CTA Text"],
        ctaHref: args["Card 1 CTA Href"],
        ctaTitle: args["Card 1 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 1 Override Action Style"],
        imageSrc: args["Card 1 Image Src"],
        imageHeight: args["Card 1 Image Height"],
        imageWidth: args["Card 1 Image Width"],
        imageAlt: args["Card 1 Image Alt"],
        videoHref: args["Card 1 Video Href"],
      },
      {
        title: args["Card 2 Title"],
        tag: args["Card 2 Tag"],
        details: args["Card 2 Details"],
        ctaText: args["Card 2 CTA Text"],
        ctaHref: args["Card 2 CTA Href"],
        ctaTitle: args["Card 2 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 2 Override Action Style"],
        imageSrc: args["Card 2 Image Src"],
        imageHeight: args["Card 2 Image Height"],
        imageWidth: args["Card 2 Image Width"],
        imageAlt: args["Card 2 Image Alt"],
        videoHref: args["Card 2 Video Href"],
      },
      {
        title: args["Card 3 Title"],
        tag: args["Card 3 Tag"],
        details: args["Card 3 Details"],
        ctaText: args["Card 3 CTA Text"],
        ctaHref: args["Card 3 CTA Href"],
        ctaTitle: args["Card 3 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 3 Override Action Style"],
        imageSrc: args["Card 3 Image Src"],
        imageHeight: args["Card 3 Image Height"],
        imageWidth: args["Card 3 Image Width"],
        imageAlt: args["Card 3 Image Alt"],
        videoHref: args["Card 3 Video Href"],
      },
    ];
    
    return (
      <PromoCards
        rendering={{
          componentName: "PromoCard",
          params: {
            titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
            descriptionFontSize: `{"Value":{"value":"${args["Description Font Size"]}"}}`,
            FieldNames: "ThreeCardInRow",
            titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
            backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
          },
          fields: {
            data: {
              item: {
                children: {
                  results: backendData.map((data, idx) => createPromoCardStructure(data, idx)),
                },
              },
            },
          } as any,
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          descriptionFontSize: `{"Value":{"value":"${args["Description Font Size"]}"}}`,
          FieldNames: "ThreeCardInRow",
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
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
    "Card 1 Details": "",
    "Card 1 CTA Text": "Learn More",
    "Card 1 CTA Href": "/learn-more-1",
    "Card 1 CTA Title": "Learn More",
    "Card 1 Override Action Style": "",
    "Card 1 Image Src": cardImage,
    "Card 1 Image Height": 156,
    "Card 1 Image Width": 312,
    "Card 1 Image Alt": "Promo card image",
    "Card 1 Video Href": cardVideo,
    
    // Card 2 data
    "Card 2 Title": "The quick brown fox jumps.",
    "Card 2 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 2 Details": "",
    "Card 2 CTA Text": "Learn More",
    "Card 2 CTA Href": "/learn-more-2",
    "Card 2 CTA Title": "Learn More",
    "Card 2 Override Action Style": "",
    "Card 2 Image Src": cardImage,
    "Card 2 Image Height": 156,
    "Card 2 Image Width": 312,
    "Card 2 Image Alt": "Promo card image",
    "Card 2 Video Href": cardVideo,
    
    // Card 3 data
    "Card 3 Title": "The quick brown fox jumps.",
    "Card 3 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 3 Details": "",
    "Card 3 CTA Text": "Learn More",
    "Card 3 CTA Href": "/learn-more-3",
    "Card 3 CTA Title": "Learn More",
    "Card 3 Override Action Style": "",
    "Card 3 Image Src": cardImage,
    "Card 3 Image Height": 156,
    "Card 3 Image Width": 312,
    "Card 3 Image Alt": "Promo card image",
    "Card 3 Video Href": cardVideo,
    
    // Card 4 data
    "Card 4 Title": "The quick brown fox jumps.",
    "Card 4 Tag": "The quick brown fox jumps over the lazy dog",
    "Card 4 Details": "",
    "Card 4 CTA Text": "Learn More",
    "Card 4 CTA Href": "/learn-more-4",
    "Card 4 CTA Title": "Learn More",
    "Card 4 Override Action Style": "",
    "Card 4 Image Src": cardImage,
    "Card 4 Image Height": 156,
    "Card 4 Image Width": 312,
    "Card 4 Image Alt": "Promo card image",
    "Card 4 Video Href": cardVideo,
    
    // Typography settings
    "Title Heading Level": "",
    "Title Font Size": "",
    "Description Font Size": "",
    
    // Background settings
    "Background": "",
    
    "FieldNames": "FourCardInRow",
  },
  render: (args) => {
    // Create card data individually
    const backendData: CardData[] = [
      {
        title: args["Card 1 Title"],
        tag: args["Card 1 Tag"],
        details: args["Card 1 Details"],
        ctaText: args["Card 1 CTA Text"],
        ctaHref: args["Card 1 CTA Href"],
        ctaTitle: args["Card 1 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 1 Override Action Style"],
        imageSrc: args["Card 1 Image Src"],
        imageHeight: args["Card 1 Image Height"],
        imageWidth: args["Card 1 Image Width"],
        imageAlt: args["Card 1 Image Alt"],
        videoHref: args["Card 1 Video Href"],
      },
      {
        title: args["Card 2 Title"],
        tag: args["Card 2 Tag"],
        details: args["Card 2 Details"],
        ctaText: args["Card 2 CTA Text"],
        ctaHref: args["Card 2 CTA Href"],
        ctaTitle: args["Card 2 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 2 Override Action Style"],
        imageSrc: args["Card 2 Image Src"],
        imageHeight: args["Card 2 Image Height"],
        imageWidth: args["Card 2 Image Width"],
        imageAlt: args["Card 2 Image Alt"],
        videoHref: args["Card 2 Video Href"],
      },
      {
        title: args["Card 3 Title"],
        tag: args["Card 3 Tag"],
        details: args["Card 3 Details"],
        ctaText: args["Card 3 CTA Text"],
        ctaHref: args["Card 3 CTA Href"],
        ctaTitle: args["Card 3 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 3 Override Action Style"],
        imageSrc: args["Card 3 Image Src"],
        imageHeight: args["Card 3 Image Height"],
        imageWidth: args["Card 3 Image Width"],
        imageAlt: args["Card 3 Image Alt"],
        videoHref: args["Card 3 Video Href"],
      },
      {
        title: args["Card 4 Title"],
        tag: args["Card 4 Tag"],
        details: args["Card 4 Details"],
        ctaText: args["Card 4 CTA Text"],
        ctaHref: args["Card 4 CTA Href"],
        ctaTitle: args["Card 4 CTA Title"],
        backgroundColor: "",
        overrideActionStyle: args["Card 4 Override Action Style"],
        imageSrc: args["Card 4 Image Src"],
        imageHeight: args["Card 4 Image Height"],
        imageWidth: args["Card 4 Image Width"],
        imageAlt: args["Card 4 Image Alt"],
        videoHref: args["Card 4 Video Href"],
      },
    ];
    
    return (
      <PromoCards
        rendering={{
          componentName: "PromoCard",
          params: {
            titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
            descriptionFontSize: `{"Value":{"value":"${args["Description Font Size"]}"}}`,
            FieldNames: "FourCardInRow",
            titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
            backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
          },
          fields: {
            data: {
              item: {
                children: {
                  results: backendData.map((data, idx) => createPromoCardStructure(data, idx)),
                },
              },
            },
          } as any,
        }}
        params={{
          titleFontSize: `{"Value":{"value":"${args["Title Font Size"]}"}}`,
          descriptionFontSize: `{"Value":{"value":"${args["Description Font Size"]}"}}`,
          FieldNames: "FourCardInRow",
          titleHeadingLevel: `{"Value":{"value":"${args["Title Heading Level"]}"}}`,
          backgroundColorVariant: `{"Value":{"value":"${args["Background"]}"}}`,
        }}
      />
    );
  },
}; 