import { getImageSrc, images } from '../../config/images';
import { useLanguage } from '../../hooks/LanguageContext';

interface BrandMarkProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Displays the official Cloudinary logo if uploaded in `src/config/images.ts`.
 * Otherwise renders an understated editorial serif wordmark — never an invented graphic logo.
 */
export function BrandMark({ tone = 'dark', className = '' }: BrandMarkProps) {
  const { language } = useLanguage();
  const logoSrc = getImageSrc(images.logo, { width: 320 });

  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt={images.logo.alt[language]}
        className={`h-8 w-auto object-contain ${className}`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <span
      className={`font-serif-editorial text-lg md:text-xl font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 ${
        tone === 'light' ? 'text-white' : 'text-[#263E2B]'
      } ${className}`}
    >
      ATLAS COUSCOUS
    </span>
  );
}
