import { useLanguage } from '../../hooks/LanguageContext';

interface LanguageSwitcherProps {
  tone?: 'dark' | 'light';
}

export function LanguageSwitcher({ tone = 'dark' }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const activeClass =
    tone === 'light'
      ? 'text-[#E9C879] font-semibold'
      : 'text-[#263E2B] font-semibold';
  const inactiveClass =
    tone === 'light'
      ? 'text-white/75 hover:text-white'
      : 'text-[#525B54] hover:text-[#263E2B]';
  const dividerClass = tone === 'light' ? 'text-white/40' : 'text-[#DDD6C7]';

  return (
    <div
      role="group"
      aria-label={language === 'fr' ? 'Sélection de la langue' : 'Language selection'}
      className="inline-flex items-center gap-2 text-xs tracking-[0.12em] whitespace-nowrap shrink-0"
    >
      <button
        type="button"
        onClick={() => setLanguage('fr')}
        aria-pressed={language === 'fr'}
        className={`cursor-pointer py-1 transition-colors duration-150 ${
          language === 'fr' ? activeClass : inactiveClass
        }`}
      >
        FR
      </button>
      <span aria-hidden="true" className={dividerClass}>
        |
      </span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`cursor-pointer py-1 transition-colors duration-150 ${
          language === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
    </div>
  );
}
