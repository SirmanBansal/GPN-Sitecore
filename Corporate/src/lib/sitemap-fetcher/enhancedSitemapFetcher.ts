// src/lib/sitemap-fetcher/enhancedSitemapFetcher.ts

import { GraphQLClient } from 'graphql-request';
import config from 'temp/config';
import { siteResolver } from 'lib/site-resolver';

interface SitemapItem {
  url: { path: string };
  language: { name: string };
  changeFrequency: { jsonValue: unknown };
  priority: { jsonValue: unknown };
  lastmod: { value: string };
}

interface PageInfo {
  endCursor: string | null;
  hasNext: boolean;
}

interface GraphQLResponse {
  sitemap?: {
    results?: SitemapItem[];
    pageInfo?: PageInfo;
  };
}
interface SitemapSettingsResponse {
  search: { results: SitemapSettingsResult[] };
}

interface SitemapSettingsResult {
  path: string;
  excludelastmod?: { jsonValue?: { value?: boolean } };
  excludepriority?: { jsonValue?: { value?: boolean } };
  excludechangefrequency?: { jsonValue?: { value?: boolean } };
}
export async function fetchSitemapWithPagination(
  languages: string[],
  hostname?: string
): Promise<SitemapItem[]> {
  const client = new GraphQLClient(`${config.graphQLEndpoint}?sc_apikey=${config.sitecoreApiKey}`);
  const allResults: SitemapItem[] = [];
  let siteName = '';
  if (hostname) {
    // Get site name from site resolver using hostname
    const site = siteResolver.getByHost(hostname);
    siteName = site?.name || '';
  }
  try {
    const allLanguageResults = await Promise.all(
      languages.map(async (language) => {
        const languagePageResults: SitemapItem[] = [];
        let hasNextPage = true;
        let cursor: string | null = null;

        while (hasNextPage) {
          const variables = {
            language,
            after: cursor,
          };

          const query = `
            query GetSitemap($language: String!, $after: String) {
              sitemap: search(
                where: {
                  AND: [
                    { name: "site", operator: CONTAINS, value: "${siteName.toLowerCase()}" }
                    {
                      name: "_templates"
                      operator: CONTAINS
                      value: "4715171126ca434e8132d3e0b7d26683"
                    }
                    {
                      name: "_language"
                      operator: EQ
                      value: $language
                    }
                    {
                      name: "navigationFilter"
                      operator: NCONTAINS
                      value: "a0e7ff5769944b09aa21104239628d5a"
                    }
                  ]
                }
                first: 25
                after: $after
              ) {
                total
                results {
                  url {
                    path
                  }
                  language {
                    name
                  }
                  changeFrequency: field(name: "changefrequency") {
                    jsonValue
                  }
                  priority: field(name: "priority") {
                    jsonValue
                  }
                  lastmod: field(name: "__updated") {
                    value
                  }
                }
                pageInfo {
                  endCursor
                  hasNext
                }
              }
            }
          `;

          try {
            const response: GraphQLResponse = await client.request(query, variables);

            if (response?.sitemap?.results) {
              languagePageResults.push(...response.sitemap.results);
            }

            hasNextPage = response?.sitemap?.pageInfo?.hasNext || false;
            cursor = response?.sitemap?.pageInfo?.endCursor || null;
          } catch (error: unknown) {
            break;
          }
        }
        return languagePageResults;
      })
    );

    allResults.push(...allLanguageResults.flat());
    return allResults;
  } catch (error) {
    throw error;
  }
}

interface SitemapSettings {
  excludeLastMod: boolean;
  excludePriority: boolean;
  excludeChangeFrequency: boolean;
}

export async function fetchSitemapSetting(hostname?: string): Promise<SitemapSettings | null> {
  let siteName = '';
  if (hostname) {
    // Get site name from site resolver using hostname
    const site = siteResolver.getByHost(hostname);
    siteName = site?.name || '';
  }
  const client = new GraphQLClient(`${config.graphQLEndpoint}?sc_apikey=${config.sitecoreApiKey}`);
  const query = `{
    search(
      where: {
        AND: [
          {
            name: "_templates"
            value: "7468b2faa6974ca38a171e9753cf8092"
            operator: CONTAINS
          }
        ]
      }
      first: 10
    ) {
      results {
        path
        excludelastmod: field(name: "excludelastmod") {
          jsonValue
        }
        excludepriority: field(name: "excludepriority") {
          jsonValue
        }
        excludechangefrequency: field(name: "excludechangefrequency") {
          jsonValue
        }
      }
    }
  }`;

  const response = await client.request<SitemapSettingsResponse>(query, {});
  const results = response?.search?.results;

  if (results?.length === 0) {
    return null;
  }

  const buildguideSettings = results.find((result: SitemapSettingsResult) =>
    result.path.includes(`${siteName}`)
  );

  if (!buildguideSettings) {
    return null;
  }

  return {
    excludeLastMod: buildguideSettings.excludelastmod?.jsonValue?.value || false,
    excludePriority: buildguideSettings.excludepriority?.jsonValue?.value || false,
    excludeChangeFrequency: buildguideSettings.excludechangefrequency?.jsonValue?.value || false,
  };
}
