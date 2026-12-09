// Language state for the site: detection, persistence, and the React context that exposes it.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { messageCatalogs, type Messages } from './messages';

/** Languages the UI can be shown in. */
export type Language = 'ja' | 'en';

/** Text written once per supported language. */
export type Localized = Record<Language, string>;

/** Every supported language, in the order the switcher shows them. */
export const languages: readonly Language[] = ['ja', 'en'];

const storageKey = 'aotumuri:language';

/** Reads the saved choice, otherwise picks Japanese for Japanese browsers and English for everyone else. */
function detectLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'ja' || saved === 'en') return saved;
  } catch {
    /* Storage is optional. */
  }
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  return preferred.some((tag) => tag?.toLowerCase().startsWith('ja')) ? 'ja' : 'en';
}

/** What components read from the language context. */
interface LanguageState {
  language: Language;
  messages: Messages;
  setLanguage: (language: Language) => void;
  pick: (text: Localized) => string;
}

const LanguageContext = createContext<LanguageState | null>(null);

/** Provides the current language to the app and mirrors it on the html lang attribute. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(detectLanguage);
  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      /* Storage is optional. */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const value = useMemo<LanguageState>(
    () => ({
      language,
      messages: messageCatalogs[language],
      setLanguage,
      pick: (text) => text[language],
    }),
    [language, setLanguage],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Returns the current language, its UI messages, and helpers to switch or pick localized text. */
export function useLanguage(): LanguageState {
  const state = useContext(LanguageContext);
  if (!state) throw new Error('useLanguage must be used inside LanguageProvider');
  return state;
}
