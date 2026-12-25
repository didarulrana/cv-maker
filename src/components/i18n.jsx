import { createContext, useContext, useEffect, useState } from 'react';
import { bn } from '../core/bn.js';
import { getLanguage, setLanguage } from '../services/settings.js';

const Language = createContext({ language: 'en', change: () => {} });

export function LanguageProvider({ children }) {
  const [language, set] = useState(null);

  useEffect(() => {
    getLanguage().then(set);
  }, []);

  useEffect(() => {
    if (language) document.documentElement.lang = language;
  }, [language]);

  const change = (next) => {
    set(next);
    setLanguage(next);
  };

  if (!language) return null; // one tick, so the page never flashes the wrong language
  return <Language.Provider value={{ language, change }}>{children}</Language.Provider>;
}

export const useLanguage = () => useContext(Language);

// tr('Step {n} of {total}', { n: 1, total: 6 }). Text without a translation stays English.
export function useT() {
  const { language } = useLanguage();
  return (text, vars) => {
    const found = (language === 'bn' && bn[text]) || text;
    return vars ? found.replace(/\{(\w+)\}/g, (match, key) => vars[key] ?? match) : found;
  };
}

export function LanguageSwitch() {
  const { language, change } = useLanguage();
  const next = language === 'bn' ? 'en' : 'bn';
  return (
    <button type="button" className="nav-item lang-switch" lang={next} onClick={() => change(next)}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3a9 9 0 100 18 9 9 0 000-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18" />
      </svg>
      {next === 'bn' ? 'বাংলা' : 'English'}
    </button>
  );
}
