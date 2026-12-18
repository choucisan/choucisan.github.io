export const DEFAULT_LOCALE = 'en' as const;

export const LOCALES = ['en', 'zh', 'ja', 'ko', 'de', 'fr'] as const;
export const NON_DEFAULT_LOCALES = ['zh', 'ja', 'ko', 'de', 'fr'] as const;

export type Locale = (typeof LOCALES)[number];
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  hreflang: string;
  dateLocale: string;
  shortLabel: string;
  nativeName: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    htmlLang: 'en',
    hreflang: 'en',
    dateLocale: 'en-US',
    shortLabel: 'EN',
    nativeName: 'English'
  },
  zh: {
    code: 'zh',
    htmlLang: 'zh-CN',
    hreflang: 'zh-CN',
    dateLocale: 'zh-CN',
    shortLabel: '中文',
    nativeName: '简体中文'
  },
  ja: {
    code: 'ja',
    htmlLang: 'ja',
    hreflang: 'ja',
    dateLocale: 'ja-JP',
    shortLabel: '日本語',
    nativeName: '日本語'
  },
  ko: {
    code: 'ko',
    htmlLang: 'ko',
    hreflang: 'ko',
    dateLocale: 'ko-KR',
    shortLabel: '한국어',
    nativeName: '한국어'
  },
  de: {
    code: 'de',
    htmlLang: 'de',
    hreflang: 'de',
    dateLocale: 'de-DE',
    shortLabel: 'DE',
    nativeName: 'Deutsch'
  },
  fr: {
    code: 'fr',
    htmlLang: 'fr',
    hreflang: 'fr',
    dateLocale: 'fr-FR',
    shortLabel: 'FR',
    nativeName: 'Français'
  }
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (LOCALES as readonly string[]).includes(value);

export const normalizeLocale = (value: unknown): Locale =>
  isLocale(value) ? value : DEFAULT_LOCALE;

export const stripLocalePrefix = (pathname: string): string => {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const locale of NON_DEFAULT_LOCALES) {
    if (normalized === `/${locale}` || normalized === `/${locale}/`) {
      return '/';
    }
    if (normalized.startsWith(`/${locale}/`)) {
      return normalized.slice(locale.length + 1);
    }
  }
  return normalized;
};

export const getLocaleFromPath = (pathname: string): Locale => {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const locale of NON_DEFAULT_LOCALES) {
    if (normalized === `/${locale}` || normalized.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return DEFAULT_LOCALE;
};

export const localizePath = (path: string, locale: Locale): string => {
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;
  const cleanPath = stripLocalePrefix(path);
  const ensured = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  if (locale === DEFAULT_LOCALE) return ensured;
  return ensured === '/' ? `/${locale}/` : `/${locale}${ensured}`;
};

export const getAlternateLinks = (pathname: string, site: string | URL) => {
  const basePath = stripLocalePrefix(pathname);
  const links = LOCALES.map((locale) => ({
    locale,
    hreflang: LOCALE_META[locale].hreflang,
    href: new URL(localizePath(basePath, locale), site).toString()
  }));
  return {
    links,
    xDefault: new URL(localizePath(basePath, DEFAULT_LOCALE), site).toString()
  };
};

export const formatLocalizedDate = (
  date: Date,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' }
) => new Intl.DateTimeFormat(LOCALE_META[locale].dateLocale, options).format(date);
