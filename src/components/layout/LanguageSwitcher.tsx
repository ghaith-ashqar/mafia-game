'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-game-border bg-game-card hover:border-game-muted hover:bg-game-slate text-sm font-medium text-gray-300 hover:text-white transition-all duration-200"
      title={lang === 'en' ? 'Switch to Arabic' : 'التبديل للإنجليزية'}
    >
      <span className="text-base leading-none">{lang === 'en' ? '🌐' : '🌐'}</span>
      <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
    </button>
  );
}
