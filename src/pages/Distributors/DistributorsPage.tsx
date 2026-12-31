import { PageHero } from '../../components/common/PageHero';
import { DistributorForm } from '../../components/forms/DistributorForm';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function DistributorsPage() {
  const { language, t } = useLanguage();

  useDocumentSeo({
    title: t.distributorsPage.metaTitle,
    description: t.distributorsPage.metaDescription,
    language,
    canonicalPath: '/distributors',
  });

  return (
    <div>
      <PageHero
        kicker={t.distributorsPage.kicker}
        title={t.distributorsPage.title}
        subtitle={t.distributorsPage.subtitle}
        dark
      />

      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-8">
              <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420]">
                {t.distributorsPage.benefitsTitle}
              </h2>

              <div className="divide-y divide-[#DDD6C7] border-t border-b border-[#DDD6C7]">
                {t.distributorsPage.benefits.map((benefit) => (
                  <div key={benefit.number} className="py-6 space-y-2">
                    <p className="text-xs font-medium tracking-[0.12em] text-[#6D541D] tabular-nums">
                      {benefit.number}.
                    </p>
                    <h3 className="font-serif-editorial text-xl font-normal text-[#1F2420]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525B54]">
                      {benefit.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#DDD6C7] p-8 md:p-10">
                <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420] mb-8">
                  {t.distributorsPage.formTitle}
                </h2>
                <DistributorForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
