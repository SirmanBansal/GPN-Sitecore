import { siteResolver } from 'lib/site-resolver';

export type SiteLanguages = {
  [key: string]: string[];
};

export interface Site {
  name: string;
  languages: SiteLanguages;
  enableGeoDetection?: boolean;
  id: string;
  path: string;
  defaultLanguage: string;
}

export const sites: Site[] = [
  {
    name: 'BuildguideHeadless',
    languages: {
      us: ['en-US', 'en'],
      ca: ['en-CA', 'fr-CA'],
      gb: ['en-GB'],
      au: ['en-AU'],
      mt: ['en-MT'],
      bm: ['en-BM '],
      ap: ['en-AP', 'en-HK'],
      hu: ['hu-HU'],
      eu: ['en-150', 'en-EU'],
      es: ['es-ES'],
    },
    enableGeoDetection: true,
    id: '90520BE85AC7493F87A856FEB7A0875C',
    path: '/sitecore/content/GPN Headless/CorporateHeadless/BuildguideHeadless/Home',
    defaultLanguage: 'en',
  },
  {
    name: 'corporate',
    languages: {
      US: ['en-US', 'en'],
      CA: ['en-CA', 'fr-CA'],
      GB: ['en-GB'],
      AU: ['en-AU'],
      MT: ['en-MT'],
      BM: ['en-BM '],
      AP: ['en-AP', 'en-HK'],
      HU: ['hu-HU'],
      EU: ['en-150', 'en-EU'],
      ES: ['es-ES'],
    },
    id: 'C8B1C1AD-D715-4E7C-834F-88D1BE893BDF',
    path: '/sitecore/content/GPN Headless/CorporateHeadless/CorporateHeadless',
    defaultLanguage: 'en-US',
  },

  {
    name: 'tsys',
    languages: {
      US: ['en-US'],
      BR: ['pt-BR'],
    },
    id: '90520BE85AC7493F87A856FEB7A0875C', // will change with actual Tsys site ID
    path: '/sitecore/content/GPN Headless/CorporateHeadless/TsysHeadless',
    defaultLanguage: 'en-US',
  },
];

export function getSiteLanguages(hostname?: string): SiteLanguages {
  let siteName = '';
  if (hostname) {
    // Get site name from site resolver using hostname
    const site = siteResolver.getByHost(hostname);
    siteName = site?.name || '';
  }
  const siteConfig = sites.find((site) => site.name.toLowerCase() === siteName.toLowerCase());

  if (!siteConfig) {
    return {} as SiteLanguages;
  }

  return siteConfig.languages;
}
