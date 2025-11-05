import { NextRequest, NextResponse } from 'next/server';
import { MiddlewarePlugin } from '..';
import { siteResolver } from 'lib/site-resolver';
import localDebug, { enableCustomDebug } from '@/lib/_platform/logging/debug-log';

class SSRProxyPlugin implements MiddlewarePlugin {
  // Run after other middleware plugins
  order = 2;

  // Add method to get site name
  private getSiteName(req: NextRequest) {
    const hostname = req?.headers?.get('x-forwarded-host') || req?.nextUrl?.hostname;

    localDebug.ssrRouting(`[SSR Routing] hostname: ${hostname}`);

    const sites = siteResolver.sites || [];
    const site = sites.find((s) => {
      const hostNames = s.hostName.split('|');
      return hostNames.some((host) => host.trim() === hostname);
    });

    localDebug.ssrRouting(`[SSR Routing] Found site: ${site?.hostName} - ${site?.name}`);

    return site?.name;
  }

  private async getSSRPagePaths(req: NextRequest): Promise<string[]> {
    try {
      const language = req.nextUrl.locale;
      const siteName = this.getSiteName(req)?.toLowerCase();
      const hostname = req?.headers?.get('x-forwarded-host') || req?.nextUrl?.hostname;
      const baseUrl = `${req.nextUrl.protocol}//${hostname}`;
      const fetchUrl = `${baseUrl}/${language}/ssr-routes/${siteName}/get-ssr-routes`;

      localDebug.ssrRouting(`[SSR Routing] Fetching SSR routes from: ${fetchUrl}`);

      // Forward relevant headers from original request
      const headers = new Headers({
        'Cache-Control': 'no-cache',
        Accept: 'application/json',
        'x-forwarded-host': hostname,
        'x-real-ip': req.headers.get('x-real-ip') || '',
        'x-forwarded-for': req.headers.get('x-forwarded-for') || '',
        'x-forwarded-proto': req.headers.get('x-forwarded-proto') || 'https',
        cookie: req.headers.get('cookie') || '',
      });

      // Forward any authorization headers if present
      const authHeader = req.headers.get('authorization');
      const fetchOptions = {
        headers,
        credentials: undefined as RequestCredentials | undefined,
      };

      if (authHeader) {
        headers.set('authorization', authHeader);
        fetchOptions.credentials = 'include';
      }

      // Also include credentials if there are cookies that might be needed
      const cookies = req.headers.get('cookie');
      if (cookies && cookies.length > 0) {
        fetchOptions.credentials = 'include';
      }

      const response = await fetch(fetchUrl, fetchOptions);

      if (!response.ok) {
        const logData = {
          status: response.status,
          statusText: response.statusText,
          headers: Object.fromEntries(response.headers.entries()),
          url: response.url,
        };

        localDebug.ssrRouting('[SSR Routing] Failed to fetch SSR routes: %o', logData);
        return [];
      }

      // Get the script element content and parse it
      const html = await response.text();

      // Find start and end indices of the JSON content
      const startTag = '<script id="ssr-routes-data" type="application/json">';
      const endTag = '</script>';

      const startIndex = html.indexOf(startTag) + startTag.length;
      const endIndex = html.indexOf(endTag, startIndex);

      if (startIndex !== -1 && endIndex !== -1) {
        const jsonContent = html.substring(startIndex, endIndex);
        const data = JSON.parse(jsonContent);
        localDebug.ssrRouting(`[SSR Routing] Parsed ${data.routes?.length || 0} routes from API`);
        return data.routes || [];
      }

      localDebug.ssrRouting(`[SSR Routing] Could not find script tag in response`);
      return [];
    } catch (error) {
      localDebug.ssrRouting('Error fetching SSR routes in middleware:', error);
      return [];
    }
  }

  async exec(req: NextRequest, res?: NextResponse): Promise<NextResponse> {
    const path = req.nextUrl.pathname.toLowerCase();
    const language = req.nextUrl.locale;
    const siteName = this.getSiteName(req); // Get dynamic site name
    enableCustomDebug('gpn-jss:ssrRouting');
    localDebug.ssrRouting(`[SSR Routing] Processing request for path: ${path}, site: ${siteName}`);

    try {
      // Get dynamic rewrites from the API (which uses manual cache)
      const dynamicRewrites = await this.getSSRPagePaths(req);
      localDebug.ssrRouting(
        `[SSR Routing] Received ${dynamicRewrites.length} dynamic rewrites:`,
        dynamicRewrites
      );

      // Early return if no routes found or path doesn't match
      if (
        !dynamicRewrites.length ||
        !dynamicRewrites.some((p: string) => {
          localDebug.ssrRouting(
            `[SSR Routing] Comparing path '${path}' with route '${p.toLowerCase()}'`
          );
          return path === p.toLowerCase();
        })
      ) {
        localDebug.ssrRouting(`[SSR Routing] No matching SSR route found for path ${path}`);
        return res || NextResponse.next(); // Unmodified, untouched
      }

      localDebug.ssrRouting(`[SSR Routing] Found matching SSR route for path ${path}`);

      const currentUrl = new URL(req.url);

      const pathnameWithoutLocale = currentUrl.pathname.replace(/^\/[a-z]{2}(-[A-Z]{2})?\//, '/');

      // Add language to the SSR path to preserve exact locale version
      const newUrl = new URL(
        `/${language}/_ssr/_site_${siteName}${pathnameWithoutLocale}${
          currentUrl.searchParams.size > 0 ? '?' + currentUrl.searchParams : ''
        }`,
        req.url
      );

      localDebug.ssrRouting(`[SSR Routing] Rewriting '${path}' to '${newUrl.pathname}'`);

      const response = NextResponse.rewrite(newUrl);

      return response;
    } catch (error) {
      localDebug.ssrRouting('Error in SSRProxyPlugin:', error);
      return res || NextResponse.next();
    }
  }
}

export const ssrProxyPlugin = new SSRProxyPlugin();
