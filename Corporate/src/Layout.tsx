import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import {
  Placeholder,
  LayoutServiceData,
  Field,
  HTMLLink,
  ImageField,
  ComponentRendering,
} from '@sitecore-jss/sitecore-jss-nextjs';
import config from 'temp/config';
import Scripts from 'src/Scripts';
import { VisitorIdentification } from 'src/components/analytics/VisitorIdentification';
import { initializeAnalyticsTracking } from './utils/analyticsTracking';
import { observeFormsForTracking, populateTrackingFields } from './utils/formTracking';
import { ModalProvider } from './components/ui/Modal/ModalProvider';
import OverlayLinkHandler from './components/ui/Modal/OverlayLinkHandler';
import RegionSelectorModal from './components/ui/Modal/RegionSelectorModal';
import { PageViewTracker } from '@/components/analytics/PageViewTracker';
import { useSitecoreTracking } from '@/components/analytics/SitecoreTracking';
import TrustpilotWidgetRefresher from './components/meta/TrustPilotRefresher';
import { FooterProps } from './components/common/Footer/Footer.types';
import localDebug from '@/lib/_platform/logging/debug-log';
import { useRouter } from 'next/router';
import type { RouteData } from '@sitecore-jss/sitecore-jss-nextjs';
import { formatToGuid } from './utils/tools';

// Prefix public assets with a public URL to enable compatibility with Sitecore Experience Editor.
// If you're not supporting the Experience Editor, you can remove this.
const publicUrl = config.publicUrl;

interface CanonicalAlternate {
  Href: string;
  HrefLang: string;
  IsCanonical: boolean;
}
interface LayoutProps {
  layoutData: LayoutServiceData;
  headLinks: HTMLLink[];
  canonicalAlternates?: CanonicalAlternate[] | null;
  trackingDisabled?: boolean;
}

interface RouteFields {
  [key: string]: unknown;
  Title?: Field;
  OpenGraphTitle?: Field;
  OpenGraphDescription?: Field;
  OpenGraphImageUrl?: ImageField;
  OpenGraphType?: Field;
  OpenGraphSiteName?: Field;
  OpenGraphAppId?: Field;
  OpenGraphAdmins?: Field;
  MetaKeywords?: Field;
  MetaTitle?: Field;
  MetaDescription?: Field;
  Robots?: {
    fields: { Value: Field };
  };
  NoFollow?: { value: boolean };
  NoIndex?: { value: boolean };
  NoSnippet?: { value: boolean };
  TwitterType?: Field;
  TwitterTitle?: Field;
  TwitterDescription?: Field;
  TwitterImage?: ImageField;
  TwitterSite?: Field;
}

type ContextTracking = {
  profiles?: Array<{ name: string; keys: Record<string, number> }>;
  campaigns?: Array<{ id: string }>;
  events?: Array<{ id: string }>;
  goals?: Array<{ id: string }>;
};

//  Helper to extract FooterProps
function getFooterComponentProps(route: RouteData): FooterProps | null {
  const footerPlaceholder = route?.placeholders?.['gpn-headless-footer'];
  if (footerPlaceholder && Array.isArray(footerPlaceholder)) {
    for (const rendering of footerPlaceholder) {
      if ((rendering as ComponentRendering).placeholders) {
        const placeholders = (rendering as ComponentRendering).placeholders;
        if (placeholders?.['sxa-bg-footer']) {
          const sxaBgFooter = placeholders['sxa-bg-footer'];
          if (Array.isArray(sxaBgFooter)) {
            const footerRendering = sxaBgFooter.find((item) =>
              (item as ComponentRendering)?.componentName?.toLowerCase().includes('footer')
            );
            if (footerRendering) {
              return {
                rendering: footerRendering,
              } as FooterProps;
            }
          }
        }
      }
    }
  }
  return null;
}

const ScriptsInjector = ({ content, isEditing }: { content: string; isEditing: boolean }) => {
  useEffect(() => {
    if (!content) {
      return;
    }

    try {
      const container = document.createElement('div');
      container.innerHTML = content;

      // List of all possible head elements we want to handle
      const elementTypes = ['script', 'link', 'noscript', 'meta', 'style'];

      elementTypes.forEach((type) => {
        const elements = container.getElementsByTagName(type);

        Array.from(elements).forEach((element) => {
          try {
            // Skip OneTrust scripts when in editing mode
            if (isEditing && type === 'script') {
              const src = element.getAttribute('src') || '';
              if (
                src.includes('cookielaw.org/consent') ||
                src.includes('cookielaw.org/scripttemplates/otSDKStub.js')
              ) {
                return; // Skip this script
              }
            }

            const newElement = document.createElement(type);

            // Copy all attributes
            Array.from(element.attributes).forEach((attr) => {
              try {
                newElement.setAttribute(attr.name, attr.value);
              } catch (attrError) {
                console.error(`Error setting attribute ${attr.name} for ${type}:`, attrError);
              }
            });

            // Handle inner content (important for script, noscript, and style tags)
            if (element.innerHTML) {
              newElement.innerHTML = element.innerHTML;
            }

            // Special handling for noscript elements with iframes
            if (type === 'noscript') {
              // For noscript tags, we'll append to body as they're typically used there
              if (!document.body.contains(newElement)) {
                document.body.appendChild(newElement);
              }
            } else {
              // All other elements go to head
              if (!document.head.contains(newElement)) {
                document.head.appendChild(newElement);
              }
            }
          } catch (elementError) {
            console.error(`Error processing ${type} element:`, elementError);
          }
        });
      });
    } catch (error) {
      console.error('Error in ScriptsInjector:', error);
    }
  }, [content, isEditing]);

  return null;
};

const Layout = ({ layoutData, headLinks, trackingDisabled }: LayoutProps): JSX.Element => {
  const [scriptsSnippets, setScriptsSnippetsHtml] = useState('');
  const { route } = layoutData.sitecore;

  const fields = route?.fields as RouteFields;
  const isPageEditing = layoutData.sitecore.context.pageEditing;
  const canonicalAlternates = layoutData.sitecore.context.canonicalAlternates;
  const mainClassPageEditing = isPageEditing ? 'editing-mode' : 'prod-mode';
  const siteName = layoutData?.sitecore?.context?.site?.name || config.sitecoreSiteName;

  const { triggerCampaign, triggerEvent, triggerGoal } = useSitecoreTracking(siteName);
  const tracking = (layoutData.sitecore.context.tracking as ContextTracking) || {};
  const router = useRouter();

  // Track campaigns, events, and goals from the context
  useEffect(() => {
    tracking.campaigns?.forEach((c) => triggerCampaign(c.id));
    tracking.events?.forEach((e) => triggerEvent(e.id));
    tracking.goals?.forEach((g) => triggerGoal(g.id));
  }, [tracking, triggerCampaign, triggerEvent, triggerGoal]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const urlParams = new URLSearchParams(window.location.search);
    const campaignId = urlParams.get('sc_camp');

    const formattedId = (() => {
      if (!campaignId || campaignId.length !== 32) return null;
      return formatToGuid(campaignId);
    })();

    if (formattedId) {
      triggerCampaign(formattedId);
    }
  }, [router.query.sc_camp, triggerCampaign]);

  const ogTitle =
    fields?.OpenGraphTitle?.value?.toString() ||
    fields?.Title?.value?.toString() ||
    route?.displayName?.toString() ||
    route?.name?.toString();
  const ogDescription = fields?.OpenGraphDescription?.value?.toString();
  const ogImage = fields?.OpenGraphImageUrl?.value?.src?.toString();
  const ogType = fields?.OpenGraphType?.value?.toString();
  const ogSiteName = fields?.OpenGraphSiteName?.value?.toString();
  const ogAppId = fields?.OpenGraphAppId?.value?.toString();
  const ogAdmins = fields?.OpenGraphAdmins?.value?.toString();
  const robot = fields?.Robots?.fields?.Value?.value.toString();
  const metaTitle = fields?.MetaTitle?.value?.toString();
  const metaDescription = fields?.MetaDescription?.value?.toString();
  const metaKeywords = fields?.MetaKeywords?.value?.toString();
  const twitterType = fields?.TwitterType?.value?.toString();
  const twitterTitle = fields?.TwitterTitle?.value?.toString();
  const twitterDescription = fields?.TwitterDescription?.value?.toString();
  const twitterImage = fields?.TwitterImage?.value?.src?.toString();
  const twitterSite = fields?.TwitterSite?.value?.toString();

  useEffect(() => {
    let snippetHtml = '';
    const headPlaceholder = route?.placeholders['gpn-headless-head'];

    if (headPlaceholder && Array.isArray(headPlaceholder)) {
      headPlaceholder.forEach((rendering) => {
        if ((rendering as ComponentRendering).placeholders) {
          const placeholders = (rendering as ComponentRendering).placeholders;

          if (placeholders?.['sxa-metadata']) {
            const sxaMetadata = placeholders['sxa-metadata'];

            sxaMetadata.forEach((item) => {
              if ((item as ComponentRendering).fields) {
                const fields = (item as ComponentRendering).fields;

                if (fields?.Html && 'value' in fields.Html) {
                  snippetHtml += fields.Html.value;
                }
              }
            });
          }
        }
      });
    }

    setScriptsSnippetsHtml(snippetHtml);
  }, [route]);

  const renderJsonLd = () => {
    const jsonLdArray = layoutData?.sitecore?.context?.jsonldschema;

    if (!jsonLdArray || !Array.isArray(jsonLdArray) || jsonLdArray.length === 0) {
      return null;
    }

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArray) }}
      />
    );
  };

  useEffect(() => {
    const loadDataLayerScript = async () => {
      if (layoutData?.sitecore?.context?.pageEditing) return;

      if (!window.__dataLayerPushedPaths) {
        window.__dataLayerPushedPaths = new Set();
      }

      const currentPath = router.asPath;

      // ✅ Immediately mark as pushed to prevent race conditions
      if (window.__dataLayerPushedPaths.has(currentPath)) return;
      window.__dataLayerPushedPaths.add(currentPath);

      // --- REMOVE OLD SCRIPTS ---
      document.getElementById('datalayer-user-data-script')?.remove();
      document.getElementById('datalayer-page-data-script')?.remove();

      try {
        // --- USER DATA from API ---
        const res = await fetch('/api/proxy/datalayer/getdata');
        const data = await res.json();
        const userData = data?.DataLayer?.user;

        if (userData) {
          const userDataScript = document.createElement('script');
          userDataScript.id = 'datalayer-user-data-script';
          userDataScript.type = 'text/javascript';
          userDataScript.innerHTML = `
            window.dataLayer = window.dataLayer || [];
            dataLayer.push({ user: ${JSON.stringify(userData)} });
          `;
          document.head.insertBefore(userDataScript, document.head.firstChild);
        }

        // --- PAGE DATA from Sitecore Context ---
        const pageData = (layoutData.sitecore.context.dataLayer as DataLayer)?.DataLayer?.page;

        if (pageData) {
          const pageDataScript = document.createElement('script');
          pageDataScript.id = 'datalayer-page-data-script';
          pageDataScript.type = 'text/javascript';
          pageDataScript.innerHTML = `
            window.dataLayer = window.dataLayer || [];
            dataLayer.push({
              event: "page_view",
              page: ${JSON.stringify(pageData)}
            });
          `;
          document.body.appendChild(pageDataScript);
        }
      } catch (error) {
        localDebug.datalayer('Failed to load and inject data layer:', error);
      }
    };

    if (typeof window !== 'undefined') {
      loadDataLayerScript();
    }
  }, [router.asPath]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      initializeAnalyticsTracking(); // Click tracking & dynamic attributes
      populateTrackingFields(); // Populate hidden fields
      observeFormsForTracking();
    }
  }, []);

  const footerProps = route ? getFooterComponentProps(route) : null;

  return (
    <>
      <Scripts />
      <Head>
        <title>{fields?.Title?.value?.toString() || 'Page'}</title>
        {ogTitle && <meta property="og:title" content={ogTitle} />}
        {ogDescription && <meta property="og:description" content={ogDescription} />}
        {ogImage && <meta property="og:image" content={ogImage} />}
        {ogType && <meta property="og:type" content={ogType} />}
        {ogSiteName && <meta property="og:site_name" content={ogSiteName} />}
        {ogAppId && <meta property="og:app_id" content={ogAppId} />}
        {ogAdmins && <meta property="og:admins" content={ogAdmins} />}
        {metaTitle && <meta name="title" content={metaTitle} />}
        {metaDescription && <meta name="description" content={metaDescription} />}
        {metaKeywords && <meta name="keywords" content={metaKeywords} />}
        {twitterType && <meta name="twitter:card" content={twitterType} />}
        {twitterSite && <meta name="twitter:site" content={twitterSite} />}
        {twitterTitle && <meta name="twitter:title" content={twitterTitle} />}
        {twitterDescription && <meta name="twitter:description" content={twitterDescription} />}
        {twitterImage && <meta name="twitter:image" content={twitterImage} />}
        {(canonicalAlternates as CanonicalAlternate[])?.map(
          (alternate, index: number) =>
            alternate?.HrefLang && (
              <link
                key={`alternate-${index}`}
                rel="alternate"
                href={alternate?.Href}
                hrefLang={alternate.HrefLang}
              />
            )
        )}
        {Array.isArray(canonicalAlternates) &&
          (() => {
            const canonical = canonicalAlternates.find((c) => c.IsCanonical);
            return canonical ? (
              <link rel="canonical" href={canonical.Href} key="canonical" />
            ) : null;
          })()}

        {robot && <meta name="robots" content={robot} />}

        <link rel="icon" href={`${publicUrl}/favicon.ico`} />
        {headLinks.map((headLink) => (
          <link rel={headLink.rel} key={headLink.href} href={headLink.href} />
        ))}
        {/* Note - Trustpilot script | Shall be configurable from sitecore in future */}
        <script
          type="text/javascript"
          src="//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
          async
        ></script>
        {renderJsonLd()}
      </Head>

      <ScriptsInjector content={scriptsSnippets} isEditing={isPageEditing === true} />
      <TrustpilotWidgetRefresher />

      <VisitorIdentification />
      <PageViewTracker trackingDisabled={trackingDisabled}>
        {/* root placeholder for the app, which we add components to using route data */}
        {route && <Placeholder name="gpn-headless-body-top" rendering={route} />}
        <ModalProvider>
          <OverlayLinkHandler />
          {footerProps && <RegionSelectorModal {...footerProps} />}
          <div className={mainClassPageEditing}>
            <header>
              <div id="header">
                {route && <Placeholder name="gpn-headless-header" rendering={route} />}
              </div>
            </header>
            <main>
              <div id="content">
                {route && <Placeholder name="gpn-headless-main" rendering={route} />}
              </div>
            </main>
            <footer>
              <div id="footer">
                {route && <Placeholder name="gpn-headless-footer" rendering={route} />}
              </div>
            </footer>
          </div>
        </ModalProvider>
      </PageViewTracker>
    </>
  );
};

export default Layout;
