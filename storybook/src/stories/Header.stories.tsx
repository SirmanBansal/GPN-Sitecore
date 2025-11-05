import { Meta, StoryObj } from "@storybook/react";
import { Default as Header } from "@components/common/Header/Header";
// import { MODAL_THEMES } from "@storybook-options";

interface HeaderData {
  normalLogo: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  mobileLogo: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  stickyLogo: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  mobileStickyLogo: {
    src: string;
    jsonValue: {
      value: {
        src: string;
        alt: string;
      };
    };
  };
  logoPlacement: {
    jsonValue: {
      fields: {
        Value: {
          value: string;
        };
      };
    };
  };
  homePageLink: {
    jsonValue: {
      value: {
        href: string;
      };
    };
  };
  mainMenu: {
    targetItem: {
      children: {
        results: Array<{
          menuTitle: { jsonValue: { value: string } };
          menuLink?: {
            jsonValue: {
              value: {
                href: string;
                text: string;
              };
            };
          };
          children?: {
            results: Array<{
              menuTitle: { jsonValue: { value: string } };
              menuLink: {
                jsonValue: {
                  value: {
                    href: string;
                    text: string;
                  };
                };
              };
              children?: {
                results: Array<{
                  menuLink: {
                    jsonValue: {
                      value: {
                        href: string;
                        text: string;
                      };
                    };
                  };
                  menuSummary?: { jsonValue: { value: string } };
                }>;
              };
            }>;
          };
        }>;
      };
    };
  };
  utilityLinks: {
    targetItem: {
      children: {
        results: Array<{
          link: {
            jsonValue: {
              value: {
                href: string;
                text: string;
              };
            };
          };
        }>;
      };
    };
  };
  secondaryMenu: {
    targetItem: {
      children: {
        results: Array<{
          link: {
            jsonValue: {
              value: {
                href: string;
                text: string;
              };
            };
          };
        }>;
      };
    };
  };
  cta: {
    jsonValue: {
      value: {
        href: string;
        text: string;
      };
    };
  };
  openHeaderCtaInModal: {
    jsonValue: {
      value: boolean;
    };
  };
  headerCtaModalTheme: {
    targetItem: {
      value: {
        jsonValue: {
          value: string;
        };
      };
    };
  };
  // Alert Banner Properties
  isBannerEnabled: {
    jsonValue: {
      value: boolean;
    };
  };
  alertBanner: {
    targetItem: {
      id: string;
      alertText: {
        jsonValue: {
          value: string;
        };
      };
      bannerStartDateTime: {
        jsonValue: {
          value: string;
        };
      };
      bannerEndDateTime: {
        jsonValue: {
          value: string;
        };
      };
      ctaLink: {
        jsonValue: {
          value: {
            href: string;
            text: string;
          };
        };
      };
      leftAlertImage: {
        src: string;
        jsonValue: {
          value: {
            src: string;
            alt: string;
          };
        };
      };
      rightAlertImage: {
        src: string;
        jsonValue: {
          value: {
            src: string;
            alt: string;
          };
        };
      };
      mobileAlertImage: {
        src: string;
        jsonValue: {
          value: {
            src: string;
            alt: string;
          };
        };
      };
      isSecondaryVariant: {
        jsonValue: {
          value: boolean;
        };
      };
      timeToResetBanner: {
        jsonValue: {
          value: string;
        };
      };
      backgroundTheme: {
        targetItem: {
          value: {
            jsonValue: {
              value: string;
            };
          };
        };
      };
    };
  };
}

interface StoryArgs {
  // Logo settings
  LogoPlacement: string;
  NormalLogoSrc: string;
  NormalLogoAlt: string;
  MobileLogoSrc: string;
  MobileLogoAlt: string;
  StickyLogoSrc: string;
  StickyLogoAlt: string;
  MobileStickyLogoSrc: string;
  MobileStickyLogoAlt: string;
  HomePageLink: string;

  // CTA settings
  CtaText: string;
  CtaLink: string;
  OpenHeaderCtaInModal: boolean;
  HeaderCtaModalTheme: string;

  // Alert Banner settings
  IsBannerEnabled: boolean;
  AlertBannerText: string;
  AlertBannerStartDateTime: string;
  AlertBannerEndDateTime: string;
  AlertBannerCtaText: string;
  AlertBannerCtaLink: string;
  AlertBannerLeftImageSrc: string;
  AlertBannerLeftImageAlt: string;
  AlertBannerRightImageSrc: string;
  AlertBannerRightImageAlt: string;
  AlertBannerMobileImageSrc: string;
  AlertBannerMobileImageAlt: string;
  AlertBannerIsSecondaryVariant: boolean;
  AlertBannerTimeToReset: string;
  AlertBannerBackgroundTheme: string;
  ResetAlertBannerCookie: boolean;

  // Main menu settings
  MainMenuItems: Array<{
    title: string;
    link?: string;
    hasChildren: boolean;
    columns?: Array<{
      title: string;
      link?: string;
      items: Array<{
        title: string;
        link: string;
        summary?: string;
      }>;
    }>;
  }>;

  // Utility menu settings
  UtilityMenuItems: Array<{
    text: string;
    link: string;
  }>;

  // Secondary menu settings
  SecondaryMenuItems: Array<{
    text: string;
    link: string;
  }>;
}

const meta: Meta<StoryArgs> = {
  title: "Components/Header",
  component: Header,
  parameters: {
    controls: {
      exclude: ["rendering", "params", "fields"],
    },
  },
  argTypes: {
    // Logo settings
    LogoPlacement: {
      control: "select",
      options: ["top", "middle", "bottom"],
      defaultValue: "",
      description:
        "Position of the logo in the header (will be prefixed with 'align-logo-')",
      table: {
        category: "Layout",
        defaultValue: { summary: "top" },
      },
    },
    NormalLogoSrc: {
      control: "text",
      table: { category: "Logo" },
      description: "URL for the normal logo image",
    },
    NormalLogoAlt: {
      control: "text",
      table: { category: "Logo" },
      description: "Alt text for the normal logo",
    },
    MobileLogoSrc: {
      control: "text",
      table: { category: "Logo" },
      description: "URL for the mobile logo image",
    },
    MobileLogoAlt: {
      control: "text",
      table: { category: "Logo" },
      description: "Alt text for the mobile logo",
    },
    StickyLogoSrc: {
      control: "text",
      table: { category: "Logo" },
      description: "URL for the sticky logo image",
    },
    StickyLogoAlt: {
      control: "text",
      table: { category: "Logo" },
      description: "Alt text for the sticky logo",
    },
    MobileStickyLogoSrc: {
      control: "text",
      table: { category: "Logo" },
      description: "URL for the mobile sticky logo image",
    },
    MobileStickyLogoAlt: {
      control: "text",
      table: { category: "Logo" },
      description: "Alt text for the mobile sticky logo",
    },
    HomePageLink: {
      control: "text",
      table: { category: "Navigation" },
      description: "URL for the home page link",
    },

    // CTA settings
    CtaText: {
      control: "text",
      table: { category: "CTA" },
      description: "Text for the call-to-action button",
    },
    CtaLink: {
      control: "text",
      table: { category: "CTA" },
      description: "URL for the call-to-action button",
    },
    OpenHeaderCtaInModal: {
      control: "boolean",
      table: { category: "CTA" },
      description: "Whether to open the CTA link in a modal",
    },
    HeaderCtaModalTheme: {
      control: "select",
      options: ["light", "dark"],
      table: { category: "CTA" },
      description: "Theme for the CTA modal",
    },

    // Alert Banner settings
    IsBannerEnabled: {
      control: "boolean",
      table: { category: "Alert Banner" },
      description: "Enable or disable the alert banner",
    },
    AlertBannerText: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "Text content for the alert banner",
    },
    AlertBannerStartDateTime: {
      control: "date", // Change from "text" to "date"
      table: { category: "Alert Banner" },
      description: "Start date and time for the banner (ISO format)",
    },
    AlertBannerEndDateTime: {
      control: "date", // Change from "text" to "date"
      table: { category: "Alert Banner" },
      description: "End date and time for the banner (ISO format)",
    },

    AlertBannerCtaText: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "CTA button text for the alert banner",
    },
    AlertBannerCtaLink: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "CTA button link for the alert banner",
    },
    AlertBannerLeftImageSrc: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "URL for the left alert banner image",
    },
    AlertBannerLeftImageAlt: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "Alt text for the left alert banner image",
    },
    AlertBannerRightImageSrc: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "URL for the right alert banner image",
    },
    AlertBannerRightImageAlt: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "Alt text for the right alert banner image",
    },
    AlertBannerMobileImageSrc: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "URL for the mobile alert banner image",
    },
    AlertBannerMobileImageAlt: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "Alt text for the mobile alert banner image",
    },
    AlertBannerIsSecondaryVariant: {
      control: "boolean",
      table: { category: "Alert Banner" },
      description: "Use secondary variant styling for the alert banner",
    },
    AlertBannerTimeToReset: {
      control: "text",
      table: { category: "Alert Banner" },
      description: "Number of days before banner reappears after dismissal",
    },
    AlertBannerBackgroundTheme: {
      control: "select",
      options: ["dark", "light"],
      table: { category: "Alert Banner" },
      description: "Background theme for the alert banner",
    },
    ResetAlertBannerCookie: {
      control: "boolean",
      table: { category: "Alert Banner" },
      description: "Clear the alertBannerDismissed cookie on toggle",
    },

    // Menu settings
    MainMenuItems: {
      control: "object",
      table: { category: "Main Menu" },
      description: "Main menu items configuration",
    },
    UtilityMenuItems: {
      control: "object",
      table: { category: "Utility Menu" },
      description: "Utility menu items configuration",
    },
    SecondaryMenuItems: {
      control: "object",
      table: { category: "Secondary Menu" },
      description: "Secondary menu items configuration",
    },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const DefaultHeader: Story = {
  args: {
    // Logo settings
    LogoPlacement: "bottom",
    NormalLogoSrc: "/images/logos/logoprimary.svg",
    NormalLogoAlt: "Global Payments Logo",
    MobileLogoSrc: "",
    MobileLogoAlt: "",
    StickyLogoSrc: "/images/logos/logowhite.svg",
    StickyLogoAlt: "Global Payments Logo Sticky",
    MobileStickyLogoSrc: "",
    MobileStickyLogoAlt: "",
    HomePageLink: "/",

    // CTA settings
    CtaText: "Contact Us",
    CtaLink: "/",
    OpenHeaderCtaInModal: false,
    HeaderCtaModalTheme: "",

    // Alert Banner settings
    IsBannerEnabled: false,
    AlertBannerText: "",
    AlertBannerStartDateTime: "",
    AlertBannerEndDateTime: "",
    AlertBannerCtaText: "",
    AlertBannerCtaLink: "",
    AlertBannerLeftImageSrc: "",
    AlertBannerLeftImageAlt: "",
    AlertBannerRightImageSrc: "",
    AlertBannerRightImageAlt: "",
    AlertBannerMobileImageSrc: "",
    AlertBannerMobileImageAlt: "",
    AlertBannerIsSecondaryVariant: false,
    AlertBannerTimeToReset: "7",
    AlertBannerBackgroundTheme: "primary",

    // Main menu settings
    MainMenuItems: [
      {
        title: "Products",
        hasChildren: true,
        columns: [
          {
            title: "Payment Solutions",
            link: "#",
            items: [
              {
                title: "Online Payments",
                link: "/products/online-payments",
                summary: "Accept payments online securely",
              },
              {
                title: "In-Person Payments",
                link: "/products/in-person-payments",
                summary: "Point of sale payment solutions",
              },
            ],
          },
          {
            title: "Business Solutions",
            items: [
              {
                title: "Payroll Services",
                link: "/products/payroll-services",
                summary: "Streamline your payroll process",
              },
              {
                title: "Reporting Tools",
                link: "/products/reporting-tools",
                summary: "Gain insights into your business",
              },
            ],
          },
        ],
      },
      {
        title: "Solutions",
        hasChildren: true,
        columns: [
          {
            title: "By Industry",
            items: [
              {
                title: "Retail",
                link: "/solutions/retail",
                summary: "Solutions for retail businesses",
              },
              {
                title: "Healthcare",
                link: "/solutions/healthcare",
                summary: "Payment solutions for healthcare providers",
              },
            ],
          },
        ],
      },
      {
        title: "About Us",
        link: "/about-us",
        hasChildren: false,
      },
    ],

    // Utility menu settings
    UtilityMenuItems: [
      {
        text: "Careers",
        link: "/careers",
      },
      {
        text: "Developers",
        link: "/developers",
      },
      {
        text: "Support",
        link: "/support",
      },
    ],

    // Secondary menu settings
    SecondaryMenuItems: [
      {
        text: "Login",
        link: "/login",
      },
      {
        text: "Register",
        link: "/register",
      },
    ],
  },

  render: (args: StoryArgs) => {
    const mainMenuResults = args.MainMenuItems.map((item) => {
      if (item.hasChildren && item.columns) {
        return {
          menuTitle: { jsonValue: { value: item.title } },
          children: {
            results: item.columns.map((column) => ({
              menuTitle: { jsonValue: { value: column.title } },
              menuLink: {
                jsonValue: {
                  value: {
                    href: column.link,
                    text: column.title,
                  },
                },
              },
              children: {
                results: column.items.map((subItem) => ({
                  menuLink: {
                    jsonValue: {
                      value: {
                        href: subItem.link,
                        text: subItem.title,
                      },
                    },
                  },
                  menuSummary: subItem.summary
                    ? { jsonValue: { value: subItem.summary } }
                    : undefined,
                })),
              },
            })),
          },
        };
      } else {
        return {
          menuTitle: { jsonValue: { value: item.title } },
          menuLink: item.link
            ? {
                jsonValue: {
                  value: {
                    href: item.link,
                    text: item.title,
                  },
                },
              }
            : undefined,
        };
      }
    });

    const utilityMenuResults = args.UtilityMenuItems.map((item) => ({
      link: {
        jsonValue: {
          value: {
            href: item.link,
            text: item.text,
          },
        },
      },
    }));

    const secondaryMenuResults = args.SecondaryMenuItems.map((item) => ({
      link: {
        jsonValue: {
          value: {
            href: item.link,
            text: item.text,
          },
        },
      },
    }));

    const backendData: HeaderData = {
      normalLogo: {
        src: args.NormalLogoSrc,
        jsonValue: {
          value: {
            src: args.NormalLogoSrc,
            alt: args.NormalLogoAlt,
          },
        },
      },
      mobileLogo: {
        src: args.MobileLogoSrc,
        jsonValue: {
          value: {
            src: args.MobileLogoSrc,
            alt: args.MobileLogoAlt,
          },
        },
      },
      stickyLogo: {
        src: args.StickyLogoSrc,
        jsonValue: {
          value: {
            src: args.StickyLogoSrc,
            alt: args.StickyLogoAlt,
          },
        },
      },
      mobileStickyLogo: {
        src: args.MobileStickyLogoSrc,
        jsonValue: {
          value: {
            src: args.MobileStickyLogoSrc,
            alt: args.MobileStickyLogoAlt,
          },
        },
      },
      logoPlacement: {
        jsonValue: {
          fields: {
            Value: {
              value: `align-logo-${args.LogoPlacement}`,
            },
          },
        },
      },
      homePageLink: {
        jsonValue: {
          value: {
            href: args.HomePageLink,
          },
        },
      },
      mainMenu: {
        targetItem: {
          children: {
            results: mainMenuResults,
          },
        },
      },
      utilityLinks: {
        targetItem: {
          children: {
            results: utilityMenuResults,
          },
        },
      },
      secondaryMenu: {
        targetItem: {
          children: {
            results: secondaryMenuResults,
          },
        },
      },
      cta: {
        jsonValue: {
          value: {
            href: args.CtaLink,
            text: args.CtaText,
          },
        },
      },
      openHeaderCtaInModal: {
        jsonValue: {
          value: args.OpenHeaderCtaInModal,
        },
      },
      headerCtaModalTheme: {
        targetItem: {
          value: {
            jsonValue: {
              value: args.HeaderCtaModalTheme,
            },
          },
        },
      },
      // Alert Banner Data
      isBannerEnabled: {
        jsonValue: {
          value: args.IsBannerEnabled,
        },
      },
      alertBanner: {
        targetItem: {
          id: "alert-banner-" + Date.now(),
          alertText: {
            jsonValue: {
              value: args.AlertBannerText,
            },
          },
          bannerStartDateTime: {
            jsonValue: {
              value: args.AlertBannerStartDateTime,
            },
          },
          bannerEndDateTime: {
            jsonValue: {
              value: args.AlertBannerEndDateTime,
            },
          },
          ctaLink: {
            jsonValue: {
              value: {
                href: args.AlertBannerCtaLink,
                text: args.AlertBannerCtaText,
              },
            },
          },
          leftAlertImage: {
            src: args.AlertBannerLeftImageSrc,
            jsonValue: {
              value: {
                src: args.AlertBannerLeftImageSrc,
                alt: args.AlertBannerLeftImageAlt,
              },
            },
          },
          rightAlertImage: {
            src: args.AlertBannerRightImageSrc,
            jsonValue: {
              value: {
                src: args.AlertBannerRightImageSrc,
                alt: args.AlertBannerRightImageAlt,
              },
            },
          },
          mobileAlertImage: {
            src: args.AlertBannerMobileImageSrc,
            jsonValue: {
              value: {
                src: args.AlertBannerMobileImageSrc,
                alt: args.AlertBannerMobileImageAlt,
              },
            },
          },
          isSecondaryVariant: {
            jsonValue: {
              value: args.AlertBannerIsSecondaryVariant,
            },
          },
          timeToResetBanner: {
            jsonValue: {
              value: args.AlertBannerTimeToReset,
            },
          },
          backgroundTheme: {
            targetItem: {
              value: {
                jsonValue: {
                  value: args.AlertBannerBackgroundTheme,
                },
              },
            },
          },
        },
      },
    };

    return (
      <div style={{ height: "200vh" }}>
        <Header
          fields={{
            data: {
              item: backendData,
            },
          }}
        />
      </div>
    );
  },
};

// Story variant with Alert Banner enabled
export const HeaderWithAlertBanner: Story = {
  args: {
    ...DefaultHeader.args,
    IsBannerEnabled: true,
    AlertBannerText:
      "🎉 Special Offer: Get 20% off on all payment solutions! Limited time offer.",
    AlertBannerStartDateTime: "",
    AlertBannerEndDateTime: "",
    AlertBannerCtaText: "",
    AlertBannerCtaLink: "/special-offer",
    AlertBannerLeftImageSrc: "",
    AlertBannerLeftImageAlt: "Special Offer Icon",
    AlertBannerRightImageSrc: "",
    AlertBannerRightImageAlt: "Promotional Banner",
    AlertBannerMobileImageSrc: "",
    AlertBannerMobileImageAlt: "Mobile Promotional Banner",
    AlertBannerIsSecondaryVariant: false,
    AlertBannerTimeToReset: "30",
    AlertBannerBackgroundTheme: "primary",
  },
  render: DefaultHeader.render,
};

export const HeaderWithSecondaryAlertBanner: Story = {
  args: {
    ...DefaultHeader.args,
    IsBannerEnabled: true,
    AlertBannerText:
      "⚠️ System Maintenance: Scheduled maintenance on Sunday, 2-4 AM EST.",
    AlertBannerStartDateTime: "",
    AlertBannerEndDateTime: "",
    AlertBannerCtaText: "",
    AlertBannerCtaLink: "/maintenance-notice",
    AlertBannerLeftImageSrc: "",
    AlertBannerLeftImageAlt: "Maintenance Icon",
    AlertBannerRightImageSrc: "",
    AlertBannerRightImageAlt: "Maintenance Banner",
    AlertBannerMobileImageSrc: "",
    AlertBannerMobileImageAlt: "Mobile Maintenance Banner",
    AlertBannerIsSecondaryVariant: true,
    AlertBannerTimeToReset: "1",
    AlertBannerBackgroundTheme: "warning",
  },
  render: DefaultHeader.render,
};
