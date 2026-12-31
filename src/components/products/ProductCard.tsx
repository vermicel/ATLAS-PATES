import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SmartImage } from '../common/SmartImage';
import { getProductImageSrc } from '../../config/images';
import { useLanguage } from '../../hooks/LanguageContext';
import type { ProductRecord } from '../../types';

interface ProductCardProps {
  product: ProductRecord;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage();
  const { src } = getProductImageSrc(product.slug, product.category, { width: 800 });

  return (
    <article className="group flex flex-col bg-white border border-[#DDD6C7] transition-colors duration-200 hover:border-[#263E2B]/50">
      <Link to={`/products/${product.slug}`} className="block overflow-hidden">
        <SmartImage
          src={src}
          alt={product.name[language]}
          aspectClass="aspect-[4/3]"
          fallbackLabel={product.name[language]}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-[#6D541D] mb-2">
          <span>
            {product.category === 'pasta' ? t.productsPage.filterPasta : t.productsPage.filterCouscous}
          </span>
          <span aria-hidden="true" className="text-[#DDD6C7]">
            ·
          </span>
          <span className="text-[#525B54]">{product.subCategory[language]}</span>
        </div>

        <h3 className="font-serif-editorial text-xl md:text-2xl font-normal text-[#1F2420] leading-snug">
          <Link
            to={`/products/${product.slug}`}
            className="hover:text-[#263E2B] transition-colors"
          >
            {product.name[language]}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#525B54] flex-1">
          {product.shortDescription[language]}
        </p>

        <div className="mt-6 pt-4 border-t border-[#EFEAE0]">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#263E2B] hover:text-[#6D541D] transition-colors"
          >
            <span>{t.common.viewProduct}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
