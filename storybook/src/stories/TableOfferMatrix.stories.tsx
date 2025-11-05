import { Meta, StoryObj } from "@storybook/react";
import TableOfferMatrix from "@components/layout/Table Offer Matrix/TableOfferMatrix";
import { TableOfferMatrixProps } from "@components/layout/Table Offer Matrix/TableOfferMatrix.types";

import {
  GLOBAL_FONT_SIZE_STYLE_OPTIONS,
  GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
  GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
  GLOBAL_CTA_LAYOUT_OPTIONS,
} from "@storybook-options";

interface JsonValue {
  jsonValue: {
    value: string | number | boolean | null | undefined;
  };
}

interface JsonValueBoolean {
  jsonValue: {
    value: boolean;
  };
}

interface StoryArgs {
  title: string;
  details: string;
  descriptionHeading: string;
  descriptionSubHeading: string;
  column1Heading: string;
  column1Subheading: string;
  column2Heading: string;
  column2Subheading: string;
  column3Heading: string;
  column3Subheading: string;
  feature1Category: string;
  feature1Content: string;
  feature2Category: string;
  feature2Content: string;
  feature3Category: string;
  feature3Content: string;
  feature4Category: string;
  feature4Content: string;
  ctaTitle: string;
  ctaText: string;
  ctaHref: string;
  overrideActionStyle: string;
  titleHeadingLevel: string;
  titleFontSize: string;
  descriptionFontSize: string;
  checkmarkImageWidth: number;
  checkmarkImageHeight: number;
  checkmarkImageSrc: string;
  feature1Column1Checkmark: boolean;
  feature1Column2Checkmark: boolean;
  feature1Column3Checkmark: boolean;
  feature2Column1Checkmark: boolean;
  feature2Column2Checkmark: boolean;
  feature2Column3Checkmark: boolean;
  feature3Column1Checkmark: boolean;
  feature3Column2Checkmark: boolean;
  feature3Column3Checkmark: boolean;
  feature4Column1Checkmark: boolean;
  feature4Column2Checkmark: boolean;
  feature4Column3Checkmark: boolean;
  ctaLayoutStyle: string;
}

const getCheckmarkImage = (src: string, width: number, height: number) => ({
  jsonValue: {
    value: {
      src: src,
      alt: "Checkmark",
      height: height,
      width: width
    }
  },
  src: src,
  alt: "Checkmark",
  height: height,
  width: width
});

const imageForCheckmark = "/images/TableOfferMatrix/check_circle.svg";

export default {
  title: "Components/TableOfferMatrix",
  component: TableOfferMatrix,
  parameters: {
    controls: {
      exclude: ["params", "fields", "rendering"],
    },
  },
  argTypes: {
    params: {
      table: {
        disable: true,
      },
    },
    fields: {
      table: {
        disable: true,
      },
    },
    rendering: {
      table: {
        disable: true,
      },
    },
    title: {
      control: "text",
      name: "Title",
      table: { category: "Content" },
    },
    details: {
      control: "text",
      name: "Details",
      table: { category: "Content" },
    },
    descriptionHeading: {
      control: "text",
      name: "Description Column Heading",
      table: { category: "Table Headers" },
    },
    descriptionSubHeading: {
      control: "text",
      name: "Description Column Subheading",
      table: { category: "Table Headers" },
    },
    column1Heading: {
      control: "text",
      name: "Column 1 Heading",
      table: { category: "Table Headers" },
    },
    column1Subheading: {
      control: "text",
      name: "Column 1 Subheading",
      table: { category: "Table Headers" },
    },
    column2Heading: {
      control: "text",
      name: "Column 2 Heading",
      table: { category: "Table Headers" },
    },
    column2Subheading: {
      control: "text",
      name: "Column 2 Subheading",
      table: { category: "Table Headers" },
    },
    column3Heading: {
      control: "text",
      name: "Column 3 Heading",
      table: { category: "Table Headers" },
    },
    column3Subheading: {
      control: "text",
      name: "Column 3 Subheading",
      table: { category: "Table Headers" },
    },
    feature1Category: {
      control: "text",
      name: "Feature 1 Category",
      table: { category: "Feature Content" },
    },
    feature1Content: {
      control: "text",
      name: "Feature 1 Detail (HTML)",
      table: { category: "Feature Content" },
    },
    feature2Category: {
      control: "text",
      name: "Feature 2 Category",
      table: { category: "Feature Content" },
    },
    feature2Content: {
      control: "text",
      name: "Feature 2 Detail (HTML)",
      table: { category: "Feature Content" },
    },
    feature3Category: {
      control: "text",
      name: "Feature 3 Category",
      table: { category: "Feature Content" },
    },
    feature3Content: {
      control: "text",
      name: "Feature 3 Detail (HTML)",
      table: { category: "Feature Content" },
    },
    feature4Category: {
      control: "text",
      name: "Feature 4 Category",
      table: { category: "Feature Content" },
    },
    feature4Content: {
      control: "text",
      name: "Feature 4 Detail (HTML)",
      table: { category: "Feature Content" },
    },
    ctaTitle: {
      control: "text",
      name: "CTA Title",
      table: { category: "CTA" },
    },
    ctaText: {
      control: "text",
      name: "CTA Text",
      table: { category: "CTA" },
    },
    ctaHref: {
      control: "text",
      name: "CTA Link",
      table: { category: "CTA" },
    },
    overrideActionStyle: {
      control: "select",
      options: GLOBAL_OVERRIDE_ACTION_STYLE_OPTIONS,
      name: "Override Action Style",
      defaultValue: "primary",
      table: { category: "CTA" },
    },
    titleHeadingLevel: {
      name: "Title Heading Level",
      control: "select",
      options: GLOBAL_HEADING_LEVEL_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    titleFontSize: {
      name: "Title Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    descriptionFontSize: {
      name: "Description Font Size",
      control: "select",
      options: GLOBAL_FONT_SIZE_STYLE_OPTIONS,
      table: { category: "Typography" },
    },
    checkmarkImageWidth: {
      control: "number",
      name: "Checkmark Image Width",
      defaultValue: 50,
      table: { category: "Image Settings" },
    },
    checkmarkImageHeight: {
      control: "number",
      name: "Checkmark Image Height",
      defaultValue: 50,
      table: { category: "Image Settings" },
    },
    checkmarkImageSrc: {
      control: "text",
      name: "Checkmark Image Src",
      defaultValue: imageForCheckmark,
      table: { category: "Image Settings" },
    },
    feature1Column1Checkmark: {
      control: "boolean",
      name: "Row 1 - Column 1 Checkmark",
      table: { category: "Checkmarks - Row 1" },
    },
    feature1Column2Checkmark: {
      control: "boolean",
      name: "Row 1 - Column 2 Checkmark",
      table: { category: "Checkmarks - Row 1" },
    },
    feature1Column3Checkmark: {
      control: "boolean",
      name: "Row 1 - Column 3 Checkmark",
      table: { category: "Checkmarks - Row 1" },
    },
    feature2Column1Checkmark: {
      control: "boolean",
      name: "Row 2 - Column 1 Checkmark",
      table: { category: "Checkmarks - Row 2" },
    },
    feature2Column2Checkmark: {
      control: "boolean",
      name: "Row 2 - Column 2 Checkmark",
      table: { category: "Checkmarks - Row 2" },
    },
    feature2Column3Checkmark: {
      control: "boolean",
      name: "Row 2 - Column 3 Checkmark",
      table: { category: "Checkmarks - Row 2" },
    },
    feature3Column1Checkmark: {
      control: "boolean",
      name: "Row 3 - Column 1 Checkmark",
      table: { category: "Checkmarks - Row 3" },
    },
    feature3Column2Checkmark: {
      control: "boolean",
      name: "Row 3 - Column 2 Checkmark",
      table: { category: "Checkmarks - Row 3" },
    },
    feature3Column3Checkmark: {
      control: "boolean",
      name: "Row 3 - Column 3 Checkmark",
      table: { category: "Checkmarks - Row 3" },
    },
    feature4Column1Checkmark: {
      control: "boolean",
      name: "Row 4 - Column 1 Checkmark",
      table: { category: "Checkmarks - Row 4" },
    },
    feature4Column2Checkmark: {
      control: "boolean",
      name: "Row 4 - Column 2 Checkmark",
      table: { category: "Checkmarks - Row 4" },
    },
    feature4Column3Checkmark: {
      control: "boolean",
      name: "Row 4 - Column 3 Checkmark",
      table: { category: "Checkmarks - Row 4" },
    },
    ctaLayoutStyle: {
      control: "select",
      options: GLOBAL_CTA_LAYOUT_OPTIONS,
      name: "CTA Layout Style",
      defaultValue: "",
      table: { category: "CTA" },
    },
  },
} as Meta<StoryArgs>;

export const TwoColumnLayout: StoryObj<StoryArgs> = {
  args: {
    title: "Better tools, brighter future",
    details: "Get the support you need to achieve your goals. To upgrade, simply log in, choose 'Account Management' then 'Product Offering.'",
    descriptionHeading: "Description Heading",
    descriptionSubHeading: "Description Sub Heading",
    column1Heading: "Lite",
    column1Subheading: "Free",
    column2Heading: "Basic",
    column2Subheading: "£5/month",
    feature1Category: "Account settings",
    feature1Content: 'Create users and manage permissions',
    feature2Category: "Dashboard",
    feature2Content: 'Check summary of authorised, settled and funded transactions by card type.',
    feature3Category: "Monthly transaction detail report",
    feature3Content: 'Easily run your monthly report.',
    feature4Category: "Disputes management",
    feature4Content: 'Manage and respond to disputes quickly.',
    ctaTitle: "Select Plan",
    ctaText: "Get Started",
    ctaHref: "#",
    overrideActionStyle: "",
    titleHeadingLevel: "",
    titleFontSize: "",
    descriptionFontSize: "",
    feature1Column1Checkmark: true,
    feature1Column2Checkmark: true,
    feature2Column1Checkmark: true,
    feature2Column2Checkmark: true,
    feature3Column1Checkmark: true,
    feature3Column2Checkmark: true,
    feature4Column1Checkmark: true,
    feature4Column2Checkmark: true,
    checkmarkImageWidth: 50,
    checkmarkImageHeight: 50,
    checkmarkImageSrc: imageForCheckmark,
    ctaLayoutStyle: ""
  },
  argTypes: {
    feature1Column3Checkmark: { table: { disable: true } },
    feature2Column3Checkmark: { table: { disable: true } },
    feature3Column3Checkmark: { table: { disable: true } },
    feature4Column3Checkmark: { table: { disable: true } },
    column3Heading: { table: { disable: true } },
    column3Subheading: { table: { disable: true } },
  },
  render: (args) => {
    const features = [
      {
        categories: { jsonValue: { value: args.feature1Category } },
        detail: { jsonValue: { value: args.feature1Content } },
        column1Checkmark: { jsonValue: { value: args.feature1Column1Checkmark } },
        column2Checkmark: { jsonValue: { value: args.feature1Column2Checkmark } },
        column3Checkmark: { jsonValue: { value: args.feature1Column3Checkmark } },
      },
      {
        categories: { jsonValue: { value: args.feature2Category } },
        detail: { jsonValue: { value: args.feature2Content } },
        column1Checkmark: { jsonValue: { value: args.feature2Column1Checkmark } },
        column2Checkmark: { jsonValue: { value: args.feature2Column2Checkmark } },
        column3Checkmark: { jsonValue: { value: args.feature2Column3Checkmark } },
      },
      {
        categories: { jsonValue: { value: args.feature3Category } },
        detail: { jsonValue: { value: args.feature3Content } },
        column1Checkmark: { jsonValue: { value: args.feature3Column1Checkmark } },
        column2Checkmark: { jsonValue: { value: args.feature3Column2Checkmark } },
        column3Checkmark: { jsonValue: { value: args.feature3Column3Checkmark } },
      },
      {
        categories: { jsonValue: { value: args.feature4Category } },
        detail: { jsonValue: { value: args.feature4Content } },
        column1Checkmark: { jsonValue: { value: args.feature4Column1Checkmark } },
        column2Checkmark: { jsonValue: { value: args.feature4Column2Checkmark } },
        column3Checkmark: { jsonValue: { value: args.feature4Column3Checkmark } },
      },
    ];

    const formattedProps: TableOfferMatrixProps = {
      params: {
        titleHeadingLevel: JSON.stringify({
          Value: { value: args.titleHeadingLevel },
        }),
        titleFontSize: JSON.stringify({ Value: { value: args.titleFontSize } }),
        descriptionFontSize: JSON.stringify({
          Value: { value: args.descriptionFontSize },
        }),
      },
      rendering: {
        componentName: "TableOfferMatrix",
        params: {},
        fields: {
          data: {
            item: {
              compareType: "two",
              title: { jsonValue: { value: args.title } },
              details: { jsonValue: { value: args.details } },
              descriptionHeading: { jsonValue: { value: args.descriptionHeading } },
              descriptionSubHeading: { jsonValue: { value: args.descriptionSubHeading } },
              column1Heading: { jsonValue: { value: args.column1Heading } },
              column1Subheading: { jsonValue: { value: args.column1Subheading } },
              column2Heading: { jsonValue: { value: args.column2Heading } },
              column2Subheading: { jsonValue: { value: args.column2Subheading } },
              checkmarkImage: getCheckmarkImage(args.checkmarkImageSrc, args.checkmarkImageWidth, args.checkmarkImageHeight),
              children: {
                results: features,
              },
              ctasParent: {
                results: [
                  {
                    id: "1",
                    displayIn: {
                      targetItem: {
                        value: { jsonValue: { value: args.ctaLayoutStyle } }
                      }
                    },
                    ctas: {
                      results: [
                        {
                          id: "1",
                          ctaTitle: { jsonValue: { value: args.ctaTitle } },
                          ctaLink: {
                            jsonValue: {
                              value: {
                                href: args.ctaHref,
                                text: args.ctaText,
                                linktype: "external",
                                url: args.ctaHref,
                                anchor: "",
                                target: "",
                                class: "",
                              }
                            }
                          },
                          overrideActionStyle: {
                            targetItem: {
                              value: { jsonValue: { value: args.overrideActionStyle } }
                            }
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
          },
        },
      },
    };

    return <TableOfferMatrix {...formattedProps} />;
  },
};

export const ThreeColumnLayout: StoryObj<StoryArgs> = {
  args: {
    title: "Better tools, brighter future",
    details: "Get the support you need to achieve your goals. To upgrade, simply log in, choose 'Account Management' then 'Product Offering.'",
    descriptionHeading: "Description Heading",
    descriptionSubHeading: "Description Sub Heading",
    column1Heading: "Lite",
    column1Subheading: "Free",
    column2Heading: "Basic",
    column2Subheading: "£5/month",
    column3Heading: "Premium",
    column3Subheading: "£10/month",
    feature1Category: "Account settings",
    feature1Content: 'Create users and manage permissions',
    feature2Category: "Dashboard",
    feature2Content: 'Check summary of authorised, settled and funded transactions by card type.',
    feature3Category: "Monthly transaction detail report",
    feature3Content: 'Easily run your monthly report.',
    feature4Category: "Disputes management",
    feature4Content: 'Manage and respond to disputes quickly.',
    ctaTitle: "Select Plan",
    ctaText: "Get Started",
    ctaHref: "#",
    overrideActionStyle: "",
    titleHeadingLevel: "",
    titleFontSize: "",
    descriptionFontSize: "",
    feature1Column1Checkmark: true,
    feature1Column2Checkmark: true,
    feature1Column3Checkmark: true,
    feature2Column1Checkmark: true,
    feature2Column2Checkmark: true,
    feature2Column3Checkmark: true,
    feature3Column1Checkmark: true,
    feature3Column2Checkmark: true,
    feature3Column3Checkmark: true,
    feature4Column1Checkmark: true,
    feature4Column2Checkmark: true,
    feature4Column3Checkmark: true,
    checkmarkImageWidth:50,
    checkmarkImageHeight: 50,
    checkmarkImageSrc: imageForCheckmark,
    ctaLayoutStyle: ""
  },
  render: (args) => {
    const features = [
      {
        categories: { jsonValue: { value: args.feature1Category } },
        detail: { jsonValue: { value: args.feature1Content } },
        column1Checkmark: { jsonValue: { value: args.feature1Column1Checkmark } },
        column2Checkmark: { jsonValue: { value: args.feature1Column2Checkmark } },
        column3Checkmark: { jsonValue: { value: args.feature1Column3Checkmark } },
      },
      {
        categories: { jsonValue: { value: args.feature2Category } },
        detail: { jsonValue: { value: args.feature2Content } },
        column1Checkmark: { jsonValue: { value: args.feature2Column1Checkmark } },
        column2Checkmark: { jsonValue: { value: args.feature2Column2Checkmark } },
        column3Checkmark: { jsonValue: { value: args.feature2Column3Checkmark } },
      },
      {
        categories: { jsonValue: { value: args.feature3Category } },
        detail: { jsonValue: { value: args.feature3Content } },
        column1Checkmark: { jsonValue: { value: args.feature3Column1Checkmark } },
        column2Checkmark: { jsonValue: { value: args.feature3Column2Checkmark } },
        column3Checkmark: { jsonValue: { value: args.feature3Column3Checkmark } },
      },
      {
        categories: { jsonValue: { value: args.feature4Category } },
        detail: { jsonValue: { value: args.feature4Content } },
        column1Checkmark: { jsonValue: { value: args.feature4Column1Checkmark } },
        column2Checkmark: { jsonValue: { value: args.feature4Column2Checkmark } },
        column3Checkmark: { jsonValue: { value: args.feature4Column3Checkmark } },
      },
    ];

    const formattedProps: TableOfferMatrixProps = {
      params: {
        titleHeadingLevel: JSON.stringify({
          Value: { value: args.titleHeadingLevel },
        }),
        titleFontSize: JSON.stringify({ Value: { value: args.titleFontSize } }),
        descriptionFontSize: JSON.stringify({
          Value: { value: args.descriptionFontSize },
        }),
      },
      rendering: {
        componentName: "TableOfferMatrix",
        params: {},
        fields: {
          data: {
            item: {
              compareType: "three",
              title: { jsonValue: { value: args.title } },
              details: { jsonValue: { value: args.details } },
              descriptionHeading: { jsonValue: { value: args.descriptionHeading } },
              descriptionSubHeading: { jsonValue: { value: args.descriptionSubHeading } },
              column1Heading: { jsonValue: { value: args.column1Heading } },
              column1Subheading: { jsonValue: { value: args.column1Subheading } },
              column2Heading: { jsonValue: { value: args.column2Heading } },
              column2Subheading: { jsonValue: { value: args.column2Subheading } },
              column3Heading: { jsonValue: { value: args.column3Heading } },
              column3Subheading: { jsonValue: { value: args.column3Subheading } },
              checkmarkImage: getCheckmarkImage(args.checkmarkImageSrc, args.checkmarkImageWidth, args.checkmarkImageHeight),
              children: {
                results: features,
              },
              ctasParent: {
                results: [
                  {
                    id: "1",
                    displayIn: {
                      targetItem: {
                        value: { jsonValue: { value: args.ctaLayoutStyle } }
                      }
                    },
                    ctas: {
                      results: [
                        {
                          id: "1",
                          ctaTitle: { jsonValue: { value: args.ctaTitle } },
                          ctaLink: {
                            jsonValue: {
                              value: {
                                href: args.ctaHref,
                                text: args.ctaText,
                                linktype: "external",
                                url: args.ctaHref,
                                anchor: "",
                                target: "",
                                class: "",
                              }
                            }
                          },
                          overrideActionStyle: {
                            targetItem: {
                              value: { jsonValue: { value: args.overrideActionStyle } }
                            }
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
          },
        },
      },
    };

    return <TableOfferMatrix {...formattedProps} />;
  },
};

