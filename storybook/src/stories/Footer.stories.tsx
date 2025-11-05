import type { Meta, StoryObj } from "@storybook/react";
import { Default as Footer } from "@/components/common/Footer/Footer";
import {
  GLOBAL_BACKGROUND_COLOR_OPTIONS,
  GLOBAL_LINK_TYPE_OPTIONS,
  MODAL_THEMES,
} from "@storybook-options";
import { withTrustpilot } from "@decorators/withTrustpilot";

// Sample social icons - will be replaced with dynamic content
const createSocialIcon = (
  src: string,
  alt: string,
  href: string,
  text: string
) => ({
  image: {
    jsonValue: {
      value: {
        src,
        alt,
      },
    },
    src,
  },
  url: {
    jsonValue: {
      value: {
        text,
        href,
        class: "",
        id: "{00000000-0000-0000-0000-000000000000}",
        linktype: "external",
        target: "_blank",
      },
    },
  },
  caption: {
    jsonValue: {
      value: text,
    },
  },
});

// Sample footer links - will be replaced with dynamic content
const createFooterLink = (
  text: string,
  href: string,
  linktype: string = "internal"
) => ({
  footerLink: {
    jsonValue: {
      value: {
        text,
        href,
        class: "",
        id: "{00000000-0000-0000-0000-000000000000}",
        linktype,
      },
    },
  },
});

interface FooterData {
  logo: string;
  logoAlt: string;
  showRegionSelector: boolean;
  showRegionSelectorInModal: boolean;
  regionSelectorModalTheme: string;
  regionSelectorTitle: string;
  regionSelectorHref: string;
  showTrustpilot: boolean;
  trustpilotCode: string;
  showFooterLinks: boolean;
  footerNumberOfItemsInFirstColumn: number;
  footerLinks: Array<{
    text: string;
    href: string;
    linktype: string;
  }>;
  showActionCta: boolean;
  actionCtaTitle: string;
  actionCtaText: string;
  actionCtaHref: string;
  socialIconsTitle: string;
  socialIcons: Array<{
    src: string;
    alt: string;
    href: string;
    text: string;
  }>;
  showSubscribeCta: boolean;
  subscribeCtaTitle: string;
  subscribeCtaText: string;
  subscribeCtaLinkText: string;
  subscribeCtaLinkHref: string;
  leftColumnTitle: string;
  leftColumnDetails: string;
  middleColumnTitle: string;
  middleColumnDetails: string;
  rightColumnTitle: string;
  rightColumnDetails: string;
  disclaimer: string;
  copyright: string;
  links: string;
  backgroundColorVariant: string;
}

interface StoryArgs {
  Logo: string;
  LogoAlt: string;
  ShowRegionSelector: boolean;
  ShowRegionSelectorInModal: boolean;
  RegionSelectorModalTheme: string;
  RegionSelectorTitle: string;
  RegionSelectorHref: string;
  ShowTrustpilot: boolean;
  TrustpilotCode: string;
  ShowFooterLinks: boolean;
  FooterNumberOfItemsInFirstColumn: number;
  // Footer links
  FooterLink1Text: string;
  FooterLink1Href: string;
  FooterLink1LinkType: string;
  FooterLink2Text: string;
  FooterLink2Href: string;
  FooterLink2LinkType: string;
  FooterLink3Text: string;
  FooterLink3Href: string;
  FooterLink3LinkType: string;
  FooterLink4Text: string;
  FooterLink4Href: string;
  FooterLink4LinkType: string;
  FooterLink5Text: string;
  FooterLink5Href: string;
  FooterLink5LinkType: string;
  FooterLink6Text: string;
  FooterLink6Href: string;
  FooterLink6LinkType: string;
  ShowActionCta: boolean;
  ActionCtaTitle: string;
  ActionCtaText: string;
  ActionCtaHref: string;
  SocialIconsTitle: string;
  // Social icons
  SocialIcon1Src: string;
  SocialIcon1Alt: string;
  SocialIcon1Href: string;
  SocialIcon1Text: string;
  SocialIcon2Src: string;
  SocialIcon2Alt: string;
  SocialIcon2Href: string;
  SocialIcon2Text: string;
  SocialIcon3Src: string;
  SocialIcon3Alt: string;
  SocialIcon3Href: string;
  SocialIcon3Text: string;
  ShowSubscribeCta: boolean;
  SubscribeCtaTitle: string;
  SubscribeCtaText: string;
  SubscribeCtaLinkText: string;
  SubscribeCtaLinkHref: string;
  LeftColumnTitle: string;
  LeftColumnDetails: string;
  MiddleColumnTitle: string;
  MiddleColumnDetails: string;
  RightColumnTitle: string;
  RightColumnDetails: string;
  Disclaimer: string;
  Copyright: string;
  Links: string;
  BackgroundColor: string;
}

const createFooterStructure = (data: FooterData) => ({
  logo: {
    jsonValue: {
      value: {
        src: data.logo,
        alt: data.logoAlt,
      },
    },
    src: data.logo,
  },
  showRegionSelector: {
    jsonValue: {
      value: data.showRegionSelector,
    },
  },
  showRegionSelectorInModal: {
    jsonValue: {
      value: data.showRegionSelectorInModal,
    },
  },
  regionSelectorModalTheme: {
    targetItem: {
      value: {
        jsonValue: {
          value: data.regionSelectorModalTheme,
        },
      },
    },
  },
  regionSelectorTitle: {
    jsonValue: {
      value: data.regionSelectorTitle,
    },
  },
  regionSelectorModal: {
    jsonValue: {
      value: {
        text: data.regionSelectorTitle,
        href: data.regionSelectorHref,
        class: "",
        id: "{00000000-0000-0000-0000-000000000000}",
        linktype: "internal",
      },
    },
  },
  showTrustpilot: {
    jsonValue: {
      value: data.showTrustpilot,
    },
  },
  trustpilotCode: {
    jsonValue: {
      value: data.trustpilotCode,
    },
  },
  showFooterLinks: {
    jsonValue: {
      value: data.showFooterLinks,
    },
  },
  footerLinks: {
    targetItems: data.footerLinks.map((link) =>
      createFooterLink(link.text, link.href, link.linktype)
    ),
  },
  footerNumberOfItemsInFirstColumn: {
    jsonValue: {
      value: data.footerNumberOfItemsInFirstColumn,
    },
  },
  showActionCta: {
    jsonValue: {
      value: data.showActionCta,
    },
  },
  actionCtaTitle: {
    jsonValue: {
      value: data.actionCtaTitle,
    },
  },
  actionCtaText: {
    jsonValue: {
      value: data.actionCtaText,
    },
  },
  actionCtaLink: {
    jsonValue: {
      value: {
        text: data.actionCtaText,
        href: data.actionCtaHref,
        class: "",
        id: "{00000000-0000-0000-0000-000000000000}",
        linktype: "internal",
      },
    },
  },
  socialIconsTitle: {
    jsonValue: {
      value: data.socialIconsTitle,
    },
  },
  socialIcons: {
    targetItems: data.socialIcons.map((icon) =>
      createSocialIcon(icon.src, icon.alt, icon.href, icon.text)
    ),
  },
  showSubscribeCta: {
    jsonValue: {
      value: data.showSubscribeCta,
    },
  },
  subscribeCtaTitle: {
    jsonValue: {
      value: data.subscribeCtaTitle,
    },
  },
  subscribeCtaText: {
    jsonValue: {
      value: data.subscribeCtaText,
    },
  },
  subscribeCtaLink: {
    jsonValue: {
      value: {
        text: data.subscribeCtaLinkText,
        href: data.subscribeCtaLinkHref,
        class: "",
        id: "{00000000-0000-0000-0000-000000000000}",
        linktype: "internal",
      },
    },
  },
  leftColumnTitle: {
    jsonValue: {
      value: data.leftColumnTitle,
    },
  },
  leftColumnDetails: {
    jsonValue: {
      value: data.leftColumnDetails,
    },
  },
  middleColumnTitle: {
    jsonValue: {
      value: data.middleColumnTitle,
    },
  },
  middleColumnDetails: {
    jsonValue: {
      value: data.middleColumnDetails,
    },
  },
  rightColumnTitle: {
    jsonValue: {
      value: data.rightColumnTitle,
    },
  },
  rightColumnDetails: {
    jsonValue: {
      value: data.rightColumnDetails,
    },
  },
  disclaimer: {
    jsonValue: {
      value: data.disclaimer,
    },
  },
  copyright: {
    jsonValue: {
      value: data.copyright,
    },
  },
  links: {
    jsonValue: {
      value: data.links,
    },
  },
});

const meta: Meta<StoryArgs> = {
  title: "Components/Footer",
  argTypes: {
    Logo: {
      name: "Logo Image Path",
      control: "text",
      table: { category: "Logo" },
    },
    LogoAlt: {
      name: "Logo Alt Text",
      control: "text",
      table: { category: "Logo" },
    },
    ShowRegionSelector: {
      name: "Show Region Selector",
      control: "boolean",
      table: { category: "Region Selector" },
    },
    ShowRegionSelectorInModal: {
      name: "Show Region Selector In Modal",
      control: "boolean",
      table: { category: "Region Selector" },
    },

    RegionSelectorModalTheme: {
      control: "select",
      options: MODAL_THEMES,
      table: { category: "Region Selector" },
      description: "Theme for the Region Selector modal",
    },

    RegionSelectorTitle: {
      name: "Region Selector Title",
      control: "text",
      table: { category: "Region Selector" },
    },
    RegionSelectorHref: {
      name: "Region Selector Link",
      control: "text",
      table: { category: "Region Selector" },
    },
    ShowTrustpilot: {
      name: "Show Trustpilot",
      control: "boolean",
      table: { category: "Trustpilot" },
    },
    TrustpilotCode: {
      name: "Trustpilot Code",
      control: "text",
      table: { category: "Trustpilot" },
    },
    ShowFooterLinks: {
      name: "Show Footer Links",
      control: "boolean",
      table: { category: "Footer Links" },
    },
    FooterNumberOfItemsInFirstColumn: {
      name: "Number of Items in First Column",
      control: "number",
      table: { category: "Footer Links" },
    },
    // Footer links controls
    FooterLink1Text: {
      name: "Footer Link 1 Text",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink1Href: {
      name: "Footer Link 1 URL",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink2Text: {
      name: "Footer Link 2 Text",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink2Href: {
      name: "Footer Link 2 URL",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink3Text: {
      name: "Footer Link 3 Text",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink3Href: {
      name: "Footer Link 3 URL",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink4Text: {
      name: "Footer Link 4 Text",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink4Href: {
      name: "Footer Link 4 URL",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink5Text: {
      name: "Footer Link 5 Text",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink5Href: {
      name: "Footer Link 5 URL",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink6Text: {
      name: "Footer Link 6 Text",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink6Href: {
      name: "Footer Link 6 URL",
      control: "text",
      table: { category: "Footer Links" },
    },
    FooterLink1LinkType: {
      name: "Footer Link 1 Type",
      control: "select",
      options: GLOBAL_LINK_TYPE_OPTIONS,
      table: { category: "Footer Links" },
    },
    FooterLink2LinkType: {
      name: "Footer Link 2 Type",
      control: "select",
      options: GLOBAL_LINK_TYPE_OPTIONS,
      table: { category: "Footer Links" },
    },
    FooterLink3LinkType: {
      name: "Footer Link 3 Type",
      control: "select",
      options: GLOBAL_LINK_TYPE_OPTIONS,
      table: { category: "Footer Links" },
    },
    FooterLink4LinkType: {
      name: "Footer Link 4 Type",
      control: "select",
      options: GLOBAL_LINK_TYPE_OPTIONS,
      table: { category: "Footer Links" },
    },
    FooterLink5LinkType: {
      name: "Footer Link 5 Type",
      control: "select",
      options: GLOBAL_LINK_TYPE_OPTIONS,
      table: { category: "Footer Links" },
    },
    FooterLink6LinkType: {
      name: "Footer Link 6 Type",
      control: "select",
      options: GLOBAL_LINK_TYPE_OPTIONS,
      table: { category: "Footer Links" },
    },
    ShowActionCta: {
      name: "Show Action CTA",
      control: "boolean",
      table: { category: "Action CTA" },
    },
    ActionCtaTitle: {
      name: "Action CTA Title",
      control: "text",
      table: { category: "Action CTA" },
    },
    ActionCtaText: {
      name: "Action CTA Text",
      control: "text",
      table: { category: "Action CTA" },
    },
    ActionCtaHref: {
      name: "Action CTA Link",
      control: "text",
      table: { category: "Action CTA" },
    },
    SocialIconsTitle: {
      name: "Social Icons Title",
      control: "text",
      table: { category: "Social" },
    },
    // Social icons controls
    SocialIcon1Src: {
      name: "Social Icon 1 Image Path",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon1Alt: {
      name: "Social Icon 1 Alt Text",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon1Href: {
      name: "Social Icon 1 URL",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon1Text: {
      name: "Social Icon 1 Text",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon2Src: {
      name: "Social Icon 2 Image Path",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon2Alt: {
      name: "Social Icon 2 Alt Text",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon2Href: {
      name: "Social Icon 2 URL",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon2Text: {
      name: "Social Icon 2 Text",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon3Src: {
      name: "Social Icon 3 Image Path",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon3Alt: {
      name: "Social Icon 3 Alt Text",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon3Href: {
      name: "Social Icon 3 URL",
      control: "text",
      table: { category: "Social" },
    },
    SocialIcon3Text: {
      name: "Social Icon 3 Text",
      control: "text",
      table: { category: "Social" },
    },
    ShowSubscribeCta: {
      name: "Show Subscribe CTA",
      control: "boolean",
      table: { category: "Subscribe" },
    },
    SubscribeCtaTitle: {
      name: "Subscribe CTA Title",
      control: "text",
      table: { category: "Subscribe" },
    },
    SubscribeCtaText: {
      name: "Subscribe CTA Text",
      control: "text",
      table: { category: "Subscribe" },
    },
    SubscribeCtaLinkText: {
      name: "Subscribe CTA Link Text",
      control: "text",
      table: { category: "Subscribe" },
    },
    SubscribeCtaLinkHref: {
      name: "Subscribe CTA Link",
      control: "text",
      table: { category: "Subscribe" },
    },
    LeftColumnTitle: {
      name: "Left Column Title",
      control: "text",
      table: { category: "Middle Content" },
    },
    LeftColumnDetails: {
      name: "Left Column Details",
      control: "text",
      table: { category: "Middle Content" },
    },
    MiddleColumnTitle: {
      name: "Middle Column Title",
      control: "text",
      table: { category: "Middle Content" },
    },
    MiddleColumnDetails: {
      name: "Middle Column Details",
      control: "text",
      table: { category: "Middle Content" },
    },
    RightColumnTitle: {
      name: "Right Column Title",
      control: "text",
      table: { category: "Middle Content" },
    },
    RightColumnDetails: {
      name: "Right Column Details",
      control: "text",
      table: { category: "Middle Content" },
    },
    Disclaimer: {
      name: "Disclaimer Text",
      control: "text",
      table: { category: "Bottom Content" },
    },
    Copyright: {
      name: "Copyright Text",
      control: "text",
      table: { category: "Bottom Content" },
    },
    Links: {
      name: "Links HTML",
      control: "text",
      table: { category: "Bottom Content" },
    },
    BackgroundColor: {
      name: "Background Color",
      control: "select",
      options: GLOBAL_BACKGROUND_COLOR_OPTIONS,
      table: { category: "Styling" },
    },
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Default: Story = {
  args: {
    Logo: "/images/Footer/logowhite.svg",
    LogoAlt: "Company Logo",
    ShowRegionSelector: true,
    ShowRegionSelectorInModal: false,
    RegionSelectorModalTheme: "",
    RegionSelectorTitle: "Select Region",
    RegionSelectorHref: "/regions",
    ShowTrustpilot: true,
    TrustpilotCode:
      "<div class='trustpilot-widget' data-locale='en-US' data-template-id='53aa8807dec7e10d38f59f32' data-businessunit-id='5ebd594b01eb5d0001495ad6' data-style-height='120px' data-style-width='240px' data-theme='dark' data-schema-type='Product'><a href='https://www.trustpilot.com/review/globalpayments.com' target='_blank' rel='noopener'>Trustpilot</a></div>",
    ShowFooterLinks: true,
    FooterNumberOfItemsInFirstColumn: 3,
    FooterLink1Text: "About Us",
    FooterLink1Href: "/about",
    FooterLink1LinkType: "internal",
    FooterLink2Text: "Contact",
    FooterLink2Href: "/contact",
    FooterLink2LinkType: "internal",
    FooterLink3Text: "Careers",
    FooterLink3Href: "/careers",
    FooterLink3LinkType: "internal",
    FooterLink4Text: "Privacy Policy",
    FooterLink4Href: "/privacy",
    FooterLink4LinkType: "internal",
    FooterLink5Text: "Terms of Service",
    FooterLink5Href: "/terms",
    FooterLink5LinkType: "internal",
    FooterLink6Text: "FAQ",
    FooterLink6Href: "/faq",
    FooterLink6LinkType: "internal",
    ShowActionCta: true,
    ActionCtaTitle: "Need Help?",
    ActionCtaText: "Contact Us",
    ActionCtaHref: "/contact",
    SocialIconsTitle: "Follow Us",
    SocialIcon1Src: "/images/Footer/fb-white.svg",
    SocialIcon1Alt: "Facebook",
    SocialIcon1Href: "https://facebook.com",
    SocialIcon1Text: "Facebook",
    SocialIcon2Src: "/images/Footer/x-white.svg",
    SocialIcon2Alt: "Twitter",
    SocialIcon2Href: "https://twitter.com",
    SocialIcon2Text: "Twitter",
    SocialIcon3Src: "/images/Footer/li-white.svg",
    SocialIcon3Alt: "LinkedIn",
    SocialIcon3Href: "https://linkedin.com",
    SocialIcon3Text: "LinkedIn",
    ShowSubscribeCta: true,
    SubscribeCtaTitle: "Stay Updated",
    SubscribeCtaText:
      "Subscribe to our newsletter for the latest updates and news.",
    SubscribeCtaLinkText: "Subscribe Now",
    SubscribeCtaLinkHref: "/subscribe",
    LeftColumnTitle: "Reach our support team",
    LeftColumnDetails:
      "<p>In the UK at <strong>0345 702 3344</strong></p>\n<p>In the Ireland at <strong>+44 0345 702 3344</strong></p>",
    MiddleColumnTitle: "Reach our sales team",
    MiddleColumnDetails:
      "<p>In the UK at <strong>0800 731 8921</strong></p>\n<p>In the Ireland at <strong>+44 200 3977 6008</strong></p>",
    RightColumnTitle: "Apply Online",
    RightColumnDetails:
      '<a class="btn btn-cta-secondary" href="https://www.globalpayments.com/en-ap/solutions">Start and Application</a>',
    Disclaimer:
      "<p>Global Payments Direct, Inc. is a registered ISO of Wells Fargo Bank, N.A., Concord, CA&#x2028<br />Global Payments Direct, Inc is a registered ISO of BMO Harris Bank N.A.</p><p>Global Payments Direct, Inc. is a registered ISO of Wells Fargo Bank, N.A., Concord, CA Global Payments Direct, Inc is a registered ISO of BMO Harris Bank N.A.All trademarks and service marks contained herein are the sole and exclusive property of their respective owners.</p>",
    Copyright: " Company Name",
    Links:
      '<span class="links"><a href="https://gpn-sc-p-cm.dataweavers.io/terms-of-use"><span class="p-xs">Terms of Use</span></a>&nbsp; &nbsp; <a href="https://gpn-sc-p-cm.dataweavers.io/privacy-statement"><span class="p-xs">Privacy Statement</span></a>&nbsp;&nbsp;<a id="ot-sdk-btn" class="p-xs ot-sdk-show-settings text-white px-1 bg-transparent" style="font-size:14px;font-weight: normal">Cookie Settings</a>&nbsp;&nbsp; <a href="https://gpn-sc-p-cm.dataweavers.io/notices/modern-slavery-act"><span class="p-xs">Do not sell and share my personal information</span></a>\n</span>',
    BackgroundColor: "dark",
  },
  decorators: [withTrustpilot],
  render: (args: StoryArgs) => {
    // Create footer links array from args
    const footerLinks = [
      {
        text: args.FooterLink1Text,
        href: args.FooterLink1Href,
        linktype: args.FooterLink1LinkType,
      },
      {
        text: args.FooterLink2Text,
        href: args.FooterLink2Href,
        linktype: args.FooterLink2LinkType,
      },
      {
        text: args.FooterLink3Text,
        href: args.FooterLink3Href,
        linktype: args.FooterLink3LinkType,
      },
      {
        text: args.FooterLink4Text,
        href: args.FooterLink4Href,
        linktype: args.FooterLink4LinkType,
      },
      {
        text: args.FooterLink5Text,
        href: args.FooterLink5Href,
        linktype: args.FooterLink5LinkType,
      },
      {
        text: args.FooterLink6Text,
        href: args.FooterLink6Href,
        linktype: args.FooterLink6LinkType,
      },
    ].filter((link) => link.text && link.href); // Filter out empty links

    // Create social icons array from args
    const socialIcons = [
      {
        src: args.SocialIcon1Src,
        alt: args.SocialIcon1Alt,
        href: args.SocialIcon1Href,
        text: args.SocialIcon1Text,
      },
      {
        src: args.SocialIcon2Src,
        alt: args.SocialIcon2Alt,
        href: args.SocialIcon2Href,
        text: args.SocialIcon2Text,
      },
      {
        src: args.SocialIcon3Src,
        alt: args.SocialIcon3Alt,
        href: args.SocialIcon3Href,
        text: args.SocialIcon3Text,
      },
    ].filter((icon) => icon.src && icon.href); // Filter out empty icons

    const backendData: FooterData = {
      logo: args.Logo,
      logoAlt: args.LogoAlt,
      showRegionSelector: args.ShowRegionSelector,
      showRegionSelectorInModal: args.ShowRegionSelectorInModal,
      regionSelectorModalTheme: args.RegionSelectorModalTheme,
      regionSelectorTitle: args.RegionSelectorTitle,
      regionSelectorHref: args.RegionSelectorHref,
      showTrustpilot: args.ShowTrustpilot,
      trustpilotCode: args.TrustpilotCode,
      showFooterLinks: args.ShowFooterLinks,
      footerNumberOfItemsInFirstColumn: args.FooterNumberOfItemsInFirstColumn,
      footerLinks: footerLinks,
      showActionCta: args.ShowActionCta,
      actionCtaTitle: args.ActionCtaTitle,
      actionCtaText: args.ActionCtaText,
      actionCtaHref: args.ActionCtaHref,
      socialIconsTitle: args.SocialIconsTitle,
      socialIcons: socialIcons,
      showSubscribeCta: args.ShowSubscribeCta,
      subscribeCtaTitle: args.SubscribeCtaTitle,
      subscribeCtaText: args.SubscribeCtaText,
      subscribeCtaLinkText: args.SubscribeCtaLinkText,
      subscribeCtaLinkHref: args.SubscribeCtaLinkHref,
      leftColumnTitle: args.LeftColumnTitle,
      leftColumnDetails: args.LeftColumnDetails,
      middleColumnTitle: args.MiddleColumnTitle,
      middleColumnDetails: args.MiddleColumnDetails,
      rightColumnTitle: args.RightColumnTitle,
      rightColumnDetails: args.RightColumnDetails,
      disclaimer: args.Disclaimer,
      copyright: args.Copyright,
      links: args.Links,
      backgroundColorVariant: args.BackgroundColor,
    };

    return (
      <Footer
        params={{
          backgroundColorVariant: JSON.stringify({
            Value: { value: backendData.backgroundColorVariant },
          }),
        }}
        fields={{
          componentName: "Footer",
          pageEditing: false,
          data: {
            item: createFooterStructure(backendData),
          },
        }}
      />
    );
  },
};
