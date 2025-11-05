/* *************************
DATAWEAVERS STARTER KIT - Optional functionality - can be removed or altered as required.
************************* */

const config = require('../../../temp/config');

/**
 * @param {import('next').NextConfig} nextConfig
 */
const SecurityHeadersPlugin = (nextConfig = {}) => {
  if (process.env.NODE_ENV !== 'development') {
    return Object.assign({}, nextConfig, {
      async headers() {
        const extendHeaders =
          typeof nextConfig.headers === 'function' ? await nextConfig.headers() : [];
        return [
          ...(await extendHeaders),
          {
            source: '/:path*', // Apply security headers to all paths
            headers: [
              {
                key: 'Referrer-Policy',
                value: process.env.REFERRER_POLICY || 'no-referrer',
              },
              {
                key: 'X-Frame-Options',
                value: process.env.X_FRAME_OPTIONS || 'SAMEORIGIN',
              },
              {
                key: 'X-Content-Type-Options',
                value: process.env.X_CONTENT_TYPE_OPTIONS || 'nosniff',
              },
              {
                key: 'Permissions-Policy',
                value: process.env.PERMISSION_POLICY || 'geolocation=(), microphone=(), camera=()',
              },
              {
                key: 'Content-Security-Policy',
                value:
                  "connect-src 'self' *.google-analytics.com *.googlesyndication.com https://gpn-sc-u2-abdm-app-cd.azurewebsites.net https://cdn.pushcrew.com *.visualwebsiteoptimizer.com app.vwo.com *.doubleclick.net *.addthis.com *.addthisedge.com *.dataweavers.io *.contently.com cdn.cookielaw.org *.facebook.net *.onetrust.com *.google.com *.g.doubleclick.net adservice.google.com *.googletagmanager.com *.analytics.google.com *.bing.com *.cookielaw.org *.dataweavers.io *.raygun.io app.vwo.com *.facebook.com *.sharethis.com *.vidyard.com *.botframework.com wss://directline.botframework.com cdn.linkedin.oribi.io *.clarity.ms px.ads.linkedin.com *.vwo.com *.visualwebsiteoptimizer.com *.globalpayments.com *.omappapi.com t.clarity.ms tars-data.s3.amazonaws.com *.googleadservices.com insight.adsrvr.org *.trustpilot.com; default-src 'self' *.dataweavers.io *.addthis.com *.addthisedge.com blob: *.vidyard.com https://*.dataweavers.io https://*.cookielaw.org https://*.bing.com *.trustpilot.com; font-src 'self' *.dataweavers.io fonts.gstatic.com app.vwo.com assets.hellotars.com; frame-ancestors 'self'; frame-src 'self' *.addthis.com *.addthisedge.com burly.io *.burly.io static.ads-twitter.com platform.twitter.com *.adsrvr.org *.visualwebsiteoptimizer.com app.vwo.com *.doubleclick.net *.twitter.com www.google.com www.googletagmanager.com *.contently.com app.vwo.com d1eoo1tco6rr5e.cloudfront.net *.youtube.com *.facebook.com webchat.botframework.com *.vidyard.com player.flipsnack.com cdn.flipsnack.com chatbot.hellotars.com upgradeplan.hellotars.com *.trustpilot.com; img-src 'self' *.visualwebsiteoptimizer.com app.vwo.com *.adroll.com *.adsymptotic.com *.dataweavers.io www.googletagmanager.com *.google-analytics.com *.addthis.com *.addthisedge.com *.azurewebsites.net s3.amazonaws.com *.googleadservices.com cdn.cookielaw.org *.google.com *.google.ad *.google.ae *.google.com.af *.google.com.ag *.google.al *.google.am *.google.co.ao *.google.com.ar *.google.as *.google.at *.google.com.au *.google.az *.google.ba *.google.com.bd *.google.be *.google.bf *.google.bg *.google.com.bh *.google.bi *.google.bj *.google.com.bn *.google.com.bo *.google.com.br *.google.bs *.google.bt *.google.co.bw *.google.by *.google.com.bz *.google.ca *.google.cd *.google.cf *.google.cg *.google.ch *.google.ci *.google.co.ck *.google.cl *.google.cm *.google.cn *.google.com.co *.google.co.cr *.google.com.cu *.google.cv *.google.com.cy *.google.cz *.google.de *.google.dj *.google.dk *.google.dm *.google.com.do *.google.dz *.google.com.ec *.google.ee *.google.com.eg *.google.es *.google.com.et *.google.fi *.google.com.fj *.google.fm *.google.fr *.google.ga *.google.ge *.google.gg *.google.com.gh *.google.com.gi *.google.gl *.google.gm *.google.gr *.google.com.gt *.google.gy *.google.com.hk *.google.hn *.google.hr *.google.ht *.google.hu *.google.co.id *.google.ie *.google.co.il *.google.im *.google.co.in *.google.iq *.google.is *.google.it *.google.je *.google.com.jm *.google.jo *.google.co.jp *.google.co.ke *.google.com.kh *.google.ki *.google.kg *.google.co.kr *.google.com.kw *.google.kz *.google.la *.google.com.lb *.google.li *.google.lk *.google.co.ls *.google.lt *.google.lu *.google.lv *.google.com.ly *.google.co.ma *.google.md *.google.me *.google.mg *.google.mk *.google.ml *.google.com.mm *.google.mn *.google.com.mt *.google.mu *.google.mv *.google.mw *.google.com.mx *.google.com.my *.google.co.mz *.google.com.na *.google.com.ng *.google.com.ni *.google.ne *.google.nl *.google.no *.google.com.np *.google.nr *.google.nu *.google.co.nz *.google.com.om *.google.com.pa *.google.com.pe *.google.com.pg *.google.com.ph *.google.com.pk *.google.pl *.google.pn *.google.com.pr *.google.ps *.google.pt *.google.com.py *.google.com.qa *.google.ro *.google.ru *.google.rw *.google.com.sa *.google.com.sb *.google.sc *.google.se *.google.com.sg *.google.sh *.google.si *.google.sk *.google.com.sl *.google.sn *.google.so *.google.sm *.google.sr *.google.st *.google.com.sv *.google.td *.google.tg *.google.co.th *.google.com.tj *.google.tl *.google.tm *.google.tn *.google.to *.google.com.tr *.google.tt *.google.com.tw *.google.co.tz *.google.com.ua *.google.co.ug *.google.co.uk *.google.com.uy *.google.co.uz *.google.com.vc *.google.co.ve *.google.co.vi *.google.com.vn *.google.vu *.google.ws *.google.rs *.google.co.za *.google.co.zm *.google.co.zw *.google.cat *.google-analytics.com *.analytics.google.com *.googletagmanager.com *.g.doubleclick.net *.google.com *.globalpaymentsinc.com *.globalpayments.com *.bidswitch.net ads.yahoo.com px.ads.linkedin.com data: *.adnxs.com *.openx.net www.facebook.com *.rlcdn.com *.reson8.com *.demdex.net *.company-target.com *.mathtag.com *.bluekai.com app.vwo.com *.linkedin.com i.ytimg.com s3.amazonaws.com *.sharethis.com *.vidyard.com bat.bing.com gateway.zscalerthree.net gateway.zscloud.net ad.doubleclick.net c.clarity.ms c.bing.com tars-file-upload.s3.amazonaws.com www.googletagmanager.com *.trustpilot.com; media-src 'self' gpnprodsxavideo.azureedge.net gpnprodlegacys3.azureedge.net *.youtube.com *.vidyard.com *.globalpayments.com tars-file-upload.s3.amazonaws.com *.trustpilot.com; script-src 'self' 'unsafe-eval' *.dataweavers.io 'unsafe-inline' *.visualwebsiteoptimizer.com app.vwo.com www.googletagmanager.com *.adsrvr.org *.google-analytics.com *.facebook.net pi.pardot.com go.globalpaymentsinc.com go.globalpayments.com go.heartlandpaymentsystems.com go.openedgepayments.com burly.io *.burly.io *.licdn.com *.contently.com *.addthis.com *.addthisedge.com *.moatads.com cdn.cookielaw.org *.doubleclick.net https://*.dataweavers.io app.vwo.com *.raygun.io cdnjs.cloudflare.com s.ytimg.com *.vidyard.com code.jquery.com *.google.com *.botframework.com www.clarity.ms ajax.googleapis.com https://*.cookielaw.org *.trustpilot.com; script-src-elem 'self' www.googletagmanager.com https://cdn.pushcrew.com https://tars-file-upload.s3.amazonaws.com *.visualwebsiteoptimizer.com app.vwo.com burly.io *.burly.io *.licdn.com *.google-analytics.com *.addthis.com *.addthisedge.com 'unsafe-inline' *.dataweavers.io pi.pardot.com go.globalpaymentsinc.com go.globalpayments.com go.heartlandpaymentsystems.com go.openedgepayments.com static.ads-twitter.com platform.twitter.com code.jquery.com *.contently.com *.youtube.com *.ytimg.com cdn.cookielaw.org *.moatads.com *.adroll.com *.adsrvr.org *.googleadservices.com *.doubleclick.net https://*.dataweavers.io *.adroll.com connect.facebook.net *.moatads.com www.google.com d.adroll.mgr.consensu.org www.gstatic.com *.raygun.io cdnjs.cloudflare.com *.tsys.com *.sharethis.com *.vidyard.com *.botframework.com ajax.googleapis.com bat.bing.com www.clarity.ms gateway.zscloud.net *.omappapi.com tars-file-upload.s3.amazonaws. *.trustpilot.com; style-src 'self' 'unsafe-inline' *.dataweavers.io app.vwo.com *.trustpilot.com; style-src-elem 'self' fonts.gstatic.com 'unsafe-inline' static.ads-twitter.com platform.twitter.com *.facebook.net www.googletagmanager.com *.adroll.com *.dataweavers.io *.visualwebsiteoptimizer.com app.vwo.com *.adsrvr.org *.licdn.com burly.io *.burly.io fonts.googleapis.com cdn.cookielaw.org *.omappapi.com *.trustpilot.com; worker-src 'self' blob:",
              },
              {
                key: 'Strict-Transport-Security',
                value:
                  process.env.STRICT_TRANSPORT_SECURITY ||
                  'max-age=63072000; includeSubDomains; preload',
              },
            ],
          },
        ];
      },
    });
  }

  return nextConfig;
};

module.exports = SecurityHeadersPlugin;
