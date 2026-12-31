import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../navigation/Header';
import { Footer } from './Footer';
import { useLanguage } from '../../hooks/LanguageContext';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F5ED] text-[#1F2420]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#263E2B] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
