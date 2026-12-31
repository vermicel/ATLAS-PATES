import { PageHero } from '../../components/common/PageHero';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function PrivacyPage() {
  const { language, t } = useLanguage();

  useDocumentSeo({
    title: t.privacyPage.metaTitle,
    description: t.privacyPage.metaDescription,
    language,
    canonicalPath: '/privacy',
  });

  return (
    <div>
      <PageHero
        kicker={t.privacyPage.kicker}
        title={t.privacyPage.title}
        subtitle={t.privacyPage.metaDescription}
      />

      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-4xl px-6 md:px-10 lg:px-12 py-16 md:py-24">
          <div className="bg-white border border-[#DDD6C7] p-8 md:p-12">
            <p className="text-base leading-[1.75] text-[#525B54]">
              {t.privacyPage.body}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
