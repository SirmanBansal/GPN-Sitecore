import { Meta, StoryObj } from "@storybook/react";
import FeatureVerticalVideo from "components/layout/FeatureVerticalVideo/featureVerticalVideo.tsx";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const Backgroundimage = "/FeatureVerticalvideo/Background.svg";
const VideoSrc = "/videos/video.mp4";

interface ImageData {
  title: string;
  subTitle: string;
  tag: string;
  details: string;
  backgroundImage: {
    src: string;
  };
  backgroundMdImage: {
    src: string;
  };
  backgroundSmImage: {
    src: string;
  };
  mainVideo: string;
  vidyardId: string;
  showVideoInModal: boolean;
}

const createItemStructure = (data: ImageData) => ({
  title: { jsonValue: { value: data.title } },
  subTitle: { jsonValue: { value: data.subTitle } },
  tag: { jsonValue: { value: data.tag } },
  details: { jsonValue: { value: data.details } },
  backgroundImage: {
    src: data.backgroundImage.src,
  },
  backgroundMdImage: {
    src: data.backgroundMdImage.src,
  },
  backgroundSmImage: {
    src: data.backgroundSmImage.src,
  },
  mainVideo: { jsonValue: { value: { href: data.mainVideo } } },
  vidyardId: { jsonValue: { value: data.vidyardId } },
  showVideoInModal: { jsonValue: { value: data.showVideoInModal } },
});

const meta: Meta = {
  title: "Components/FeatureVerticalVideo",
  component: FeatureVerticalVideo,
  argTypes: {
    Title: { control: "text", table: { category: "Content" } },
    Tag: { control: "text", table: { category: "Content" } },
    SubTitle: { control: "text", table: { category: "Content" } },
    Details: { control: "text", table: { category: "Content" } },

    BackgroundImageSrc: { control: "text", table: { category: "Background" } },
    BackgroundMdImageSrc: {
      control: "text",
      table: { category: "Background" },
    },
    BackgroundSmImageSrc: {
      control: "text",
      table: { category: "Background" },
    },

    MainVideo: { control: "text", table: { category: "Video" } },
    VidyardVideo: { control: "text", table: { category: "Video" } },

    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Background" },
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
    DescriptionFontSize: {
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    TitleHeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    SubTiTitleHeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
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
    params: { table: { disable: true }, control: { disable: true } },
    fields: { table: { disable: true }, control: { disable: true } },
  },
};

export default meta;

type Story = StoryObj;

export const DynamicFeatureVerticalVideo: Story = {
  args: {
    Title: "The quick brown fox jumps over the lazy dog once more",
    SubTitle: "The quick brown fox jumps over the lazy dog once more",
    Tag: "Image vertical group draft outline italic boolean object link. Asset scrolling device layout group move vertical..",
    Details:
      "<p>ector italic vector plugin subtract overflow plugin. Shadow pencil move line stroke asset italic list follower duplicate. Prototype library overflow bullet hand underline edit flatten effect move. Layout text figma undo scale component hand rectangle outline. Effect figjam arrow arrange flows fill team pen. Bullet  layout team component blur move bold device slice scale. <p>",
    BackgroundColor: "",
    TitleFontSize: "",
    TagFontSize: "",
    DescriptionFontSize: "",
    BackgroundImageSrc: Backgroundimage,
    BackgroundMdImageSrc: "",
    BackgroundSmImageSrc: "",
    MainVideo: VideoSrc,
    VidyardVideo: "",
    TitleHeadingLevel: "",
    SubTiTitleHeadingLevel: "",
    showVideoInModal: false,
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
  },

  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );
    const backendData: ImageData = {
      title: args.Title,
      subTitle: args.SubTitle,
      tag: args.Tag,
      details: args.Details,
      backgroundImage: {
        src: args.BackgroundImageSrc,
      },
      backgroundMdImage: {
        src: args.BackgroundMdImageSrc,
      },
      backgroundSmImage: {
        src: args.BackgroundSmImageSrc,
      },
      mainVideo: args.MainVideo,
      vidyardId: args.VidyardVideo,
      showVideoInModal: args.showVideoInModal,
    };

    return (
      <FeatureVerticalVideo
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
          titleFontSize: JSON.stringify({
            Value: { value: args.TitleFontSize },
          }),
          tagFontSize: JSON.stringify({
            Value: { value: args.TagFontSize },
          }),
          descriptionFontSize: JSON.stringify({
            Value: { value: args.DescriptionFontSize },
          }),
          titleHeadingLevel: JSON.stringify({
            Value: { value: args.TitleHeadingLevel },
          }),
          subTitleLevel: JSON.stringify({
            Value: { value: args.SubTiTitleHeadingLevel },
          }),
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        fields={{
          data: {
            item: createItemStructure(backendData),
          },
        }}
      />
    );
  },
};
