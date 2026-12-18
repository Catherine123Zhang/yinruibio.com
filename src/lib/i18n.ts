export const locales = ["en", "zh", "ja", "vi", "pt"] as const;
export type Locale = (typeof locales)[number];
// Locales that are actually built, linked (hreflang / switcher) and put in the sitemap.
// Staged rollout: add a locale here only after the previous one is indexed by Google.
export const activeLocales: readonly Locale[] = ["en", "zh", "ja", "vi"];
export const defaultLocale: Locale = "en";

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export const SITE_URL = "https://yinruibio.com";

export const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
  ja: "日本語",
  vi: "Tiếng Việt",
  pt: "Português",
};

const OG_LOCALE_MAP: Record<Locale, string> = {
  en: "en_US",
  zh: "zh_CN",
  ja: "ja_JP",
  vi: "vi_VN",
  pt: "pt_BR",
};

export function getOgLocale(locale: Locale): string {
  return OG_LOCALE_MAP[locale] ?? "en_US";
}

/**
 * Build canonical + full active-locale hreflang alternates (including x-default → en).
 * subPath should be "" for locale home or "/path/to/page/" (leading/trailing slashes normalized).
 */
export function buildAlternates(locale: Locale, subPath = "") {
  const cleaned = subPath.replace(/^\/+|\/+$/g, "");
  const suffix = cleaned ? `/${cleaned}/` : "/";
  const languages: Record<string, string> = {};
  for (const l of activeLocales) {
    languages[l] = `${SITE_URL}/${l}${suffix}`;
  }
  languages["x-default"] = `${SITE_URL}/${defaultLocale}${suffix}`;
  return {
    canonical: `/${locale}${suffix}`,
    languages,
  };
}
