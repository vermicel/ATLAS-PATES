import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../hooks/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#263E2B] text-white dark-surface">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-white/15">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Atlas Couscous" className="inline-flex">
              <BrandMark tone="light" />
            </Link>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              {t.footer.description}
            </p>
            <div className="pt-2">
              <LanguageSwitcher tone="light" />
            </div>
          </div>

          {/* Main navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-medium tracking-[0.14em] text-[#E9C879]">
              {t.footer.navigation}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/factory" className="hover:text-white transition-colors">
                  {t.nav.factory}
                </Link>
              </li>
              <li>
                <Link to="/quality" className="hover:text-white transition-colors">
                  {t.nav.quality}
                </Link>
              </li>
              <li>
                <Link to="/recipes" className="hover:text-white transition-colors">
                  {t.nav.recipes}
                </Link>
              </li>
              <li>
                <Link to="/distributors" className="hover:text-white transition-colors">
                  {t.nav.distributors}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Product collections */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-medium tracking-[0.14em] text-[#E9C879]">
              {t.footer.collections}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  {t.nav.allProducts}
                </Link>
              </li>
              <li>
                <Link to="/pasta" className="hover:text-white transition-colors">
                  {t.nav.pasta}
                </Link>
              </li>
              <li>
                <Link to="/couscous" className="hover:text-white transition-colors">
                  {t.nav.couscous}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-medium tracking-[0.14em] text-[#E9C879]">
              {t.footer.contact}
            </h3>
            <dl className="space-y-2 text-sm text-white/80">
              <div>
                <dt className="sr-only">{t.contactPage.addressLabel}</dt>
                <dd>{siteConfig.contact.address || `[${t.contactPage.addressLabel} · ${t.common.pending}]`}</dd>
              </div>
              <div>
                <dt className="sr-only">{t.contactPage.emailLabel}</dt>
                <dd>
                  {siteConfig.contact.email ? (
                    <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white">
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    `[${t.contactPage.emailLabel} · ${t.common.pending}]`
                  )}
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.contactPage.phoneLabel}</dt>
                <dd>
                  {siteConfig.contact.phone ? (
                    <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-white">
                      {siteConfig.contact.phone}
                    </a>
                  ) : (
                    `[${t.contactPage.phoneLabel} · ${t.common.pending}]`
                  )}
                </dd>
              </div>
            </dl>

            <div className="pt-3">
              <p className="text-xs font-medium tracking-[0.12em] text-[#E9C879] mb-1.5">
                {t.footer.followUs}
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-white/75">
                {siteConfig.social.linkedin ? (
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    LinkedIn
                  </a>
                ) : null}
                {siteConfig.social.instagram ? (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    Instagram
                  </a>
                ) : null}
                {siteConfig.social.facebook ? (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    Facebook
                  </a>
                ) : null}
                {!siteConfig.social.linkedin &&
                !siteConfig.social.instagram &&
                !siteConfig.social.facebook ? (
                  <span className="text-white/60">{t.footer.socialPending}</span>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-white/70">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              © {currentYear} {siteConfig.brandName}. {t.footer.rights}
            </span>
            <Link to="/privacy" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-white/80 hover:text-[#E9C879] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>{t.common.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
