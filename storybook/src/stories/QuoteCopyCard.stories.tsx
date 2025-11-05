import { Meta, StoryObj } from "@storybook/react";
import QuoteCopyCard from "@components/layout/QuoteCopyCard/QuoteCopyCard";
import { useState, useEffect } from "react";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_LAYOUT_OPTIONS,
  GLOBAL_MEDIA_SIZE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";
import LottieAnimationData from "./assets/LottieAnimationTest.json";

const mainImage = "/images/QuoteCardImages/main.png";
const quoteLogo = "/images/QuoteCardImages/quotelogo.png";
const cardVideo = "/videos/video.mp4";

interface CardData {
  title: string;
  tag: string;
  quote: string;
  quoteAuthor: string;
  quoteAuthorTag: string;
  ctaText: string;
  ctaHref: string;
  ctaTitle: string;
  backgroundColor: string;
  foregroundColor: string;
  overrideActionStyle: string;
  mainImageSrc: string;
  mainImageAlt: string;
  mainImageWidth: number;
  mainImageHeight: number;
  quoteLogoSrc: string;
  quoteLogoAlt: string;
  quoteLogoWidth: number;
  quoteLogoHeight: number;
  titleHeadingLevel: string;
  titleFontSize: string;
  tagFontSize: string;
  layoutOption: string;
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: boolean;
  videoSrc: string;
  mediaSize: string;
  focusXDesktop: string;
  focusYDesktop: string;
  focusXTablet: string;
  focusYTablet: string;
  focusXMobile: string;
  focusYMobile: string;
  lottieJsonData?: string;
}

const createCardStructure = (data: CardData) => ({
  title: { jsonValue: { value: data.title } },
  tag: { jsonValue: { value: data.tag } },
  quote: { jsonValue: { value: data.quote } },
  quoteAuthor: { jsonValue: { value: data.quoteAuthor } },
  quoteAuthorTag: { jsonValue: { value: data.quoteAuthorTag } },
  ctaTitle: { jsonValue: { value: data.ctaTitle } },
  ctaLink: {
    jsonValue: {
      value: {
        text: data.ctaText,
        href: data.ctaHref,
        class: "",
        id: "{8137ACC6-6ACF-490D-95B0-01F0840B1DCF}",
        querystring: "",
        anchor: "",
        target: "",
        title: data.ctaTitle,
        linktype: "internal",
      },
    },
  },
  overrideActionStyle: {
    targetItem: {
      value: {
        jsonValue: { value: data.overrideActionStyle },
      },
    },
  },
  mainImage: {
    src: data.mainImageSrc,
    alt: data.mainImageAlt,
    jsonValue: {
      value: {
        src: data.mainImageSrc,
        alt: data.mainImageAlt,
        width: data.mainImageWidth,
        height: data.mainImageHeight,
      },
    },
  },
  quoteLogo: {
    src: data.quoteLogoSrc,
    alt: data.quoteLogoAlt,
    jsonValue: {
      value: {
        src: data.quoteLogoSrc,
        alt: data.quoteLogoAlt,
        width: data.quoteLogoWidth,
        height: data.quoteLogoHeight,
      },
    },
  },
  backgroundColorVariant: {
    targetItem: {
      value: {
        jsonValue: { value: data.backgroundColor },
      },
    },
  },
  foregroundColorVariant: {
    targetItem: {
      value: {
        jsonValue: { value: data.foregroundColor },
      },
    },
  },
  titleHeadingLevel: {
    jsonValue: { value: data.titleHeadingLevel },
  },
  titleFontSize: {
    jsonValue: { value: data.titleFontSize },
  },
  tagFontSize: {
    jsonValue: { value: data.tagFontSize },
  },
  layoutOption: {
    jsonValue: { value: data.layoutOption },
  },
  animationType: {
    jsonValue: { value: data.animationType },
  },
  animationEasing: {
    jsonValue: { value: data.animationEasing },
  },
  animationDuration: {
    jsonValue: { value: data.animationDuration },
  },
  animationEnabled: {
    jsonValue: { value: data.animationEnabled },
  },
  mainVideo: {
    jsonValue: {
      value: {
        href: data.videoSrc,
      },
    },
  },
  focusXDesktop: { jsonValue: { value: data.focusXDesktop } },
  focusYDesktop: { jsonValue: { value: data.focusYDesktop } },
  focusXTablet: { jsonValue: { value: data.focusXTablet } },
  focusYTablet: { jsonValue: { value: data.focusYTablet } },
  focusXMobile: { jsonValue: { value: data.focusXMobile } },
  focusYMobile: { jsonValue: { value: data.focusYMobile } },
  mediaSize: {
    targetItem: {
      Value: {
        jsonValue: {
          value: data.mediaSize,
        },
      },
    },
  },
  lottieJsonData: {
    jsonValue: {
      value: data.lottieJsonData,
    },
  },
});

interface StoryArgs {
  Title: string;
  Tag: string;
  Quote: string;
  QuoteAuthor: string;
  QuoteAuthorTag: string;
  CtaText: string;
  CtaHref: string;
  CtaTitle: string;
  OverrideActionStyle: string;
  BackgroundColor: string;
  ForegroundColor: string;
  MainImageSrc: string;
  MainImageAlt: string;
  MainImageWidth: number;
  MainImageHeight: number;
  QuoteLogoSrc: string;
  QuoteLogoAlt: string;
  QuoteLogoWidth: number;
  QuoteLogoHeight: number;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  TagFontSize: string;
  LayoutOption: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
  VideoSrc: string;
  MediaSize: string;
  FocusXDesktop: string;
  FocusYDesktop: string;
  FocusXTablet: string;
  FocusYTablet: string;
  FocusXMobile: string;
  FocusYMobile: string;
  LottieJsonData: string;
}

const meta: Meta<StoryArgs> = {
  title: "Components/QuoteCopyCard",
  argTypes: {
    Title: { control: "text", table: { category: "Card" } },
    Tag: { control: "text", table: { category: "Card" } },
    Quote: { control: "text", table: { category: "Card" } },
    QuoteAuthor: { control: "text", table: { category: "Card" } },
    QuoteAuthorTag: { control: "text", table: { category: "Card" } },
    CtaText: { control: "text", table: { category: "Card" } },
    CtaHref: { control: "text", table: { category: "Card" } },
    CtaTitle: { control: "text", table: { category: "Card" } },
    OverrideActionStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Card" },
    },
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    ForegroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    MainImageAlt: { control: "text", table: { category: "Media" } },
    MainImageWidth: { control: "number", table: { category: "Media" } },
    MainImageHeight: { control: "number", table: { category: "Media" } },
    QuoteLogoAlt: { control: "text", table: { category: "Media" } },
    QuoteLogoWidth: { control: "number", table: { category: "Media" } },
    QuoteLogoHeight: { control: "number", table: { category: "Media" } },
    QuoteLogoSrc: {
      control: "text",
      table: { category: "Media" },
      description: "URL for the quote logo image",
    },
    VideoSrc: { control: "text", table: { category: "Media" } },
    TitleHeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TitleFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TagFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    LayoutOption: {
      control: "select",
      options: GLOBAL_LAYOUT_OPTIONS,
      table: { category: "Layout" },
    },
    AnimationType: {
      control: "select",
      options: GLOBAL_ANIMATION_OPTIONS,
      table: { category: "Animation" },
    },
    AnimationEasing: {
      control: "select",
      options: GLOBAL_EASING_OPTIONS,
      table: { category: "Animation" },
    },
    AnimationDuration: {
      control: "text",
      description: "Enter duration in milliseconds (e.g. 1000, 2000, etc)",
      table: { category: "Animation" },
    },
    AnimationEnabled: {
      control: "boolean",
      table: { category: "Animation" },
    },
    MainImageSrc: {
      control: "text",
      table: { category: "Media" },
      description: "URL for the main image",
    },
    MediaSize: {
      control: "select",
      options: GLOBAL_MEDIA_SIZE_OPTIONS,
      table: { category: "Media" },
      description: "Size option for media display",
    },
    FocusXDesktop: {
      control: "text",
      table: { category: "Media Focus" },
      description: "Focus point X for desktop (0-100)",
    },
    FocusYDesktop: {
      control: "text",
      table: { category: "Media Focus" },
      description: "Focus point Y for desktop (0-100)",
    },
    FocusXTablet: {
      control: "text",
      table: { category: "Media Focus" },
      description: "Focus point X for tablet (0-100)",
    },
    FocusYTablet: {
      control: "text",
      table: { category: "Media Focus" },
      description: "Focus point Y for tablet (0-100)",
    },
    FocusXMobile: {
      control: "text",
      table: { category: "Media Focus" },
      description: "Focus point X for mobile (0-100)",
    },
    FocusYMobile: {
      control: "text",
      table: { category: "Media Focus" },
      description: "Focus point Y for mobile (0-100)",
    },
    LottieJsonData: {
      name: "Lottie JSON Data",
      control: "text",
      description: "Enter Lottie animation JSON data",
      table: { category: "Animation" },
    },
  },
};

export default meta;

type Story = StoryObj<StoryArgs>;

export const DynamicQuoteCopyCard: Story = {
  args: {
    Title: "Quote Copy Card",
    Tag: "Flows reesizing scrolling figma reesizing prototype inspect component ellipse. Layer team underline align figjam frame edit flatten. Rectangle arrange library background layer vector. Connection device vertical style stroke. Edit rotate rotate arrange link rotate vector.<br/><br/>Draft stroke vertical comment italic frame. Move flatten ellipse underline device. Overflow variant frame export strikethrough line hand. Export move auto blur style star slice outline export.</p>",
    Quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    QuoteAuthor: "Firstname Lastname",
    QuoteAuthorTag: "Full Company Title, Company",
    CtaText: "Learn more",
    CtaHref: "/quote/cta",
    CtaTitle: "Learn more",
    OverrideActionStyle: "",
    BackgroundColor: "",
    ForegroundColor: "",
    MainImageSrc: mainImage,
    MainImageAlt: "Main image description",
    MainImageWidth: 800,
    MainImageHeight: 600,
    QuoteLogoSrc: quoteLogo,
    QuoteLogoAlt: "Quote logo description",
    QuoteLogoWidth: 60,
    QuoteLogoHeight: 60,
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    LayoutOption: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    VideoSrc: cardVideo,
    MediaSize: "",
    FocusXDesktop: "",
    FocusYDesktop: "",
    FocusXTablet: "",
    FocusYTablet: "",
    FocusXMobile: "",
    FocusYMobile: "",
  },

  render: (args: StoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    // Force re-render when background color changes
    const [bgKey, setBgKey] = useState(0);
    useEffect(() => {
      setBgKey((prevKey) => prevKey + 1);
    }, [args.BackgroundColor]);

    // Add state for video source changes
    const [videoKey, setVideoKey] = useState(0);

    // Watch for video source changes and media/focus point changes
    useEffect(() => {
      setVideoKey((prev) => prev + 1);
    }, [
      args.VideoSrc,
      args.MediaSize,
      args.FocusXDesktop,
      args.FocusYDesktop,
      args.FocusXTablet,
      args.FocusYTablet,
      args.FocusXMobile,
      args.FocusYMobile,
    ]);

    const backendData: CardData = {
      title: args.Title,
      tag: args.Tag,
      quote: args.Quote,
      quoteAuthor: args.QuoteAuthor,
      quoteAuthorTag: args.QuoteAuthorTag,
      ctaText: args.CtaText,
      ctaHref: args.CtaHref,
      ctaTitle: args.CtaTitle,
      backgroundColor: args.BackgroundColor,
      foregroundColor: args.ForegroundColor,
      overrideActionStyle: args.OverrideActionStyle,
      mainImageSrc: args.MainImageSrc,
      mainImageAlt: args.MainImageAlt,
      mainImageWidth: args.MainImageWidth,
      mainImageHeight: args.MainImageHeight,
      quoteLogoSrc: args.QuoteLogoSrc,
      quoteLogoAlt: args.QuoteLogoAlt,
      quoteLogoWidth: args.QuoteLogoWidth,
      quoteLogoHeight: args.QuoteLogoHeight,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      tagFontSize: args.TagFontSize,
      layoutOption: args.LayoutOption,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
      videoSrc: args.VideoSrc,
      mediaSize: args.MediaSize,
      focusXDesktop: args.FocusXDesktop,
      focusYDesktop: args.FocusYDesktop,
      focusXTablet: args.FocusXTablet,
      focusYTablet: args.FocusYTablet,
      focusXMobile: args.FocusXMobile,
      focusYMobile: args.FocusYMobile,
      lottieJsonData: args.LottieJsonData,
    };

    return (
      <QuoteCopyCard
        key={`${refreshKey}-${args.LayoutOption}-bg${bgKey}-video${videoKey}`}
        {...aosAttributes}
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
          foregroundColorVariant: JSON.stringify({
            Value: { value: args.ForegroundColor },
          }),
          titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
          titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
          tagFontSize: `{"Value":{"value":"${args.TagFontSize}"}}`,
          Styles: args.LayoutOption,
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
          mediaSize: JSON.stringify({
            Value: { value: args.MediaSize },
          }),
          focusXDesktop: JSON.stringify({
            jsonValue: { value: args.FocusXDesktop },
          }),
          focusYDesktop: JSON.stringify({
            jsonValue: { value: args.FocusYDesktop },
          }),
          focusXTablet: JSON.stringify({
            jsonValue: { value: args.FocusXTablet },
          }),
          focusYTablet: JSON.stringify({
            jsonValue: { value: args.FocusYTablet },
          }),
          focusXMobile: JSON.stringify({
            jsonValue: { value: args.FocusXMobile },
          }),
          focusYMobile: JSON.stringify({
            jsonValue: { value: args.FocusYMobile },
          }),
        }}
        rendering={{
          fields: {
            data: {
              item: createCardStructure(backendData),
            },
          },
        }}
      />
    );
  },
};
export const QuoteCopyCardLottie: Story = {
  ...DynamicQuoteCopyCard,
  args: {
    ...DynamicQuoteCopyCard.args,
    LottieJsonData: JSON.stringify(LottieAnimationData),
  },
};
