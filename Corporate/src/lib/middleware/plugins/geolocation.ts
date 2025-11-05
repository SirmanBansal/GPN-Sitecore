import { NextRequest, NextResponse } from 'next/server';
import config from '@/temp/config';
import { MiddlewarePlugin } from '..';
import localDebug, { enableCustomDebug } from '@/lib/_platform/logging/debug-log';
import { graphqlFetcher } from '@/utils/graphqlFetcher';
import {
  GeolocationConstants,
  IpHeader,
  CountryToLanguageMappingTemplate,
} from '@/constants/appConstants';
import { GET_LOCALE_FROM_COUNTRY_CODE } from '@/queries/getLocaleFromCountryCode';
import { sites, Site } from '@/utils/locales';
import { GET_PAGE_GEO_AND_COUNTRY_TO_LANGUAGE_ID } from '@/queries/getPageGeoAndCountryToLanguageID';
import { siteResolver } from 'lib/site-resolver';

class GeolocationPlugin implements MiddlewarePlugin {
  order = 2;

  async exec(req: NextRequest, res?: NextResponse): Promise<NextResponse> {
    const url = req.nextUrl;
    const locale = req.nextUrl.locale;
    const pathname = url.pathname;
    const hostname = req?.headers?.get('x-forwarded-host');
    const siteData = siteResolver.getByHost(hostname ?? '');
    const siteName = 'BuildguideHeadless'; // Statically configured the sitename temporarily for hotfix
    const siteLanguage = siteData?.language;

    const site = sites.find((site: Site) => site.name.toLowerCase() === siteName.toLowerCase());
    // Flatten and trim all locale values from site.languages object
    const siteValidLocales = site
      ? Object.values(site.languages)
          .flat()
          .map((locale: string) => locale.trim().toLowerCase())
      : [];

    // Fetch siteRootPath and siteId from the site[] array if available
    const siteRootPath: string | null = site?.path ?? null;
    const siteId: string | null = site?.id ?? null;
    const siteDefaultLanguage: string | null = site?.defaultLanguage ?? null;

    // Check if the pathname already starts with the locale
    const alreadyHasLocale =
      locale && pathname.toLowerCase().startsWith(`/${locale.toLowerCase()}`);

    // If it already has locale, use as-is; else, prepend if locale exists
    let fullPathWithLocale: string;
    if (alreadyHasLocale) {
      fullPathWithLocale = pathname;
    } else if (
      locale &&
      siteDefaultLanguage &&
      locale.toLowerCase() !== siteDefaultLanguage.toLowerCase()
    ) {
      fullPathWithLocale = `/${locale}${pathname}`;
    } else {
      fullPathWithLocale = pathname;
    }
    const localeFromURL = this.getLocaleFromURL(fullPathWithLocale);
    enableCustomDebug('gpn-jss:geolocation');
    localDebug.geolocation(`[Geolocation] Request URL: ${req.url}`);
    localDebug.geolocation(`[Geolocation] Request pathname: ${pathname}`);
    localDebug.geolocation(`[Geolocation] Request locale: ${locale}`);
    localDebug.geolocation(`[Geolocation] Request fullPathWithLocale: ${fullPathWithLocale}`);
    localDebug.geolocation(`[Geolocation] Site ID: ${siteId}`);
    const languageCookie = req.cookies.get(GeolocationConstants.languageCookieName)?.value;
    localDebug.geolocation(`[Geolocation] Language cookie value: ${languageCookie}`);
    localDebug.geolocation(`[Geolocation] Site root path: ${siteRootPath}`);
    localDebug.geolocation(`[Geolocation] Site default language: ${siteDefaultLanguage}`);
    localDebug.geolocation(`[Geolocation] Hostname by NextUrl: ${req.nextUrl.hostname}`);
    localDebug.geolocation(`[Geolocation] Hostname: ${hostname}`);
    localDebug.geolocation(`[Geolocation] Site name: ${siteName}`);
    localDebug.geolocation(`[Geolocation] Site language: ${siteLanguage}`);
    localDebug.geolocation('[Geolocation] Geolocation middleware triggered.');
    localDebug.geolocation(`[Geolocation] Valid locale found in URL initially: ${localeFromURL}.`);
    localDebug.geolocation(`[Geolocation] Site valid locales: ${siteValidLocales}.`);
    localDebug.geolocation(`[Geolocation] Site data: ${site}`);

    //  1. Check locale in URL — if valid, store in cookie and exit immediately
    if (localeFromURL && siteValidLocales.includes(localeFromURL.toLowerCase())) {
      const response = res || NextResponse.next();
      response.cookies.set(GeolocationConstants.languageCookieName, localeFromURL.toLowerCase(), {
        path: '/',
      });
      localDebug.geolocation(
        `[Geolocation] Valid locale found in URL: ${localeFromURL}. Skipping further checks.`
      );
      return response;
    }

    //  2. If no valid locale in URL, check cookie
    const localeCookie = req.cookies.get(GeolocationConstants.languageCookieName)?.value;
    if (localeCookie && siteValidLocales.includes(localeCookie)) {
      if (localeCookie !== siteDefaultLanguage?.toLowerCase()) {
        const cleanedPathname = pathname.startsWith(`/${localeCookie}`)
          ? pathname.replace(`/${localeCookie}`, '')
          : pathname;
        localDebug.geolocation(
          `[Geolocation] Valid locale found in cookie: ${localeCookie}. Redirecting to localized path.`
        );
        return NextResponse.redirect(new URL(`/${localeCookie}${cleanedPathname}`, req.url));
      } else {
        localDebug.geolocation(
          ` [Geolocation] Cookie locale is default language. Proceeding without redirect.`
        );
        return res || NextResponse.next();
      }
    }

    //  3. If locale not in URL and not in cookie, continue to geo-detection logic
    // Try to get geo-detection flag from site[]
    const siteGeoDetectionFlag: boolean | undefined = site?.enableGeoDetection;

    // . Check geo-detection flag: site-level first, then page-level
    if (siteGeoDetectionFlag === false) {
      localDebug.geolocation(' [Geolocation] Site-level geo-detection is disabled.');
      return res || NextResponse.next();
    } else if (siteGeoDetectionFlag === true) {
      localDebug.geolocation(' [Geolocation] Site-level geo-detection is enabled.');
    }

    if (!siteId) {
      localDebug.geolocation(
        ' [Geolocation] Site ID is null. Cannot fetch page geo and language mapping ID.'
      );
      return res || NextResponse.next();
    }

    if (!siteRootPath) {
      localDebug.geolocation(
        ' [Geolocation] No matching site root path found ' +
          'for the current site. Cannot fetch page geo and language mapping ID.'
      );
      return res || NextResponse.next();
    }

    // Check page-level geo-detection flag and mapping ID
    const { enableGeoDetection, mappingId: CountryToLanguageMappingItemId } =
      await this.getPageGeoAndLanguageMappingID(
        siteRootPath,
        siteId,
        fullPathWithLocale,
        siteLanguage
      );

    localDebug.geolocation(
      `[Geolocation] Page-level geo-detection: ${enableGeoDetection}, Mapping ID: ${CountryToLanguageMappingItemId}`
    );
    if (!enableGeoDetection) {
      localDebug.geolocation(' [Geolocation] Page-level geo-detection is disabled.');
      const response = res || NextResponse.next();
      return response;
    }
    if (!CountryToLanguageMappingItemId) {
      const fallbackResponse = res || NextResponse.next();
      fallbackResponse.cookies.set(GeolocationConstants.showRegionSelectorModalCookieName, 'true', {
        path: '/',
      });
      return fallbackResponse;
    }

    // 4. Get IP and country code
    const ip = req.ip || req.headers.get(IpHeader || 'x-forwarded-for');
    localDebug.geolocation(`[Geolocation] IP address detected: ${ip}`);
    if (!ip) {
      localDebug.geolocation(' [Geolocation] No IP address found. Showing region selector modal.');
      const fallbackResponse = res || NextResponse.next();
      fallbackResponse.cookies.set(GeolocationConstants.showRegionSelectorModalCookieName, 'true', {
        path: '/',
      });
      return fallbackResponse;
    }

    const { countryCode, regionCode } = await this.getCountryCodeFromIP(ip);
    localDebug.geolocation(
      `[Geolocation] Detected countryCode: ${countryCode}, regionCode: ${regionCode}`
    );
    if (!countryCode && !regionCode) {
      localDebug.geolocation(
        ' [Geolocation] Could not detect country. Proceeding to show region selector modal.'
      );
      const fallbackResponse = NextResponse.next();
      fallbackResponse.cookies.set(GeolocationConstants.showRegionSelectorModalCookieName, 'true', {
        path: '/',
      });
      return fallbackResponse;
    }

    // 5. Map country to locale and redirect
    let dynamicLocale: string | null = null;
    if (countryCode) {
      dynamicLocale = await this.getLocaleFromCountryCode(
        countryCode,
        CountryToLanguageMappingItemId,
        siteLanguage,
        regionCode ?? undefined
      );
    }
    localDebug.geolocation(
      `[Geolocation] Dynamic locale determined from geo-detection: ${dynamicLocale}`
    );
    if (dynamicLocale) {
      const currentLocaleInURL = this.getLocaleFromURL(pathname);
      if (currentLocaleInURL?.toLowerCase() !== dynamicLocale.toLowerCase()) {
        const response = NextResponse.redirect(new URL(`/${dynamicLocale}${pathname}`, req.url));
        response.cookies.set(GeolocationConstants?.languageCookieName, dynamicLocale, {
          path: '/',
        });
        return response;
      }
      // If already at the correct locale, just proceed
      return res || NextResponse.next();
    } else {
      localDebug.geolocation(
        ` [Geolocation] Geo-detected locale "${dynamicLocale}" not in validLocales`
      );
    }

    // 6. Fallback
    localDebug.geolocation(` [Geolocation] No locale mapping found for country: ${countryCode}`);
    const fallbackResponse = res || NextResponse.next();
    fallbackResponse.cookies.set(GeolocationConstants.showRegionSelectorModalCookieName, 'true', {
      path: '/',
    });
    return fallbackResponse;
  }

  private getLocaleFromURL(pathname: string): string | null {
    // Match locales like 'en', 'en-ca', or 'en-us' at the start of the path, with or without leading slash
    const match = pathname.match(/^\/?([a-z]{2}(?:-[a-z]{2,4})?)/i);
    return match ? match[1].toLowerCase() : null;
  }

  private async getPageGeoAndLanguageMappingID(
    siteRootPath: string,
    siteID: string,
    path: string,
    siteLanguage: string
  ): Promise<{ enableGeoDetection: boolean; mappingId: string | null }> {
    try {
      // Remove leading slash from path if present to avoid double slashes
      const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
      const query = GET_PAGE_GEO_AND_COUNTRY_TO_LANGUAGE_ID(
        siteRootPath,
        siteID,
        normalizedPath,
        siteLanguage
      );

      const data = await graphqlFetcher<{
        item?: { EnableGeoDetection?: { value: string } };
        search?: { results?: { id: string; name: string }[] };
      }>(query, {});
      const enableGeoDetection = data?.item?.EnableGeoDetection?.value === '1';
      const mappingId = data?.search?.results?.[0]?.id ?? null;

      return { enableGeoDetection, mappingId };
    } catch (error) {
      localDebug.geolocation(' [Geolocation] Error fetching geo-detection flag:', error);
      return { enableGeoDetection: false, mappingId: null };
    }
  }

  private async getCountryCodeFromIP(
    ip: string
  ): Promise<{ countryCode: string | null; regionCode: string | null }> {
    let regionCode: string;

    try {
      const accountId = config.maxmindAccountId;
      const licenseKey = config.maxmindLicenseKey;

      if (!accountId || !licenseKey) {
        localDebug.geolocation(
          ' [Geolocation] MaxMind credentials not found. Skipping country code lookup.'
        );
        return { countryCode: null, regionCode: null };
      }

      // Edge-compatible  encoding

      const encodedAuth = btoa(`${accountId}:${licenseKey}`);

      const response = await fetch(`https://geoip.maxmind.com/geoip/v2.1/city/${ip}`, {
        headers: {
          Authorization: `Basic ${encodedAuth}`,
        },
      });

      if (!response.ok) {
        localDebug.geolocation(
          ' [Geolocation] Failed response from MaxMind service:',
          response.statusText
        );
        return { countryCode: null, regionCode: null };
      }

      const data = await response.json();
      const countryCode = data?.country?.iso_code ?? null;
      // Subdivisions is an array, take the first region if available
      regionCode =
        Array.isArray(data?.subdivisions) && data.subdivisions.length > 0
          ? data.subdivisions[0]?.iso_code ?? null
          : null;

      return { countryCode, regionCode };
    } catch (err) {
      localDebug.geolocation(' [Geolocation] Failed to fetch country from MaxMind service:', err);
      return { countryCode: null, regionCode: null };
    }
  }
  private async getLocaleFromCountryCode(
    countryIsoCode: string,
    CountryToLanguageMappingItemId: string | null,
    siteLanguage: string,
    regionCode?: string
  ): Promise<string | null> {
    try {
      const data = await graphqlFetcher<LocaleSearchResponse>(GET_LOCALE_FROM_COUNTRY_CODE, {
        sitePath: CountryToLanguageMappingItemId,
        templatePath: CountryToLanguageMappingTemplate,
        countryIsoCode,
        language: siteLanguage,
      });

      // 1. Check Primary language for region for a valid locale first (priority)

      const children = data?.search?.results?.[0]?.children?.results;
      if (children && Array.isArray(children) && regionCode) {
        const matchingRegion = children.find(
          (region) =>
            region?.RegionIsoCode?.value &&
            region.RegionIsoCode.value.toLowerCase() === regionCode.toLowerCase()
        );
        const locale = matchingRegion?.PrimaryLanguage?.targetItem?.IsoCode?.jsonValue?.value;
        if (locale) {
          return locale;
        }
      }

      // 2. Fallback to the main result's locale
      const fallbackLocale =
        data?.search?.results?.[0]?.PrimaryLanguage?.targetItem?.IsoCode?.jsonValue?.value ?? null;
      return fallbackLocale;
    } catch (error) {
      localDebug.geolocation(' [Geolocation] Error fetching locale from country code:', error);
      return null;
    }
  }
}

interface LocaleResult {
  name: string;
  CountryName?: { value: string };
  CountryIsoCode?: { value: string };
  PrimaryLanguage?: {
    targetItem?: {
      id: string;
      name: string;
      IsoCode?: {
        jsonValue?: {
          value?: string;
        };
      };
    };
  };
  children?: {
    results?: RegionResult[];
  };
}

interface RegionResult {
  RegionName?: { value: string };
  RegionIsoCode?: { value: string };
  PrimaryLanguage?: {
    targetItem?: {
      id: string;
      name: string;
      IsoCode?: {
        jsonValue?: {
          value?: string;
        };
      };
    };
  };
}

interface LocaleSearchResponse {
  search?: {
    results?: LocaleResult[];
  };
}

export type SiteParent = {
  parent?: {
    parent?: {
      path: string;
      id: string;
      EnableGeoDetection: string;
    };
  };
};

export type SiteValueField = {
  value: string;
};

export const geolocationPlugin = new GeolocationPlugin();
