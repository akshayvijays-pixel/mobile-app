import { createContext, useContext } from 'react';
import { STRINGS, Strings } from './strings';
import { EXTRA, Extra } from './strings-extra';

export type Lang = 'en' | 'ml' | 'hi';
export type Tx = Record<Lang, string>;

export const LANGS: { id: Lang; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'ml', name: 'മലയാളം' },
  { id: 'hi', name: 'हिन्दी' },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });

export const LangProvider = LangContext.Provider;
export const useLang = () => useContext(LangContext);

/** UI strings for the current language. */
export function useT(): Strings {
  return STRINGS[useLang().lang];
}

/** Pick the current language from a translated text object. */
export function useTx() {
  const { lang } = useLang();
  return (t: Tx) => t[lang] || t.en;
}

/** Fill {name} placeholders. */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));

/** UI strings for the "One App, One System" features. */
export function useX(): Extra {
  return EXTRA[useLang().lang];
}

/** BCP 47 code for text-to-speech. */
export const SPEECH_LANG: Record<Lang, string> = { en: 'en-IN', ml: 'ml-IN', hi: 'hi-IN' };
