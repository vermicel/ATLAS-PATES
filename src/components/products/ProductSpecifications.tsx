import { useLanguage } from '../../hooks/LanguageContext';
import type { ProductRecord } from '../../types';

interface ProductSpecificationsProps {
  product: ProductRecord;
}

export function ProductSpecifications({ product }: ProductSpecificationsProps) {
  const { language, t } = useLanguage();
  const pending = t.common.pending;

  const rows: { label: string; value: string; isPending: boolean }[] = [
    {
      label: t.productDetail.specs.grainOrCut,
      value: product.specifications.grainOrCutProfile
        ? product.specifications.grainOrCutProfile[language]
        : pending,
      isPending: !product.specifications.grainOrCutProfile,
    },
    {
      label: t.productDetail.specs.ingredients,
      value: product.specifications.ingredients
        ? product.specifications.ingredients[language]
        : pending,
      isPending: !product.specifications.ingredients,
    },
    {
      label: t.productDetail.specs.nutrition,
      value: product.specifications.nutrition
        ? product.specifications.nutrition[language]
        : pending,
      isPending: !product.specifications.nutrition,
    },
    {
      label: t.productDetail.specs.packaging,
      value: product.specifications.packagingSizes
        ? product.specifications.packagingSizes[language]
        : pending,
      isPending: !product.specifications.packagingSizes,
    },
    {
      label: t.productDetail.specs.cooking,
      value: product.specifications.cookingInstructions
        ? product.specifications.cookingInstructions[language]
        : pending,
      isPending: !product.specifications.cookingInstructions,
    },
    {
      label: t.productDetail.specs.storage,
      value: product.specifications.storageInstructions
        ? product.specifications.storageInstructions[language]
        : pending,
      isPending: !product.specifications.storageInstructions,
    },
    {
      label: t.productDetail.specs.reference,
      value: product.specifications.reference ?? pending,
      isPending: !product.specifications.reference,
    },
    {
      label: t.productDetail.specs.barcode,
      value: product.specifications.barcode ?? pending,
      isPending: !product.specifications.barcode,
    },
  ];

  return (
    <section className="mt-16 pt-12 border-t border-[#DDD6C7]">
      <h2 className="font-serif-editorial text-2xl md:text-3xl font-normal text-[#1F2420] mb-8">
        {t.productDetail.specsTitle}
      </h2>
      <div className="bg-white border border-[#DDD6C7]">
        <dl className="divide-y divide-[#EFEAE0]">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-3 sm:gap-6"
            >
              <dt className="text-sm font-medium text-[#1F2420]">{row.label}</dt>
              <dd
                className={`text-sm sm:col-span-2 tabular-nums ${
                  row.isPending ? 'text-[#525B54]/80 italic' : 'text-[#1F2420]'
                }`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
