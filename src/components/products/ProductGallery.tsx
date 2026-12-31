import { SmartImage } from '../common/SmartImage';
import { getProductImageSrc } from '../../config/images';
import { useLanguage } from '../../hooks/LanguageContext';
import type { ProductRecord } from '../../types';

interface ProductGalleryProps {
  product: ProductRecord;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const { language, t } = useLanguage();
  const { src, isOfficialAsset } = getProductImageSrc(product.slug, product.category, {
    width: 1200,
  });

  return (
    <div className="space-y-4">
      <div className="border border-[#DDD6C7] bg-white">
        <SmartImage
          src={src}
          alt={product.name[language]}
          aspectClass="aspect-[4/3]"
          priority
          fallbackLabel={product.name[language]}
        />
      </div>
      {!isOfficialAsset ? (
        <p className="text-xs leading-relaxed text-[#525B54]">
          {t.productDetail.packagingNote}
        </p>
      ) : null}
    </div>
  );
}
