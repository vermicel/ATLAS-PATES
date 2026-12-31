import { useSearchParams } from 'react-router-dom';
import { PageHero } from '../../components/common/PageHero';
import { ContactForm } from '../../components/forms/ContactForm';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../hooks/LanguageContext';
import { useDocumentSeo } from '../../hooks/useDocumentSeo';

export function ContactPage() {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product');
  const initialSubject = productParam
    ? language === 'fr'
      ? `Demande d'information : ${productParam}`
      : `Product enquiry: ${productParam}`
    : '';

  useDocumentSeo({
    title: t.contactPage.metaTitle,
    description: t.contactPage.metaDescription,
    language,
    canonicalPath: '/contact',
  });

  const infoRows = [
    {
      label: t.contactPage.addressLabel,
      value: siteConfig.contact.address || t.common.pending,
      pending: !siteConfig.contact.address,
    },
    {
      label: t.contactPage.phoneLabel,
      value: siteConfig.contact.phone || t.common.pending,
      pending: !siteConfig.contact.phone,
    },
    {
      label: t.contactPage.emailLabel,
      value: siteConfig.contact.email || t.common.pending,
      pending: !siteConfig.contact.email,
    },
    {
      label: t.contactPage.hoursLabel,
      value: siteConfig.contact.hours || t.common.pending,
      pending: !siteConfig.contact.hours,
    },
  ];

  return (
    <div>
      <PageHero
        kicker={t.contactPage.kicker}
        title={t.contactPage.title}
        subtitle={t.contactPage.subtitle}
      />

      <section className="bg-[#F8F5ED]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12 py-20 md:py-24">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420]">
                {t.contactPage.infoTitle}
              </h2>

              <dl className="bg-white border border-[#DDD6C7] divide-y divide-[#EFEAE0]">
                {infoRows.map((row) => (
                  <div key={row.label} className="px-6 py-4 space-y-1">
                    <dt className="text-xs font-medium tracking-[0.08em] text-[#6D541D]">
                      {row.label}
                    </dt>
                    <dd
                      className={`text-sm ${
                        row.pending ? 'italic text-[#525B54]/80' : 'text-[#1F2420]'
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#DDD6C7] p-8 md:p-10">
                <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420] mb-8">
                  {t.contactPage.formTitle}
                </h2>
                <ContactForm initialSubject={initialSubject} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
