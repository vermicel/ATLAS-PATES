import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { useLanguage } from '../../hooks/LanguageContext';

export function Header() {
  const { t } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'products' | 'company' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const productsActive =
    isActive('/products') || isActive('/pasta') || isActive('/couscous');
  const companyActive =
    isActive('/about') || isActive('/factory') || isActive('/quality');

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 py-2 text-sm whitespace-nowrap shrink-0 border-b transition-colors duration-150 ${
      active
        ? 'text-[#263E2B] border-[#263E2B] font-medium'
        : 'text-[#525B54] border-transparent hover:text-[#263E2B]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F5ED]/95 backdrop-blur-sm border-b border-[#DDD6C7]">
      <div
        ref={navRef}
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-6 md:px-10 lg:px-12"
      >
        <Link
          to="/"
          aria-label="Atlas Couscous"
          className="relative inline-flex items-center pl-5 pr-2 py-1 whitespace-nowrap shrink-0"
        >
          <span className="relative z-10">
            <BrandMark tone="dark" />
          </span>
          <svg
            viewBox="0 0 248 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMinYMid meet"
            aria-hidden="true"
            className="pointer-events-none absolute -left-0.5 top-1/2 -translate-y-1/2 h-[42px] md:h-[46px] w-[calc(100%+6px)]"
          >
            {/* Graceful continuous wheat stem curving beneath the wordmark and wrapping up around the A */}
            <path
              d="M214 35.5C154 39.5 76 38.5 27 33.5C10.5 31.8 4.2 21.8 11.6 11.2C16.2 4.8 25.5 3.6 34.5 5.4"
              stroke="#263E2B"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
            {/* Secondary delicate awn flowing past the curve above A */}
            <path
              d="M34.5 5.4C39.2 6.3 43.2 7.2 46.5 6.8"
              stroke="#263E2B"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
            <path
              d="M26.8 4.4C30.8 2.8 34.8 2.2 38.5 2.4"
              stroke="#263E2B"
              strokeWidth="0.7"
              strokeLinecap="round"
            />

            {/* Pointed teardrop wheat grains along the wrapping arc, gently kissing the lettering */}
            {/* Pair 1 (lower left curve) */}
            <path
              d="M15.8 30.8C12.2 30.2 9.4 27.6 8.6 24.8C11.6 25.6 14.4 27.8 15.8 30.8Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />
            <path
              d="M16.4 30.6C16.8 27.4 18.6 24.8 21.4 23.6C21 26.6 19.2 29.2 16.4 30.6Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />

            {/* Pair 2 (mid-left hugging A) */}
            <path
              d="M8.8 22.8C5.4 21.2 3.8 18.1 3.8 15.2C6.6 16.8 8.4 19.5 8.8 22.8Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />
            <path
              d="M9.6 22.2C10.8 19.1 13.3 16.9 16.3 16.4C15.1 19.3 12.6 21.6 9.6 22.2Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />

            {/* Pair 3 (upper-left arc) */}
            <path
              d="M9.5 14.1C6.8 11.7 6.3 8.2 7.4 5.5C9.5 7.9 10.2 11.0 9.5 14.1Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />
            <path
              d="M10.4 13.6C12.7 11.1 16.0 9.7 19.0 10.1C16.8 12.6 13.5 13.9 10.4 13.6Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />

            {/* Pair 4 (crown curving softly over A-T) */}
            <path
              d="M17.2 7.2C16.2 4.3 17.5 1.8 19.8 0.9C20.5 3.6 19.5 6.0 17.2 7.2Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />
            <path
              d="M18.2 7.2C21.2 5.9 24.4 5.8 27.1 7.2C24.1 8.5 21.0 8.5 18.2 7.2Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />

            {/* Delicate terminal wheat grain touching the top curve */}
            <path
              d="M27.6 5.0C29.8 3.2 32.8 3.2 35.1 4.9C32.7 6.5 29.9 6.6 27.6 5.0Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />

            {/* Subtle golden accent grains along the baseline tail beneath the wordmark */}
            <path
              d="M36.5 34.5C39.2 32.6 42.6 32.8 45.0 34.8C42.4 36.4 39.2 36.3 36.5 34.5Z"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7"
        >
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('products')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'products' ? null : 'products'))
              }
              aria-expanded={openDropdown === 'products'}
              aria-haspopup="menu"
              className={`${navLinkClass(productsActive)} cursor-pointer`}
            >
              <span>{t.nav.products}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'products' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'products' ? (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-60"
              >
                <div className="bg-white border border-[#DDD6C7] py-2 shadow-sm">
                  <Link
                    role="menuitem"
                    to="/products"
                    className="block px-5 py-2.5 text-sm text-[#1F2420] hover:bg-[#F8F5ED] hover:text-[#263E2B] transition-colors"
                  >
                    {t.nav.allProducts}
                  </Link>
                  <Link
                    role="menuitem"
                    to="/pasta"
                    className="block px-5 py-2.5 text-sm text-[#1F2420] hover:bg-[#F8F5ED] hover:text-[#263E2B] transition-colors"
                  >
                    {t.nav.pasta}
                  </Link>
                  <Link
                    role="menuitem"
                    to="/couscous"
                    className="block px-5 py-2.5 text-sm text-[#1F2420] hover:bg-[#F8F5ED] hover:text-[#263E2B] transition-colors"
                  >
                    {t.nav.couscous}
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('company')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'company' ? null : 'company'))
              }
              aria-expanded={openDropdown === 'company'}
              aria-haspopup="menu"
              className={`${navLinkClass(companyActive)} cursor-pointer`}
            >
              <span>{t.nav.company}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === 'company' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'company' ? (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-64"
              >
                <div className="bg-white border border-[#DDD6C7] py-2 shadow-sm">
                  <Link
                    role="menuitem"
                    to="/about"
                    className="block px-5 py-2.5 text-sm text-[#1F2420] hover:bg-[#F8F5ED] hover:text-[#263E2B] transition-colors"
                  >
                    {t.nav.about}
                  </Link>
                  <Link
                    role="menuitem"
                    to="/factory"
                    className="block px-5 py-2.5 text-sm text-[#1F2420] hover:bg-[#F8F5ED] hover:text-[#263E2B] transition-colors"
                  >
                    {t.nav.factory}
                  </Link>
                  <Link
                    role="menuitem"
                    to="/quality"
                    className="block px-5 py-2.5 text-sm text-[#1F2420] hover:bg-[#F8F5ED] hover:text-[#263E2B] transition-colors"
                  >
                    {t.nav.quality}
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <Link to="/recipes" className={navLinkClass(isActive('/recipes'))}>
            {t.nav.recipes}
          </Link>

          <Link
            to="/distributors"
            className={navLinkClass(isActive('/distributors'))}
          >
            {t.nav.distributors}
          </Link>
        </nav>

        {/* Right utilities: language switcher + primary Contact CTA */}
        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <LanguageSwitcher tone="dark" />
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-[#263E2B] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1B2D1F]"
          >
            {t.nav.contact}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-4 shrink-0">
          <LanguageSwitcher tone="dark" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.common.menuClose : t.common.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center text-[#263E2B] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-[#DDD6C7] bg-[#F8F5ED] max-h-[calc(100vh-72px)] overflow-y-auto"
        >
          <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
            <div className="space-y-1">
              <Link
                to="/"
                className="block py-2.5 text-base font-medium text-[#1F2420] border-b border-[#DDD6C7]/70"
              >
                {t.nav.home}
              </Link>
              <Link
                to="/about"
                className="block py-2.5 text-base text-[#1F2420] border-b border-[#DDD6C7]/70"
              >
                {t.nav.about}
              </Link>
              <Link
                to="/products"
                className="block py-2.5 text-base text-[#1F2420] border-b border-[#DDD6C7]/70"
              >
                {t.nav.allProducts}
              </Link>
              <Link
                to="/pasta"
                className="block py-2.5 pl-4 text-sm text-[#525B54] border-b border-[#DDD6C7]/70"
              >
                {t.nav.pasta}
              </Link>
              <Link
                to="/couscous"
                className="block py-2.5 pl-4 text-sm text-[#525B54] border-b border-[#DDD6C7]/70"
              >
                {t.nav.couscous}
              </Link>
              <Link
                to="/factory"
                className="block py-2.5 text-base text-[#1F2420] border-b border-[#DDD6C7]/70"
              >
                {t.nav.factory}
              </Link>
              <Link
                to="/quality"
                className="block py-2.5 text-base text-[#1F2420] border-b border-[#DDD6C7]/70"
              >
                {t.nav.quality}
              </Link>
              <Link
                to="/recipes"
                className="block py-2.5 text-base text-[#1F2420] border-b border-[#DDD6C7]/70"
              >
                {t.nav.recipes}
              </Link>
              <Link
                to="/distributors"
                className="block py-2.5 text-base text-[#1F2420] border-b border-[#DDD6C7]/70"
              >
                {t.nav.distributors}
              </Link>
            </div>

            <Link
              to="/contact"
              className="flex w-full items-center justify-center bg-[#263E2B] px-5 py-3.5 text-sm font-medium text-white"
            >
              {t.nav.contact}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
