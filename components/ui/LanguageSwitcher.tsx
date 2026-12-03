'use client';

import clsx from 'clsx';
import { Language, useLanguage } from '../i18n/LanguageContext';

const languages: Language[] = ['en', 'id'];

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center rounded-md border border-neutral-800 p-0.5 text-xs font-semibold">
      {languages.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLang(item)}
          aria-pressed={lang === item}
          aria-label={item === 'en' ? 'English' : 'Bahasa Indonesia'}
          className={clsx('rounded px-2 py-1 uppercase transition ease', {
            'bg-neutral-800 text-white': lang === item,
            'text-neutral-500 hover:text-neutral-200': lang !== item
          })}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
