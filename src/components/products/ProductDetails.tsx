import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/LanguageContext';
import type { ProductRecord } from '../../types';

interface ProductDetailsProps {
  product: ProductRecord;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const { language, t } = useLanguage();

  return (
    <div className="flex flex-col justify-between space-y-8">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.08em] text-[#6D541D]">
          <span>
            {product.category === 'pasta'
              ? t.productsPage.filterPasta
              : t.productsPage.filterCouscous}
          </span>
          <span aria-hidden="true" className="text-[#DDD6C7]">
            ·
          </span>
          <span className="text-[#525B54]">{product.subCategory[language]}</span>
        </div>

        <h1 className="font-serif-editorial text-4xl md:text-5xl font-normal text-[#1F2420] leading-[1.1]">
          {product.name[language]}
        </h1>

        <p className="text-base md:text-lg leading-[1.65] text-[#525B54]">
          {product.description[language]}
        </p>

        {product.status === 'pending_confirmation' ? (
          <p className="text-xs text-[#6D541D] pt-2">
            {t.common.pendingConfirmation}
          </p>
        ) : null}

        <dl className="grid grid-cols-2 gap-6 pt-6 border-t border-[#DDD6C7]">
          <div>
            <dt className="text-xs text-[#525B54] mb-1">
              {t.productDetail.referenceLabel}
            </dt>
            <dd className="text-sm font-medium text-[#1F2420] tabular-nums">
              {product.specifications.reference ?? t.common.pending}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#525B54] mb-1">
              {t.productDetail.barcodeLabel}
            </dt>
            <dd className="text-sm font-medium text-[#1F2420] tabular-nums">
              {product.specifications.barcode ?? t.common.pending}
            </dd>
          </div>
        </dl>
      </div>

      <div className="bg-white border border-[#DDD6C7] p-6 space-y-4">
        <h2 className="font-serif-editorial text-xl font-normal text-[#1F2420]">
          {t.productDetail.enquiryTitle}
        </h2>
        <p className="text-sm leading-relaxed text-[#525B54]">
          {t.productDetail.enquiryBody}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to={`/contact?product=${encodeURIComponent(product.name[language])}`}
            className="inline-flex items-center gap-2 bg-[#263E2B] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B2D1F]"
          >
            <span>{t.common.requestInfo}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/distributors"
            className="inline-flex items-center gap-2 border border-[#263E2B] px-5 py-3 text-sm font-medium text-[#263E2B] transition-colors hover:bg-[#263E2B] hover:text-white"
          >
            <span>{t.home.partnership.primaryCta}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
