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
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="h-6 w-6 md:h-[26px] md:w-[26px] shrink-0"
          >
            {/* Left arched wheat stalk */}
            <path
              d="M15.5 28.5C13.8 21.8 11.2 14.5 9.6 6.2"
              stroke="#263E2B"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <ellipse
              cx="8.6"
              cy="10.2"
              rx="1.6"
              ry="3.1"
              transform="rotate(-38 8.6 10.2)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="12.6"
              cy="9.2"
              rx="1.5"
              ry="2.9"
              transform="rotate(24 12.6 9.2)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="9.8"
              cy="15.3"
              rx="1.65"
              ry="3.2"
              transform="rotate(-40 9.8 15.3)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="13.8"
              cy="14.2"
              rx="1.55"
              ry="3"
              transform="rotate(22 13.8 14.2)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="11.4"
              cy="20.4"
              rx="1.55"
              ry="3"
              transform="rotate(-42 11.4 20.4)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="15"
              cy="19.3"
              rx="1.45"
              ry="2.75"
              transform="rotate(20 15 19.3)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />

            {/* Right arched wheat stalk */}
            <path
              d="M16.5 28.5C18.2 21.8 20.8 14.5 22.4 6.2"
              stroke="#263E2B"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <ellipse
              cx="23.4"
              cy="10.2"
              rx="1.6"
              ry="3.1"
              transform="rotate(38 23.4 10.2)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="19.4"
              cy="9.2"
              rx="1.5"
              ry="2.9"
              transform="rotate(-24 19.4 9.2)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="22.2"
              cy="15.3"
              rx="1.65"
              ry="3.2"
              transform="rotate(40 22.2 15.3)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="18.2"
              cy="14.2"
              rx="1.55"
              ry="3"
              transform="rotate(-22 18.2 14.2)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="20.6"
              cy="20.4"
              rx="1.55"
              ry="3"
              transform="rotate(42 20.6 20.4)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />
            <ellipse
              cx="17"
              cy="19.3"
              rx="1.45"
              ry="2.75"
              transform="rotate(-20 17 19.3)"
              fill="#E9C879"
              stroke="#263E2B"
              strokeWidth="0.9"
            />

            {/* Top delicate awns */}
            <path
              d="M9.6 6.2L8.4 2.8M22.4 6.2L23.6 2.8"
              stroke="#263E2B"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
          </svg>
          <BrandMark tone="dark" />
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
