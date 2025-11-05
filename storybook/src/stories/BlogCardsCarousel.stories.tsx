import { Meta, StoryObj } from "@storybook/react";
import { Default as BlogCardCarousel } from "@components/layout/BlogCardCarousel/BlogCardsCarousel";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const MainImage = "/images/BlogCard/Blogcard.png";
const MainVideo = "/videos/video.mp4";

interface BlogCardData {
  title: string;
  details: string;
  staticBlogPifType: string;
  StaticBlogPifTypeLink: string;
  staticBusinessSize: string;
  staticCategories: string;
  blogLink: string;
  mainVideo: string;
  mainImage: string;
  mainMdImage: string;
  mainSmImage: string;
  altMainImage: string;
}

const createBlogCardStructure = (data: BlogCardData) => ({
  title: { jsonValue: { value: data.title } },
  details: { jsonValue: { value: data.details } },
  staticBlogPifType: { jsonValue: { value: data.staticBlogPifType } },
  StaticBlogPifTypeLink: {
    jsonValue: {
      value: {
        href: data.StaticBlogPifTypeLink,
      },
    },
  },
  staticBusinessSize: { jsonValue: { value: data.staticBusinessSize } },
  staticCategories: { jsonValue: { value: data.staticCategories } },
  blogLink: {
    jsonValue: {
      value: {
        href: data.blogLink,
      },
    },
  },
  mainImage: {
    src: data.mainImage,
    jsonValue: {
      value: {
        src: data.mainImage,
        alt: data.altMainImage,
      },
    },
  },
  mainMdImage: {
    src: data.mainMdImage,
    jsonValue: {
      value: {
        src: data.mainMdImage,
      },
    },
  },
  mainSmImage: {
    src: data.mainSmImage,
    jsonValue: {
      value: {
        src: data.mainSmImage,
      },
    },
  },
  mainVideo: { jsonValue: { value: { href: data.mainVideo } } },
});

interface BlogCardCarouselArgs {
  MainTitle: string;
  Tag: string;
  BackgroundColor: string;
  TitleHeadingLevel: string;
  TitleFontSize: string;
  TagFontSize: string;
  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
  CTATitle: string;
  CTALink: string;
  CTAStyle: string;
  [key: string]: any; // For card properties
}

const meta: Meta<typeof BlogCardCarousel> = {
  title: "Components/BlogCardCarousel",
  component: BlogCardCarousel,
  argTypes: {
    MainTitle: {
      name: "Title",
      control: "text",
      table: { category: "Content" },
    },
    Tag: {
      name: "Tag",
      control: "text",
      table: { category: "Content" },
    },
    ...["Card 1", "Card 2", "Card 3"].reduce<
      Record<
        string,
        {
          control: string | { type: string; options: string[] };
          table: { category: string };
        }
      >
    >((acc, card) => {
      acc[`${card} Title`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      acc[`${card} Details`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      acc[`${card} BlogPType`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      acc[`${card} Business Size`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      acc[`${card} Categories`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      acc[`${card} Blog Link`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      acc[`${card} BlogPTypeLink`] = {
        control: "text",
        table: { category: "Card Content" },
      };
      acc[`${card} Main Image`] = {
        control: "text",
        table: { category: "Image" },
      };
      acc[`${card} Main Md Image`] = {
        control: "text",
        table: { category: "Image" },
      };
      acc[`${card} Main Sm Image`] = {
        control: "text",
        table: { category: "Image" },
      };
      acc[`${card} Main video`] = {
        control: "text",
        table: { category: "Video" },
      };
      acc[`${card} Main Image Alt`] = {
        control: "text",
        table: { category: "Image" },
      };
      return acc;
    }, {}),
    CTATitle: { control: "text", table: { category: "CTA" } },
    CTALink: { control: "text", table: { category: "CTA" } },
    CTAStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "CTA" },
    },
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Background Color" },
    },
    TitleHeadingLevel: {
      name: "Title Heading (H1-H6)",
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
      name: "Tag Font Size",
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

type Story = StoryObj<typeof BlogCardCarousel>;

export const Default: Story = {
  args: {
    "Card 1 Title": "Digital Transformation in Banking",
    "Card 1 Details":
      "Exploring how digital transformation is reshaping the banking industry...",
    "Card 1 BlogPType": "Industry Insights",
    "Card 1 Business Size": "Enterprise",
    "Card 1 Categories": "Banking, Technology",
    "Card 1 Blog Link": "/blog/digital-transformation-banking",
    "Card 1 BlogPTypeLink": "",
    "Card 1 Main Image": MainImage,
    "Card 1 Main Md Image": "",
    "Card 1 Main Sm Image": "",
    "Card 1 Main Image Alt": "Main Image",
    "Card 1 Main video": MainVideo,
    "Card 2 Title": "Future of Payments",
    "Card 2 Details":
      "A deep dive into emerging payment technologies and trends...",
    "Card 2 BlogPType": "Technology",
    "Card 2 Business Size": "All Sizes",
    "Card 2 Categories": "Payments, Innovation",
    "Card 2 Blog Link": "/blog/future-of-payments",
    "Card 2 BlogPTypeLink": "/blog/digital-transformation-banking",
    "Card 2 Main Image": MainImage,
    "Card 2 Main Md Image": "",
    "Card 2 Main Sm Image": "",
    "Card 2 Main Image Alt": "Main Image",
    "Card 2 Main video": "",
    "Card 3 Title": "Cybersecurity Best Practices",
    "Card 3 Details":
      "Essential security measures for financial institutions...",
    "Card 3 BlogPType": "Security",
    "Card 3 Business Size": "Enterprise",
    "Card 3 Categories": "Security, Compliance",
    "Card 3 Blog Link": "/blog/cybersecurity-best-practices",
    "Card 3 BlogPTypeLink": "/blog/digital-transformation-banking",
    "Card 3 Main Image": MainImage,
    "Card 3 Main Md Image": "",
    "Card 3 Main Sm Image": "",
    "Card 3 Main Image Alt": "Main Image",
    "Card 3 Main video": "",
    MainTitle: "Stay ahead of change",
    Tag: `Subscribe to <a href="/components"> Payments in Focus</a>, to keep up with our latest insights.`,
    BackgroundColor: "",
    TitleHeadingLevel: "",
    TitleFontSize: "",
    TagFontSize: "",
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,
    CTATitle: "Subscribe now",
    CTALink: "https://www.google.com",
    CTAStyle: "",
  },
  render: (args: BlogCardCarouselArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    const blogCardsData: BlogCardData[] = [
      {
        title: args["Card 1 Title"],
        details: args["Card 1 Details"],
        staticBlogPifType: args["Card 1 BlogPType"],
        staticBusinessSize: args["Card 1 Business Size"],
        staticCategories: args["Card 1 Categories"],
        blogLink: args["Card 1 Blog Link"],
        StaticBlogPifTypeLink: args["Card 1 BlogPTypeLink"],
        mainImage: args["Card 1 Main Image"],
        mainMdImage: args["Card 1 Main Md Image"],
        mainSmImage: args["Card 1 Main Sm Image"],
        mainVideo: args["Card 1 Main video"],
        altMainImage: args["Card 1 Main Image Alt"],
      },
      {
        title: args["Card 2 Title"],
        details: args["Card 2 Details"],
        staticBlogPifType: args["Card 2 BlogPType"],
        staticBusinessSize: args["Card 2 Business Size"],
        staticCategories: args["Card 2 Categories"],
        blogLink: args["Card 2 Blog Link"],
        StaticBlogPifTypeLink: args["Card 2 BlogPTypeLink"],
        mainImage: args["Card 2 Main Image"],
        mainMdImage: args["Card 2 Main Md Image"],
        mainSmImage: args["Card 2 Main Sm Image"],
        mainVideo: args["Card 2 Main video"],
        altMainImage: args["Card 2 Main Image Alt"],
      },
      {
        title: args["Card 3 Title"],
        details: args["Card 3 Details"],
        staticBlogPifType: args["Card 3 BlogPType"],
        staticBusinessSize: args["Card 3 Business Size"],
        staticCategories: args["Card 3 Categories"],
        blogLink: args["Card 3 Blog Link"],
        StaticBlogPifTypeLink: args["Card 3 BlogPTypeLink"],
        mainImage: args["Card 3 Main Image"],
        mainMdImage: args["Card 3 Main Md Image"],
        mainSmImage: args["Card 3 Main Sm Image"],
        mainVideo: args["Card 3 Main video"],
        altMainImage: args["Card 3 Main Image Alt"],
      },
    ];

    return (
      <BlogCardCarousel
        key={`${refreshKey}`}
        {...aosAttributes}
        fields={{
          data: {
            item: {
              title: {
                jsonValue: {
                  value: args.MainTitle,
                },
              },
              tag: {
                jsonValue: {
                  value: args.Tag,
                },
              },
              ctaTitle: {
                jsonValue: {
                  value: args.CTATitle,
                },
              },
              ctaLink: {
                jsonValue: {
                  value: {
                    href: args.CTALink,
                  },
                },
              },
              overrideActionStyle: {
                targetItem: {
                  value: {
                    jsonValue: {
                      value: args.CTAStyle,
                    },
                  },
                },
              },
              children: {
                results: blogCardsData.map(createBlogCardStructure),
              },
            },
          },
        }}
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: args.BackgroundColor },
          }),
          titleHeadingLevel: `{"Value":{"value":"${args.TitleHeadingLevel}"}}`,
          titleFontSize: JSON.stringify({
            Value: { value: args.TitleFontSize },
          }),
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
