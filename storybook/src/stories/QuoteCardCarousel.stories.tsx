import { Meta, StoryObj } from "@storybook/react";
import QuoteCardCarousel from "@components/layout/Testimonial/QuoteCardCarousel";
import { useState, useEffect } from "react";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_QUOTE_MARKS_COLOR_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const quoteLogo = "/images/QuoteCardImages/quotelogo.png";

interface CardDataProp {
  quote: { jsonValue: { value: string } };
  quoteAuthor: { jsonValue: { value: string } };
  quoteAuthorTag?: { jsonValue: { value: string } };
  quoteLogo?: {
    jsonValue: {
      value: {
        src: string;
        alt: string;
        height: string;
        width: string;
      };
    };
    src: string;
    alt: string;
    height: number;
    width: number;
  };
}

interface Fields {
  data: {
    item: {
      children: {
        results: CardDataProp[];
      };
    };
  };
}

interface StoryArgs {
  BackgroundColor: string;
  QuoteMarksColor: string;

  // Card 1
  Quote1: string;
  QuoteAuthor1: string;
  QuoteAuthorTag1: string;
  QuoteLogoSrc1: string;
  QuoteLogoAlt1: string;
  QuoteLogoHeight1: string;
  QuoteLogoWidth1: string;

  // Card 2
  Quote2: string;
  QuoteAuthor2: string;
  QuoteAuthorTag2: string;
  QuoteLogoSrc2: string;
  QuoteLogoAlt2: string;
  QuoteLogoHeight2: string;
  QuoteLogoWidth2: string;

  // Card 3
  Quote3: string;
  QuoteAuthor3: string;
  QuoteAuthorTag3: string;
  QuoteLogoSrc3: string;
  QuoteLogoAlt3: string;
  QuoteLogoHeight3: string;
  QuoteLogoWidth3: string;

  // Card 4
  Quote4: string;
  QuoteAuthor4: string;
  QuoteAuthorTag4: string;
  QuoteLogoSrc4: string;
  QuoteLogoAlt4: string;
  QuoteLogoHeight4: string;
  QuoteLogoWidth4: string;

  AnimationType: string;
  AnimationEasing: string;
  AnimationDuration: string;
  AnimationEnabled: boolean;
}

const createCardData = (data: CardDataProp[]): Fields => ({
  data: {
    item: {
      children: {
        results: data,
      },
    },
  },
});

const meta: Meta<StoryArgs> = {
  title: "Components/QuoteCardCarousel",
  argTypes: {
    BackgroundColor: {
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Carousel" },
    },
    QuoteMarksColor: {
      control: "select",
      options: GLOBAL_QUOTE_MARKS_COLOR_OPTIONS,
      table: { category: "Carousel" },
    },
    
    // Card 1 Controls
    Quote1: { control: "text", table: { category: "Card 1" } },
    QuoteAuthor1: { control: "text", table: { category: "Card 1" } },
    QuoteAuthorTag1: { control: "text", table: { category: "Card 1" } },
    QuoteLogoSrc1: { control: "text", table: { category: "Card 1" } },
    QuoteLogoAlt1: { control: "text", table: { category: "Card 1" } },
    QuoteLogoHeight1: { control: "text", table: { category: "Card 1" } },
    QuoteLogoWidth1: { control: "text", table: { category: "Card 1" } },
    
    // Card 2 Controls
    Quote2: { control: "text", table: { category: "Card 2" } },
    QuoteAuthor2: { control: "text", table: { category: "Card 2" } },
    QuoteAuthorTag2: { control: "text", table: { category: "Card 2" } },
    QuoteLogoSrc2: { control: "text", table: { category: "Card 2" } },
    QuoteLogoAlt2: { control: "text", table: { category: "Card 2" } },
    QuoteLogoHeight2: { control: "text", table: { category: "Card 2" } },
    QuoteLogoWidth2: { control: "text", table: { category: "Card 2" } },
    
    // Card 3 Controls
    Quote3: { control: "text", table: { category: "Card 3" } },
    QuoteAuthor3: { control: "text", table: { category: "Card 3" } },
    QuoteAuthorTag3: { control: "text", table: { category: "Card 3" } },
    QuoteLogoSrc3: { control: "text", table: { category: "Card 3" } },
    QuoteLogoAlt3: { control: "text", table: { category: "Card 3" } },
    QuoteLogoHeight3: { control: "text", table: { category: "Card 3" } },
    QuoteLogoWidth3: { control: "text", table: { category: "Card 3" } },
    
    // Card 4 Controls
    Quote4: { control: "text", table: { category: "Card 4" } },
    QuoteAuthor4: { control: "text", table: { category: "Card 4" } },
    QuoteAuthorTag4: { control: "text", table: { category: "Card 4" } },
    QuoteLogoSrc4: { control: "text", table: { category: "Card 4" } },
    QuoteLogoAlt4: { control: "text", table: { category: "Card 4" } },
    QuoteLogoHeight4: { control: "text", table: { category: "Card 4" } },
    QuoteLogoWidth4: { control: "text", table: { category: "Card 4" } },
    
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

type Story = StoryObj<StoryArgs>;

export const DynamicQuoteCardCarousel: Story = {
  args: {
    BackgroundColor: "",
    QuoteMarksColor: "",
    
    // Card 1
    Quote1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    QuoteAuthor1: "Firstname Lastname",
    QuoteAuthorTag1: "Full Company Title, Company",
    QuoteLogoSrc1: quoteLogo,
    QuoteLogoAlt1: "Quote logo description",
    QuoteLogoHeight1: "60",
    QuoteLogoWidth1: "60",
    
    // Card 2
    Quote2: "Another quote that can now be edited from controls.",
    QuoteAuthor2: "Another Author",
    QuoteAuthorTag2: "Another Tag",
    QuoteLogoSrc2: quoteLogo,
    QuoteLogoAlt2: "Another logo description",
    QuoteLogoHeight2: "60",
    QuoteLogoWidth2: "60",
    
    // Card 3
    Quote3: "Third quote with customizable content.",
    QuoteAuthor3: "Third Author",
    QuoteAuthorTag3: "Third Tag",
    QuoteLogoSrc3: quoteLogo,
    QuoteLogoAlt3: "Third logo description",
    QuoteLogoHeight3: "60",
    QuoteLogoWidth3: "60",
    
    // Card 4
    Quote4: "Fourth quote with editable text.",
    QuoteAuthor4: "Fourth Author",
    QuoteAuthorTag4: "Fourth Tag",
    QuoteLogoSrc4: quoteLogo,
    QuoteLogoAlt4: "Fourth logo description",
    QuoteLogoHeight4: "60",
    QuoteLogoWidth4: "60",
    
    AnimationType: "fade-up",
    AnimationEasing: "ease-in-out",
    AnimationDuration: "800",
    AnimationEnabled: true,
  },

  render: (args: StoryArgs) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );

    // Add state for background color changes
    const [bgKey, setBgKey] = useState(0);
    useEffect(() => {
      setBgKey((prevKey) => prevKey + 1);
    }, [args.BackgroundColor]);

    const cardData: CardDataProp[] = [
      {
        quote: { jsonValue: { value: args.Quote1 } },
        quoteAuthor: { jsonValue: { value: args.QuoteAuthor1 } },
        quoteAuthorTag: { jsonValue: { value: args.QuoteAuthorTag1 } },
        quoteLogo: {
          jsonValue: {
            value: {
              src: args.QuoteLogoSrc1,
              alt: args.QuoteLogoAlt1,
              height: args.QuoteLogoHeight1,
              width: args.QuoteLogoWidth1,
            },
          },
          src: args.QuoteLogoSrc1,
          alt: args.QuoteLogoAlt1,
          height: parseInt(args.QuoteLogoHeight1),
          width: parseInt(args.QuoteLogoWidth1),
        },
      },
      {
        quote: { jsonValue: { value: args.Quote2 } },
        quoteAuthor: { jsonValue: { value: args.QuoteAuthor2 } },
        quoteAuthorTag: { jsonValue: { value: args.QuoteAuthorTag2 } },
        quoteLogo: {
          jsonValue: {
            value: {
              src: args.QuoteLogoSrc2,
              alt: args.QuoteLogoAlt2,
              height: args.QuoteLogoHeight2,
              width: args.QuoteLogoWidth2,
            },
          },
          src: args.QuoteLogoSrc2,
          alt: args.QuoteLogoAlt2,
          height: parseInt(args.QuoteLogoHeight2),
          width: parseInt(args.QuoteLogoWidth2),
        },
      },
      {
        quote: { jsonValue: { value: args.Quote3 } },
        quoteAuthor: { jsonValue: { value: args.QuoteAuthor3 } },
        quoteAuthorTag: { jsonValue: { value: args.QuoteAuthorTag3 } },
        quoteLogo: {
          jsonValue: {
            value: {
              src: args.QuoteLogoSrc3,
              alt: args.QuoteLogoAlt3,
              height: args.QuoteLogoHeight3,
              width: args.QuoteLogoWidth3,
            },
          },
          src: args.QuoteLogoSrc3,
          alt: args.QuoteLogoAlt3,
          height: parseInt(args.QuoteLogoHeight3),
          width: parseInt(args.QuoteLogoWidth3),
        },
      },
      {
        quote: { jsonValue: { value: args.Quote4 } },
        quoteAuthor: { jsonValue: { value: args.QuoteAuthor4 } },
        quoteAuthorTag: { jsonValue: { value: args.QuoteAuthorTag4 } },
        quoteLogo: {
          jsonValue: {
            value: {
              src: args.QuoteLogoSrc4,
              alt: args.QuoteLogoAlt4,
              height: args.QuoteLogoHeight4,
              width: args.QuoteLogoWidth4,
            },
          },
          src: args.QuoteLogoSrc4,
          alt: args.QuoteLogoAlt4,
          height: parseInt(args.QuoteLogoHeight4),
          width: parseInt(args.QuoteLogoWidth4),
        },
      },
    ];

    return (
      <QuoteCardCarousel
        key={`${refreshKey}-bg${bgKey}`}
        {...aosAttributes}
        params={{
          backgroundColorVariant: `{"Value":{"value":"${args.BackgroundColor}"}}`,
          quoteMarksColorVariant: `{"Value":{"value":"${args.QuoteMarksColor}"}}`,
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        fields={{
          data: {
            item: {
              children: {
                results: cardData,
              },
            },
          },
        }}
      />
    );
  },
};
