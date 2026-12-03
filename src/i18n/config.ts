// Idiomas do site. O português fica na raiz (/); os outros em /en/, /es/, /it/, /de/, /ja/.
export const locales = ['pt', 'en', 'es', 'it', 'de', 'ja'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pt';

export const localeMeta: Record<Locale, { label: string; short: string; html: string; og: string; intl: string }> = {
  pt: { label: 'Português', short: 'PT', html: 'pt-BR', og: 'pt_BR', intl: 'pt-BR' },
  en: { label: 'English', short: 'EN', html: 'en', og: 'en_US', intl: 'en-US' },
  es: { label: 'Español', short: 'ES', html: 'es', og: 'es_ES', intl: 'es-ES' },
  it: { label: 'Italiano', short: 'IT', html: 'it', og: 'it_IT', intl: 'it-IT' },
  de: { label: 'Deutsch', short: 'DE', html: 'de', og: 'de_DE', intl: 'de-DE' },
  ja: { label: '日本語', short: 'JA', html: 'ja', og: 'ja_JP', intl: 'ja-JP' },
};

export const pathFor = (l: Locale) => (l === defaultLocale ? '/' : `/${l}/`);
export const isLocale = (v: unknown): v is Locale => locales.includes(v as Locale);
