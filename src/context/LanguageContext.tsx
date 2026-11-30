import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'ca' | 'es' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  tx: (ca: string, es: string, en: string) => string;
  localeCode: string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const PAGE_TITLES: Record<Language, string> = {
  ca: 'DESPATXEM | Despatxos Duaners i Logística Internacional',
  es: 'DESPATXEM | Despachos Aduaneros y Logística Internacional',
  en: 'DESPATXEM | Customs Brokerage & International Logistics',
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('despatxem_lang');
      if (saved === 'ca' || saved === 'es' || saved === 'en') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'ca';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('despatxem_lang', newLang);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[lang];
  }, [lang]);

  const tx = (ca: string, es: string, en: string): string => {
    if (lang === 'es') return es;
    if (lang === 'en') return en;
    return ca;
  };

  const localeCode = lang === 'es' ? 'es-ES' : lang === 'en' ? 'en-GB' : 'ca-ES';

  return (
    <LanguageContext.Provider value={{ lang, setLang, tx, localeCode }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
