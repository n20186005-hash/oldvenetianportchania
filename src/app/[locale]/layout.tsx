import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';

const baseUrl = 'https://www.oldvenetianportchania.com';
const heroImage = `${baseUrl}/gallery/old-venetian-port-of-chania%20(1).jpg`;

const htmlLangMap: Record<string, string> = {
  en: 'en',
  zh: 'zh-CN',
  el: 'el',
  de: 'de',
  fr: 'fr',
};

const ogLocaleMap: Record<string, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  el: 'el_GR',
  de: 'de_DE',
  fr: 'fr_FR',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  const urls: Record<string, string> = {};
  for (const loc of routing.locales) {
    urls[loc] = `${baseUrl}/${loc}`;
  }
  const selfUrl = `${baseUrl}/${locale}`;

  const languages: Record<string, string> = {
    'zh-CN': urls['zh'],
    en: urls['en'],
    el: urls['el'],
    de: urls['de'],
    fr: urls['fr'],
    'x-default': urls['en'],
  };

  return {
    metadataBase: new URL(baseUrl),
    title: messages.meta.title,
    description: messages.meta.description,
    manifest: '/manifest.webmanifest',
    alternates: {
      canonical: selfUrl,
      languages,
    },
    openGraph: {
      title: messages.meta.title,
      description: messages.meta.description,
      url: selfUrl,
      siteName: 'Old Venetian Port of Chania',
      locale: ogLocaleMap[locale] || 'en_US',
      type: 'website',
      images: [
        {
          url: heroImage,
          alt: messages.hero?.imgAlt || 'Old Venetian Port of Chania',
          width: 1200,
          height: 630,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();


  return (
    <html lang={htmlLangMap[locale] || locale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var GA_ID = 'G-HXM22WWPKP';
                var disableKey = 'ga-disable-' + GA_ID;
                var gaScript;
                var gaReady = false;
                var lastMarketingAllowed;

                function readConsent() {
                  try {
                    return JSON.parse(localStorage.getItem('cookiePrefs') || '{}') || {};
                  } catch (e) {
                    return {};
                  }
                }

                function analyticsCollector(input) {
                  try {
                    var url = new URL(input instanceof Request ? input.url : input, location.href);
                    var host = url.hostname;
                    var collector = host === 'google-analytics.com' || host.endsWith('.google-analytics.com') ||
                      host === 'www.google.com' || host === 'stats.g.doubleclick.net';
                    if (collector && (url.pathname === '/collect' || url.pathname.endsWith('/collect'))) return url;
                  } catch (e) {}
                  return null;
                }

                function updateBodySignal(body, npa) {
                  if (typeof body === 'string') {
                    return body.replace(/(^|[&\\n])npa=[^&\\r\\n]*/g, '$1npa=' + npa);
                  }
                  if (body instanceof URLSearchParams && body.has('npa')) {
                    var params = new URLSearchParams(body);
                    params.set('npa', npa);
                    return params;
                  }
                  return body;
                }

                // The tag may enqueue a beacon with consent values that change before it sends.
                var browserFetch = window.fetch;

                async function sendCollectorRequest(url, input, init) {
                  var request = new Request(input, init);
                  var body = request.body ? await request.arrayBuffer() : undefined;
                  var prefs = readConsent();
                  if (!prefs.analytics) return new Response(null, { status: 204 });
                  var npa = prefs.marketing ? '0' : '1';
                  url.searchParams.set('npa', npa);
                  var contentType = request.headers.get('content-type') || '';
                  if (body && (contentType.startsWith('text/plain') ||
                    contentType.startsWith('application/x-www-form-urlencoded'))) {
                    body = updateBodySignal(new TextDecoder().decode(body), npa);
                  }
                  return browserFetch.call(window, url.href, {
                    method: request.method, headers: request.headers, body: body,
                    mode: request.mode, credentials: request.credentials, cache: request.cache,
                    redirect: request.redirect, referrer: request.referrer, referrerPolicy: request.referrerPolicy,
                    integrity: request.integrity, keepalive: request.keepalive, signal: request.signal
                  });
                }

                window.fetch = function(input, init) {
                  var url = analyticsCollector(input);
                  if (!url) return browserFetch.call(window, input, init);
                  var prefs = readConsent();
                  if (!prefs.analytics) return Promise.resolve(new Response(null, { status: 204 }));
                  var npa = prefs.marketing ? '0' : '1';
                  url.searchParams.set('npa', npa);
                  if (input instanceof Request) return sendCollectorRequest(url, input, init);
                  if (init && init.body != null) {
                    init = Object.assign({}, init, { body: updateBodySignal(init.body, npa) });
                  }
                  return browserFetch.call(window, url.href, init);
                };

                if (navigator.sendBeacon) {
                  var browserBeacon = navigator.sendBeacon.bind(navigator);
                  navigator.sendBeacon = function(input, data) {
                    var url = analyticsCollector(input);
                    if (!url) return browserBeacon(input, data);
                    var prefs = readConsent();
                    if (!prefs.analytics) return true;
                    var npa = prefs.marketing ? '0' : '1';
                    url.searchParams.set('npa', npa);
                    return browserBeacon(url.href, updateBodySignal(data, npa));
                  };
                }

                function clearAnalyticsCookies() {
                  var domain = 'oldvenetianportchania.com';
                  document.cookie.split(';').forEach(function(cookie) {
                    var name = cookie.split('=')[0].trim();
                    if (name !== '_ga' && name.indexOf('_ga_') !== 0) return;
                    var expired = name + '=; Max-Age=0; Path=/';
                    document.cookie = expired;
                    if (location.hostname === domain || location.hostname === 'www.' + domain) {
                      document.cookie = expired + '; Domain=' + domain;
                      document.cookie = expired + '; Domain=' + location.hostname;
                    }
                  });
                }

                function restoreAnalyticsClient() {
                  // A resumed tag can keep its client ID in memory after the browser cookie is cleared.
                  // Use the current shared cookie or create a fresh ID after explicit consent.
                  var match = document.cookie.match(/(?:^|;\\s*)_ga=GA\\d+\\.\\d+\\.(\\d+\\.\\d+)(?:;|$)/);
                  var clientId;
                  if (match) {
                    clientId = match[1];
                  } else {
                    clientId = crypto.getRandomValues(new Uint32Array(1))[0] + '.' + Math.floor(Date.now() / 1000);
                    var domain = 'oldvenetianportchania.com';
                    var useSharedDomain = location.hostname === domain || location.hostname === 'www.' + domain;
                    document.cookie = '_ga=GA1.' + (useSharedDomain ? '2.' : '1.') + clientId +
                      '; Max-Age=63072000; Path=/; SameSite=Lax' +
                      (useSharedDomain ? '; Domain=' + domain : '') +
                      (location.protocol === 'https:' ? '; Secure' : '');
                  }
                  window.gtag('set', { client_id: clientId });
                }

                function setMarketingSignals(marketingAllowed) {
                  if (lastMarketingAllowed === marketingAllowed) return;
                  lastMarketingAllowed = marketingAllowed;
                  window.gtag('set', {
                    allow_ad_personalization_signals: marketingAllowed,
                    allow_google_signals: marketingAllowed
                  });
                }

                function loadGA(marketingAllowed) {
                  if (window.__gaLoaded) {
                    setMarketingSignals(marketingAllowed);
                    return;
                  }
                  window.__gaLoaded = true;
                  gaScript = document.createElement('script');
                  gaScript.async = true;
                  gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
                  gaScript.onload = function() { gaReady = true; };
                  document.head.appendChild(gaScript);
                  if (!window.gtag) {
                    window.dataLayer = window.dataLayer || [];
                    window.gtag = function() { window.dataLayer.push(arguments); };
                    window.gtag('js', new Date());
                    setMarketingSignals(marketingAllowed);
                    window.gtag('config', GA_ID);
                  } else {
                    setMarketingSignals(marketingAllowed);
                  }
                }

                function checkConsent() {
                  var prefs = readConsent();
                  var analyticsAllowed = Boolean(prefs.analytics);
                  var marketingAllowed = Boolean(prefs.marketing);

                  var resumingTag = analyticsAllowed && window[disableKey] === true && gaReady;

                  // Update the existing tag before it can send an unload event.
                  window[disableKey] = !analyticsAllowed;
                  if (analyticsAllowed) {
                    if (resumingTag) restoreAnalyticsClient();
                    loadGA(marketingAllowed);
                  } else {
                    if (gaScript) {
                      gaScript.remove();
                      gaScript = null;
                      if (!gaReady) window.__gaLoaded = false;
                    }
                    clearAnalyticsCookies();
                  }
                }
                checkConsent();
                window.addEventListener('consent-updated', checkConsent);
                window.addEventListener('storage', function(event) {
                  if (event.key === 'cookiePrefs' || event.key === null) checkConsent();
                });
                window.addEventListener('pageshow', function(event) {
                  if (event.persisted) checkConsent();
                });
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function() {});
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
