'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'id';

const STORAGE_KEY = 'lang';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: <A, B = A>(en: A, id: B) => A | B;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (en) => en
});

export const LanguageProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  // Selalu mulai dari bahasa Inggris agar sama dengan hasil render server
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    if (window.localStorage.getItem(STORAGE_KEY) === 'id') setLang('id');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const changeLang = (next: Language) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    setLang(next);
  };

  const t = <A, B = A>(en: A, id: B): A | B => (lang === 'id' ? id : en);

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
