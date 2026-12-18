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

                function loadGA() {
                  if (window.__gaLoaded) return;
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
                    window.gtag('config', GA_ID);
                  }
                }

                function checkConsent() {
                  var analyticsAllowed = false;
                  try {
                    var prefs = JSON.parse(localStorage.getItem('cookiePrefs') || '{}');
                    analyticsAllowed = Boolean(prefs && prefs.analytics);
                  } catch (e) {}

                  // Update the existing tag before it can send an unload event.
                  window[disableKey] = !analyticsAllowed;
                  if (analyticsAllowed) {
                    loadGA();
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
