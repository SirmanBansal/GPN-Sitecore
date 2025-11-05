import { NextRequest, NextResponse } from 'next/server';
import { MiddlewarePlugin } from '..';
import { getSecuritySettings, type SecurityDirective } from '../../security/security-settings';
import { enableCustomDebug } from '@/lib/_platform/logging/debug-log';

/**
 * This plugin sets security headers based on Sitecore configuration.
 * It runs after other middleware plugins to ensure all redirects and rewrites are handled first.
 */
class SecurityPlugin implements MiddlewarePlugin {
  // Run after other middleware plugins
  order = 1;

  async exec(req: NextRequest, res?: NextResponse): Promise<NextResponse> {
    const response = res || NextResponse.next();
    const language = req.nextUrl.locale || 'en';

    enableCustomDebug('gpn-jss:gpn');
    const securitySettings = await getSecuritySettings(language, req);

    // Set security headers based on settings or fallback to defaults
    response.headers.set(
      'Referrer-Policy',
      securitySettings?.referralPolicy?.results[0]?.policy?.jsonValue?.fields?.Value?.value ||
        'no-referrer'
    );

    response.headers.set(
      'X-Frame-Options',
      securitySettings?.xFrameOptions?.results[0]?.xFrameOptions?.jsonValue?.fields?.Value?.value ||
        'SAMEORIGIN'
    );

    if (securitySettings?.xContentTypeOptions?.results?.[0]?.enabled?.jsonValue?.value === true) {
      response.headers.set('X-Content-Type-Options', 'nosniff');
    }

    if (securitySettings?.xssProtection?.results?.[0]?.enabled?.jsonValue?.value === true) {
      response.headers.set('X-XSS-Protection', '1; mode=block');
    }

    const stsMaxAge = securitySettings?.strictTransportPolicy?.results?.[0]?.maxAge?.value;
    if (stsMaxAge) {
      const includeSubdomains =
        securitySettings.strictTransportPolicy.results[0].includesubdomains?.value === '1';
      const preload = securitySettings.strictTransportPolicy.results[0].preload?.value === '1';
      response.headers.set(
        'Strict-Transport-Security',
        `max-age=${stsMaxAge}${includeSubdomains ? '; includeSubDomains' : ''}${
          preload ? '; preload' : ''
        }`
      );
    }

    const cspDirectives = securitySettings?.contentSecurityPolicy?.results?.[0]?.list?.results
      ?.map((directive: SecurityDirective) => {
        const name = directive?.name;
        const allowedHostsSources =
          directive?.allowedHosts?.jsonValue
            ?.map((h: { fields?: { Value?: { value: string } } }) => h?.fields?.Value?.value)
            .filter(Boolean) || [];
        const additionalHostsSources =
          directive?.additionalHosts?.value
            ?.split(/\s+/)
            .map((host: string) => host.trim())
            .filter(Boolean) || [];
        const sources = [...allowedHostsSources, ...additionalHostsSources].join(' ');
        return sources ? `${name} ${sources}` : '';
      })
      .filter(Boolean)
      .join('; ');

    if (cspDirectives) {
      const headerName =
        securitySettings?.contentSecurityPolicy?.results?.[0]?.isReportOnly?.jsonValue?.value ===
        true
          ? 'Content-Security-Policy-Report-Only'
          : 'Content-Security-Policy';
      response.headers.set(headerName, cspDirectives);
    }

    return response;
  }
}

export const securityPlugin = new SecurityPlugin();
