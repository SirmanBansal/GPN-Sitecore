import { Meta, StoryObj } from "@storybook/react";
import { Default as CaseStudyCarousel } from "@components/layout/CaseStudyCarousel/CaseStudyCarousel";
import {
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_ANIMATION_OPTIONS,
  GLOBAL_EASING_OPTIONS,
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
} from "@storybook-options";
import { useAosAnimation } from "@utils/aosHelper";

const SampleImages = {
  mainImage1: "/images/CaseStudyCarousel/MainImage1.png",
  mainImage2: "/images/CaseStudyCarousel/MainImage2.png",
  mainImage3: "/images/CaseStudyCarousel/MainImage3.png",
  overlayLogo1: "/images/CaseStudyCarousel/OverlayLogo1.svg",
  overlayLogo2: "/images/CaseStudyCarousel/OverlayLogo2.svg",
  overlayLogo3: "/images/CaseStudyCarousel/OverlayLogo3.svg",
  backgroundImage: "/images/CaseStudyCarousel/companylogo.png",
};

interface CaseStudyCardData {
  ownerName: string;
  ownerAddress: string;
  overlayLogo: string;
  categoryTag: string;
  details: string;
  tag: string;
  title: string;
  ctaTitle: string;
  ctaLink: string;
  overrideActionStyle: string;
  backgroundImage: string;
  backgroundMdImage: string;
  backgroundSmImage: string;
  mainImage: string;
  mainMdImage: string;
  mainSmImage: string;
}

const createCaseStudyStructure = (data: {
  title: string;
  details: string;
  ctaTitle: string;
  ctaLink: string;
  overrideActionStyle: string;
  cards: CaseStudyCardData[];
}) => ({
  data: {
    item: {
      title: { jsonValue: { value: data.title } },
      details: { jsonValue: { value: data.details } },
      ctaTitle: { jsonValue: { value: data.ctaTitle } },
      ctaLink: {
        jsonValue: {
          value: {
            href: data.ctaLink,
            text: data.ctaTitle,
            linktype: "internal",
          },
        },
      },
      overrideActionStyle: {
        targetItem: {
          value: {
            jsonValue: {
              value: data.overrideActionStyle,
            },
          },
        },
      },
      caseStudyCards: {
        results: data.cards.map((card) => ({
          ownerName: { jsonValue: { value: card.ownerName } },
          ownerAddress: { jsonValue: { value: card.ownerAddress } },
          overlayLogo: {
            src: card.overlayLogo,
            jsonValue: {
              value: {
                src: card.overlayLogo,
              },
            },
          },
          categoryTag: { jsonValue: { value: card.categoryTag } },
          details: { jsonValue: { value: card.details } },
          tag: { jsonValue: { value: card.tag } },
          title: { jsonValue: { value: card.title } },
          ctaTitle: { jsonValue: { value: card.ctaTitle } },
          ctaLink: {
            jsonValue: {
              value: {
                href: card.ctaLink,
                text: card.ctaTitle,
                linktype: "internal",
              },
            },
          },
          overrideActionStyle: {
            targetItem: {
              value: {
                jsonValue: {
                  value: card.overrideActionStyle,
                },
              },
            },
          },
          backgroundImage: {
            src: card.backgroundImage,
            jsonValue: {
              value: {
                src: card.backgroundImage,
                alt: "Background Image",
              },
            },
          },
          backgroundMdImage: {
            src: card.backgroundMdImage,
            jsonValue: {
              value: {
                src: card.backgroundMdImage,
                alt: "Background Image",
              },
            },
          },
          backgroundSmImage: {
            src: card.backgroundSmImage,
            jsonValue: {
              value: {
                src: card.backgroundSmImage,
                alt: "Background Image",
              },
            },
          },
          mainImage: {
            src: card.mainImage,
            jsonValue: {
              value: {
                src: card.mainImage,
                alt: "Main Image",
              },
            },
          },
          mainMdImage: {
            src: card.mainMdImage,
            jsonValue: {
              value: {
                src: card.mainMdImage,
                alt: "Main Image",
              },
            },
          },
          mainSMImage: {
            src: card.mainSmImage,
            jsonValue: {
              value: {
                src: card.mainSmImage,
                alt: "Main Image",
              },
            },
          },
        })),
      },
    },
  },
});

const meta: Meta = {
  title: "Components/CaseStudyCarousel",
  component: CaseStudyCarousel,
  argTypes: {
    Title: {
      control: "text",
      table: { category: "Main Content" },
    },
    Details: {
      control: "text",
      table: { category: "Main Content" },
    },
    Background: {
      name: "Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Layout" },
    },
    HeadingLevel: {
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    MainCTATitle: {
      control: "text",
      table: { category: "Main CTA" },
    },
    MainCTALink: {
      control: "text",
      table: { category: "Main CTA" },
    },
    MainCTAOverrideActionStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      table: { category: "Main CTA" },
    },
    IsBottomTrayEnabled: {
      control: "boolean",
      table: { category: "Layout" },
    },
    ...["Card 1", "Card 2", "Card 3", "Card 4"].reduce<Record<string, any>>(
      (acc, card) => {
        acc[`${card} Details`] = { control: "text", table: { category: card } };
        acc[`${card} Owner Address`] = {
          control: "text",
          table: { category: card },
        };
        acc[`${card} Category Tag`] = {
          control: "text",
          table: { category: card },
        };
        acc[`${card} CTA Title`] = {
          control: "text",
          table: { category: card },
        };
        acc[`${card} CTA Link`] = {
          control: "text",
          table: { category: card },
        };
        acc[`${card} Override Action Style`] = {
          control: "select",
          options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
          table: { category: card },
        };
        acc[`${card} Background Image`] = {
          name: `${card} Company Logo`,
          control: "text",
          table: { category: card },
        };
        acc[`${card} Main Image`] = {
          control: "text",
          table: { category: card },
        };
        acc[`${card} Main Md Image`] = {
          control: "text",
          table: { category: card },
        };
        acc[`${card} Main Sm Image`] = {
          control: "text",
          table: { category: card },
        };
        acc[`${card} Overlay Logo`] = {
          control: "text",
          table: { category: card },
        };
        return acc;
      },
      {}
    ),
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
    rendering: { table: { disable: true }, control: { disable: true } },
  },
};
export default meta;
type Story = StoryObj;

export const DefaultCaseStudy: Story = {
  args: {
    Title: "Whatever your business, we’re here to help you build it",
    Details:
      "From mechanics to hairdressers, and electricians to coffee vans, we help businesses of all kinds take payments. Chat to us one-to-one to make sure you’re kitted out with the best tech for your industry.",
    HeadingLevel: "",
    MainCTATitle: "Talk to sales",
    MainCTALink: "/case-studies",
    MainCTAOverrideActionStyle: "",
    IsBottomTrayEnabled: true,
    AnimationType: "",
    AnimationEasing: "",
    AnimationDuration: "",
    AnimationEnabled: true,

    "Card 1 Details":
      "“The [Terminal Plus] POS system helps bring the business together in all aspects. You can manage food costs, employees labor hours, check sales throughout the day and use it for payroll. We have to say, it was one of the better things we've done since we bought the place.”",
    "Card 1 Owner Address": "Full Company Title, Company",
    "Card 1 Category Tag": "Mobile/Retail",
    "Card 1 Background Image": SampleImages.backgroundImage,
    "Card 1 CTA Title": "Explore restaurant solutions",
    "Card 1 CTA Link": "/case-study-1",
    "Card 1 Override Action Style": "",
    "Card 1 Main Image": SampleImages.mainImage1,
    "Card 1 Main Md Image": "",
    "Card 1 Main Sm Image": "",
    "Card 1 Background Md Image": "",
    "Card 1 Background Sm Image": "",
    "Card 1 Overlay Logo": SampleImages.overlayLogo1,

    "Card 2 Details":
      "“The [Terminal Plus] POS system helps bring the business together in all aspects. You can manage food costs, employees labor hours, check sales throughout the day and use it for payroll. We have to say, it was one of the better things we've done since we bought the place.”",
    "Card 2 Owner Address": "Full Company Title, Company",
    "Card 2 Category Tag": "Barber",
    "Card 2 Background Image": SampleImages.backgroundImage,
    "Card 2 CTA Title": "Explore restaurant solutions",
    "Card 2 CTA Link": "/case-study-2",
    "Card 2 Override Action Style": "",
    "Card 2 Main Image": SampleImages.mainImage2,
    "Card 2 Overlay Logo": SampleImages.overlayLogo2,
    "Card 2 Main Md Image": "",
    "Card 2 Main Sm Image": "",
    "Card 2 Background Md Image": "",
    "Card 2 Background Sm Image": "",

    "Card 3 Details":
      "“The [Terminal Plus] POS system helps bring the business together in all aspects. You can manage food costs, employees labor hours, check sales throughout the day and use it for payroll. We have to say, it was one of the better things we've done since we bought the place.”",
    "Card 3 Owner Address": "Full Company Title, Company",
    "Card 3 Category Tag": "Cafe/Bakery",
    "Card 3 Background Image": SampleImages.backgroundImage,
    "Card 3 CTA Title": "Explore restaurant solutions",
    "Card 3 CTA Link": "/case-study-3",
    "Card 3 Override Action Style": "",
    "Card 3 Main Image": SampleImages.mainImage3,
    "Card 3 Overlay Logo": SampleImages.overlayLogo3,
    "Card 3 Main Md Image": "",
    "Card 3 Main Sm Image": "",
    "Card 3 Background Md Image": "",
    "Card 3 Background Sm Image": "",

    "Card 4 Details":
      "“The [Terminal Plus] POS system helps bring the business together in all aspects. You can manage food costs, employees labor hours, check sales throughout the day and use it for payroll. We have to say, it was one of the better things we've done since we bought the place.”",
    "Card 4 Owner Address": "Full Company Title, Company",
    "Card 4 Category Tag": "Cafe/Bakery",
    "Card 4 Background Image": SampleImages.backgroundImage,
    "Card 4 CTA Title": "Explore restaurant solutions",
    "Card 4 CTA Link": "/case-study-1",
    "Card 4 Override Action Style": "",
    "Card 4 Main Image": SampleImages.mainImage3,
    "Card 4 Overlay Logo": SampleImages.overlayLogo3,
    "Card 4 Main Md Image": "",
    "Card 4 Main Sm Image": "",
    "Card 4 Background Md Image": "",
    "Card 4 Background Sm Image": "",
    Background: "",

    // Repeat for Card 2 and Card 3...
  },

  render: (args) => {
    const { refreshKey, aosAttributes } = useAosAnimation(
      args.AnimationType,
      args.AnimationEasing,
      args.AnimationDuration,
      args.AnimationEnabled
    );
    const cards: CaseStudyCardData[] = [1, 2, 3, 4].map((num) => ({
      details: args[`Card ${num} Details`],
      ownerAddress: args[`Card ${num} Owner Address`],
      categoryTag: args[`Card ${num} Category Tag`],
      ctaTitle: args[`Card ${num} CTA Title`],
      ctaLink: args[`Card ${num} CTA Link`],
      overrideActionStyle: args[`Card ${num} Override Action Style`],
      overlayLogo: args[`Card ${num} Overlay Logo`],
      backgroundImage: args[`Card ${num} Background Image`],
      mainImage: args[`Card ${num} Main Image`],
      mainMdImage: args[`Card ${num} Main Md Image`],
      mainSmImage: args[`Card ${num} Main Sm Image`],
      backgroundMdImage: args[`Card ${num} Background Md Image`],
      backgroundSmImage: args[`Card ${num} Background Sm Image`],
    }));

    return (
      <CaseStudyCarousel
        key={`${refreshKey}`}
        {...aosAttributes}
        params={{
          headingSize: `{"Value":{"value":"${args.HeadingLevel}"}}`,
          isBottomTrayEnabled: JSON.stringify({
            Value: {
              value: args.IsBottomTrayEnabled,
            },
          }),
          backgroundColorVariant: `{"Value":{"value":"${args.Background}"}}`,
          animationType: `{"Value":{"value":"${args.AnimationType}"}}`,
          animationEasing: `{"Value":{"value":"${args.AnimationEasing}"}}`,
          animationDuration: args.AnimationDuration,
          animationEnabled: args.AnimationEnabled ? "1" : "0",
        }}
        fields={createCaseStudyStructure({
          title: args.Title,
          details: args.Details,
          ctaTitle: args.MainCTATitle,
          ctaLink: args.MainCTALink,
          overrideActionStyle: args.MainCTAOverrideActionStyle,
          cards,
        })}
      />
    );
  },
};
