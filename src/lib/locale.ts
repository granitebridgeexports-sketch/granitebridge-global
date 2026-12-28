export const LANGUAGES = {
  en: "English",
  el: "Ελληνικά",
  ar: "العربية",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  es: "Español",
  ru: "Русский",
  tr: "Türkçe",
  pt: "Português",
  nl: "Nederlands",
  pl: "Polski",
} as const;

export type Locale = keyof typeof LANGUAGES;
export const LOCALES = Object.keys(LANGUAGES) as Locale[];
export const LOCALE_STORAGE_KEY = "granitebridge.locale";
export const SITE_ORIGIN = "https://granitebridgeexports.in";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && Object.hasOwn(LANGUAGES, value);
}

export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return isLocale(segment) ? segment : "en";
}

export function localizedPath(locale: Locale, path: string): string {
  return locale === "en" ? path : `/${locale}${path}`;
}

export function alternateLinks(path: string) {
  return [
    ...LOCALES.map((locale) => ({
      rel: "alternate",
      hrefLang: locale,
      href: SITE_ORIGIN + localizedPath(locale, path),
    })),
    { rel: "alternate", hrefLang: "x-default", href: SITE_ORIGIN + path },
  ];
}
