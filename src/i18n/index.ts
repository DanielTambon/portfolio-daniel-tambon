import { defaultLocale, isLocale, localeMeta, locales, pathFor, type Locale } from './config';
import { getSite } from '../data/site';
import pt, { type Dict } from './pt';
import en from './en';
import es from './es';
import it from './it';
import de from './de';
import ja from './ja';

const dicts: Record<Locale, Dict> = { pt, en, es, it, de, ja };

/** Idioma da página atual + textos + dados já traduzidos. Use em qualquer componente: useI18n(Astro). */
export function useI18n(astro: { currentLocale?: string }) {
  const locale: Locale = isLocale(astro.currentLocale) ? astro.currentLocale : defaultLocale;
  const t = dicts[locale];
  return {
    locale,
    t,
    meta: localeMeta[locale],
    site: getSite(t),
    /** troca {chave} por valores: fmt('{a} itens', { a: 3 }) */
    fmt: (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? '')),
    num: (n: number) => n.toLocaleString(localeMeta[locale].intl),
  };
}

export { locales, localeMeta, pathFor, defaultLocale, type Locale, type Dict };
