import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../data/officeData';
import { OfficeLogo } from './OfficeLogo';

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'id', label: 'ID' },
];

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DED2] bg-[#FCFBF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:gap-6 sm:px-8">
        <a
          href="#beranda"
          className="flex min-w-0 items-center gap-3 text-[#171614] transition-opacity duration-150 hover:opacity-80"
        >
          <OfficeLogo size="sm" />
          <span className="truncate whitespace-nowrap font-serif text-base font-medium tracking-[0.01em] sm:text-xl">
            {t.officeTitle}
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-3 sm:gap-6">
          <nav aria-label={t.header.mainNavAria} className="hidden items-center gap-8 md:flex">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 border-b border-transparent py-1 text-sm font-normal tracking-[0.02em] text-[#524E46] transition-colors duration-150 hover:border-[#8B6B2E] hover:text-[#171614]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div
            role="group"
            aria-label={t.header.languageAria}
            className="flex items-center gap-2 border-[#E4DED2] text-xs tracking-[0.08em] md:border-l md:pl-6"
          >
            {LANG_OPTIONS.map((option, idx) => {
              const isActive = lang === option.code;
              return (
                <div key={option.code} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-[#C9C1B2]" aria-hidden="true">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setLang(option.code)}
                    aria-pressed={isActive}
                    className={`min-h-[32px] whitespace-nowrap border-b py-0.5 transition-colors duration-150 ${
                      isActive
                        ? 'border-[#8B6B2E] font-medium text-[#171614]'
                        : 'border-transparent font-normal text-[#6E695F] hover:text-[#171614]'
                    }`}
                  >
                    {option.label}
                  </button>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="navigasi-seluler"
            aria-label={mobileMenuOpen ? t.header.closeMenuAria : t.header.openMenuAria}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#E4DED2] text-[#171614] transition-colors duration-150 hover:border-[#8B6B2E] hover:text-[#8B6B2E] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="navigasi-seluler"
          aria-label={t.header.mobileNavAria}
          className="border-t border-[#E4DED2] bg-[#FCFBF8] px-5 py-3 md:hidden"
        >
          <ul className="divide-y divide-[#E4DED2]/70">
            {t.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center text-[15px] text-[#171614] transition-colors duration-150 hover:text-[#8B6B2E]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
