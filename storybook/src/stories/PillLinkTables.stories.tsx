import { Meta, StoryObj } from "@storybook/react";
import { useState, useEffect } from "react";
import { Offset_Center_6_by_4_Image_To_Link_Pill } from "@components/layout/PillLinkTable/PillLinkTable";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_LAYOUT_OPTIONS,
  GLOBAL_MEDIA_SIZE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";
import LottieAnimationData from "./assets/LottieAnimationTest.json";
const image = "/images/PillLinkTable/PillLink.png";
const video = "/videos/video.mp4";
interface PillLinkTableData {
  title: string;
  tag: string;
  details: string;
  ctaText1: string;
  ctaHref1: string;
  ctaTitle1: string;
  ctaText2: string;
  ctaHref2: string;
  ctaTitle2: string;
  ctaText3: string;
  ctaHref3: string;
  ctaTitle3: string;
  backgroundColor: string;
  imageSrc: string;
  videoSrc: string;
  mediaAlt: string;
  titleHeadingLevel: string;
  titleFontSize: string;
  descriptionFontSize: string;
  tagFontSize: string;
  layoutOption: string;
  animationType: string;
  animationEasing: string;
  animationDuration: string;
  animationEnabled: boolean;
  lottieJsonData: string;
  mediaSize: string;
  focusXDesktop: string;
  focusYDesktop: string;
  focusXTablet: string;
  focusYTablet: string;
  focusXMobile: string;
  focusYMobile: string;
}

const createPillLinkTableStructure = (data: PillLinkTableData) => {
  // Create base structure
  const structure = {
    title: { jsonValue: { value: data.title } },
    tag: { jsonValue: { value: data.tag } },
    details: { jsonValue: { value: data.details } },
    ctas: {
      results: [
        {
          id: "1",
          cta: {
            jsonValue: {
              value: {
                text: data.ctaText1,
                href: data.ctaHref1,
                title: data.ctaTitle1,
                linktype: "internal",
              },
            },
          },
        },
        {
          id: "2",
          cta: {
            jsonValue: {
              value: {
                text: data.ctaText2,
                href: data.ctaHref2,
                title: data.ctaTitle2,
                linktype: "internal",
              },
            },
          },
        },
        {
          id: "3",
          cta: {
            jsonValue: {
              value: {
                text: data.ctaText3,
                href: data.ctaHref3,
                title: data.ctaTitle3,
                linktype: "internal",
              },
            },
          },
        },
      ],
    },
    backgroundColorVariant: {
      targetItem: {
        value: {
          jsonValue: { value: data.backgroundColor },
        },
      },
    },
    titleHeadingLevel: {
      jsonValue: { value: data.titleHeadingLevel },
    },
    titleFontSize: {
      jsonValue: { value: data.titleFontSize },
    },
    descriptionFontSize: {
      jsonValue: { value: data.descriptionFontSize },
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
    // Set up image properties
    mainImage: {
      jsonValue: {
        value: {
          src: data.imageSrc,
          alt: data.mediaAlt,
          width: 600,
          height: 400,
        },
      },
      // Direct src property for picture source elements
      src: data.imageSrc,
      alt: data.mediaAlt,
    },
    // Set up video properties
    mainVideo: {
      jsonValue: {
        value: {
          href: data.videoSrc,
        },
      },
    },
    lottieJsonData: {
      jsonValue: {
        value: data.lottieJsonData,
      },
    },
    // Optional focus values that GPImage might use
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
  };

  return structure;
};

interface StoryArgs {
  Title: string;
  Tag: string;
  Details: string;
  CtaText1: string;
  CtaHref1: string;
  CtaTitle1: string;
  CtaText2: string;
  CtaHref2: string;
  CtaTitle2: string;
  CtaText3: string;
  CtaHref3: string;
  CtaTitle3: string;
  Background: string;
  ImageSrc: string;
  VideoSrc: string;
  MediaAlt: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  DescriptionFontSize: string;
  TagFontSize: string;
  LayoutOption: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
  LottieJsonData: string;
  MediaSize: string;
  FocusXDesktop: string;
  FocusYDesktop: string;
  FocusXTablet: string;
  FocusYTablet: string;
  FocusXMobile: string;
  FocusYMobile: string;
}

const meta: Meta<StoryArgs> = {
  title: "Components/PillLinkTable",
  argTypes: {
    Title: {
      name: "Title Text",
      control: "text",
      table: { category: "Table" },
    },
    Tag: {
      name: "Tag Text",
      control: "text",
      table: { category: "Table" },
    },
    Details: {
      name: "Description Text",
      control: "text",
      table: { category: "Table" },
    },
    CtaText1: {
      name: "Button 1 Text",
      control: "text",
      table: { category: "Table" },
    },
    CtaHref1: {
      name: "Button 1 Link",
      control: "text",
      table: { category: "Table" },
    },
    CtaTitle1: {
      name: "Button 1 Title",
      control: "text",
      table: { category: "Table" },
    },
    CtaText2: {
      name: "Button 2 Text",
      control: "text",
      table: { category: "Table" },
    },
    CtaHref2: {
      name: "Button 2 Link",
      control: "text",
      table: { category: "Table" },
    },
    CtaTitle2: {
      name: "Button 2 Title",
      control: "text",
      table: { category: "Table" },
    },
    CtaText3: {
      name: "Button 3 Text",
      control: "text",
      table: { category: "Table" },
    },
    CtaHref3: {
      name: "Button 3 Link",
      control: "text",
      table: { category: "Table" },
    },
    CtaTitle3: {
      name: "Button 3 Title",
      control: "text",
      table: { category: "Table" },
    },
    Background: {
      name: "Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    ImageSrc: {
      name: "Image Source",
      control: "text",
      table: { category: "Media" },
    },
    VideoSrc: {
      name: "Video Source",
      control: "text",
      table: { category: "Media" },
    },
    MediaAlt: {
      name: "Media Alt Text",
      control: "text",
      table: { category: "Media" },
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
    LayoutOption: {
      name: "layoutOption",
      control: "select",
      options: GLOBAL_LAYOUT_OPTIONS,
      table: { category: "Layout" },
    },
    LottieJsonData: {
      name: "Lottie JSON Data",
      control: "text",
      description: "Enter Lottie animation JSON data",
      table: { category: "Animation" },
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
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const DynamicPillLinkTable: Story = {
  args: {
    Title: "Pill Link Table",
    Tag: "Pill Link Table Tag",
    Details:
      "The Pill Link Table component displays data in a table format where each row includes pill-shaped links for interactive navigation or categorization.",
    CtaText1: "Learn More",
    CtaHref1: "/pill-link-table/cta1",
    CtaTitle1: "Discover More",
    CtaText2: "",
    CtaHref2: "",
    CtaTitle2: "",
    CtaText3: "",
    CtaHref3: "",
    CtaTitle3: "",
    Background: "",
    ImageSrc: image,
    VideoSrc: video,
    MediaAlt: "Sample media",
    LayoutOption: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    LottieJsonData: "",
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

    // Add state for video source changes
    const [videoKey, setVideoKey] = useState(0);

    // Watch for video source changes
    useEffect(() => {
      setVideoKey((prev) => prev + 1);
    }, [args.VideoSrc]);

    const backendData: PillLinkTableData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      ctaText1: args.CtaText1,
      ctaHref1: args.CtaHref1,
      ctaTitle1: args.CtaTitle1,
      ctaText2: args.CtaText2,
      ctaHref2: args.CtaHref2,
      ctaTitle2: args.CtaTitle2,
      ctaText3: args.CtaText3,
      ctaHref3: args.CtaHref3,
      ctaTitle3: args.CtaTitle3,
      backgroundColor: args.Background,
      imageSrc: args.ImageSrc,
      videoSrc: args.VideoSrc,
      mediaAlt: args.MediaAlt,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      descriptionFontSize: args.DescriptionFontSize,
      tagFontSize: args.TagFontSize,
      layoutOption: args.LayoutOption,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
      lottieJsonData: args.LottieJsonData,
      mediaSize: args.MediaSize,
      focusXDesktop: args.FocusXDesktop,
      focusYDesktop: args.FocusYDesktop,
      focusXTablet: args.FocusXTablet,
      focusYTablet: args.FocusYTablet,
      focusXMobile: args.FocusXMobile,
      focusYMobile: args.FocusYMobile,
    };

    // Force re-render when background color changes
    const [bgKey, setBgKey] = useState(0);
    useEffect(() => {
      setBgKey((prevKey) => prevKey + 1);
    }, [args.Background]);

    return (
      <Offset_Center_6_by_4_Image_To_Link_Pill
        key={`${refreshKey}-${args.LayoutOption}-bg${bgKey}-video${videoKey}`}
        {...aosAttributes}
        params={{
          backgroundColorVariant: `{"Value":{"value":"${args.Background}"}}`,
          titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
          titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
          descriptionFontSize: `{"Value":{"value":"${args.DescriptionFontSize}"}}`,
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
        fields={{
          componentName: "PillLinkTable",
          pageEditing: false,
          data: {
            item: createPillLinkTableStructure(backendData),
          },
        }}
      />
    );
  },
};

export const DynamicPillLinkTableWithLottie: Story = {
  args: {
    Title: "Pill Link Table with Lottie",
    Tag: "Animated Pill Link",
    Details:
      "This variant of the Pill Link Table component includes Lottie animation support for enhanced visual interaction.",
    CtaText1: "Learn More",
    CtaHref1: "/pill-link-table/animated/cta1",
    CtaTitle1: "Discover More",
    CtaText2: "",
    CtaHref2: "",
    CtaTitle2: "",
    CtaText3: "",
    CtaHref3: "",
    CtaTitle3: "",
    Background: "",
    ImageSrc: "",
    VideoSrc: "",
    MediaAlt: "Lottie Animation",
    LayoutOption: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    LottieJsonData: JSON.stringify(LottieAnimationData),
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

    const [videoKey, setVideoKey] = useState(0);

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

    const backendData: PillLinkTableData = {
      title: args.Title,
      tag: args.Tag,
      details: args.Details,
      ctaText1: args.CtaText1,
      ctaHref1: args.CtaHref1,
      ctaTitle1: args.CtaTitle1,
      ctaText2: args.CtaText2,
      ctaHref2: args.CtaHref2,
      ctaTitle2: args.CtaTitle2,
      ctaText3: args.CtaText3,
      ctaHref3: args.CtaHref3,
      ctaTitle3: args.CtaTitle3,
      backgroundColor: args.Background,
      imageSrc: args.ImageSrc,
      videoSrc: args.VideoSrc,
      mediaAlt: args.MediaAlt,
      titleHeadingLevel: args.TitleHeadingLevel,
      titleFontSize: args.TitleFontSize,
      descriptionFontSize: args.DescriptionFontSize,
      tagFontSize: args.TagFontSize,
      layoutOption: args.LayoutOption,
      animationType: args.AnimationType,
      animationEasing: args.AnimationEasing,
      animationDuration: args.AnimationDuration,
      animationEnabled: args.AnimationEnabled,
      lottieJsonData: args.LottieJsonData,
      mediaSize: args.MediaSize,
      focusXDesktop: args.FocusXDesktop,
      focusYDesktop: args.FocusYDesktop,
      focusXTablet: args.FocusXTablet,
      focusYTablet: args.FocusYTablet,
      focusXMobile: args.FocusXMobile,
      focusYMobile: args.FocusYMobile,
    };

    return (
      <Offset_Center_6_by_4_Image_To_Link_Pill
        {...aosAttributes}
        params={{
          backgroundColorVariant: `{"Value":{"value":"${args.Background}"}}`,
          titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
          titleFontSize: `{"Value":{"value":"${args.TitleFontSize}"}}`,
          descriptionFontSize: `{"Value":{"value":"${args.DescriptionFontSize}"}}`,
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
        fields={{
          componentName: "PillLinkTable",
          pageEditing: false,
          data: {
            item: createPillLinkTableStructure(backendData),
          },
        }}
      />
    );
  },
};

DynamicPillLinkTableWithLottie.storyName = "With Lottie Animation";
DynamicPillLinkTableWithLottie.parameters = {
  docs: {
    description: {
      story:
        "A variant of the Pill Link Table that supports Lottie animations. Use the Lottie JSON Data control to provide animation data.",
    },
  },
};
