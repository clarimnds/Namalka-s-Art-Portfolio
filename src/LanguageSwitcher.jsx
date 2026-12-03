import React from 'react';
import { Languages } from 'lucide-react';
import { useLang } from './i18n.jsx';

const OPTIONS = [
  { code: 'en', label: 'EN', full: 'English (US)' },
  { code: 'pt', label: 'PT', full: 'Português (BR)' },
];

// Botão de idioma fixo no canto superior direito da tela.
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.langLabel}
      className="fixed top-3 right-3 md:top-5 md:right-5 z-[60] flex items-center gap-1 p-1 rounded-full bg-[#1a1525]/90 backdrop-blur-md border border-[#ffb65c]/50 shadow-[0_0_20px_rgba(255,182,92,0.25)]"
    >
      <Languages size={18} className="text-[#ffb65c] mx-1.5 hidden sm:block" aria-hidden="true" />
      {OPTIONS.map(opt => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            title={opt.full}
            className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-wider transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb65c] ${
              active
                ? 'bg-[#ffb65c] text-[#1a1525] shadow-[0_0_12px_rgba(255,182,92,0.5)]'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {opt.label}
            <span className="sr-only"> – {opt.full}</span>
          </button>
        );
      })}
    </div>
  );
}
