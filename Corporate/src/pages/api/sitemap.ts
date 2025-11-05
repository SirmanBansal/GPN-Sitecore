import type { NextApiRequest, NextApiResponse } from 'next';
import { getSiteLanguages, SiteLanguages } from '@/utils/locales';
import {
  fetchSitemapWithPagination,
  fetchSitemapSetting,
} from '@/lib/sitemap-fetcher/enhancedSitemapFetcher';

/**
 * Generates sitemap index XML for multiple locales.
 *
 * @param locales - Array of locale codes.
 * @param baseUrl - Base URL of the website.
 * @returns XML string containing the sitemap index.
 */
interface QueryParams {
  locale?: string | string[];
}

interface SitemapItem {
  url?: { path: string };
  language?: { name: string };
  priority?: { jsonValue?: unknown };
  changeFrequency?: { jsonValue?: unknown };
  lastmod?: { value: string };
}

// Helper function to safely extract values from jsonValue
const getJsonValue = (field: { jsonValue?: unknown }): string => {
  if (!field?.jsonValue) return '';

  const jsonValue = field.jsonValue as Record<string, unknown>;

  // Try the nested structure first (fields.Value.value)
  if (jsonValue.fields) {
    const fields = jsonValue.fields as Record<string, unknown>;
    if (fields.Value) {
      const value = fields.Value as Record<string, unknown>;
      return String(value.value || '');
    }
  }

  // Try direct value access
  if (jsonValue.value) {
    return String(jsonValue.value);
  }

  return '';
};

const generateSitemapIndex = (baseUrl: string, sitemapLocale: SiteLanguages): string => {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${Object.keys(sitemapLocale)
    .map(
      (region) =>
        `<sitemap>
    <loc>${baseUrl}/${region}-sitemap.xml</loc>
  </sitemap>`
    )
    .join('\n  ')}
</sitemapindex>`;
};

const sitemapApi = async (req: NextApiRequest, res: NextApiResponse): Promise<void> => {
  try {
    const hostname = req.headers.host;
    const SITEMAP_LOCALE = getSiteLanguages(hostname);
    const protocol = req.headers['x-forwarded-proto'] || 'https';
    const siteMapSetting = await fetchSitemapSetting(hostname);
    const {
      excludeLastMod = false,
      excludePriority = false,
      excludeChangeFrequency = false,
    } = siteMapSetting || {};
    const baseUrl = `${protocol}://${req.headers.host}`;
    const normalizedBaseUrl = baseUrl.replace(/\/+$/, '');
    const { locale } = req.query as QueryParams;

    if (locale && typeof locale === 'string') {
      const results = await fetchSitemapWithPagination(SITEMAP_LOCALE[locale], hostname);

      let sitemapResult = '';
      results?.forEach((sp: SitemapItem) => {
        let pagePath = sp?.url?.path;
        if (!pagePath) return;

        if (!pagePath.startsWith('/')) {
          pagePath = '/' + pagePath;
        }
        const fullUrl = `${normalizedBaseUrl}/${sp?.language?.name}${pagePath}`
          .replace(/(https?:)\/\//, '$1//')
          .replace(/([^:])\/+/g, '$1/');

        // Extract priority, changeFrequency, and lastmod values using helper function
        const priority = sp?.priority ? getJsonValue(sp.priority) : '';
        const changeFreq = sp?.changeFrequency
          ? getJsonValue(sp.changeFrequency).toLowerCase()
          : '';

        const lastmod = sp?.lastmod?.value || '';

        sitemapResult += `
        <url>
            <loc>${fullUrl}</loc>
            ${!excludeLastMod && lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}
            ${!excludeChangeFrequency && changeFreq ? `<changefreq>${changeFreq}</changefreq>` : ''}
            ${!excludePriority && priority ? `<priority>${priority}</priority>` : ''}
    
        </url>`;
      });

      res.setHeader('Content-Type', 'text/xml');
      res.setHeader('Cache-Control', 'no-store');
      res.write(`<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd http://www.google.com/schemas/sitemap-image/1.1 http://www.google.com/schemas/sitemap-image/1.1/sitemap-image.xsd http://www.w3.org/1999/xhtml http://www.w3.org/2002/08/xhtml/xhtml1-strict.xsd">
      ${sitemapResult}
      </urlset>`);
      res.end();
    } else {
      res.setHeader('Content-Type', 'text/xml;charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      return res.send(generateSitemapIndex(baseUrl, SITEMAP_LOCALE));
    }
  } catch (error) {
    res
      .status(500)
      .send(
        'The resource you are looking for has been removed, had its name changed, or is temporarily unavailable.'
      );
  }
};

export default sitemapApi;
