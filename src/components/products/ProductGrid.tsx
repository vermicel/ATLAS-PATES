import { ProductCard } from './ProductCard';
import type { ProductRecord } from '../../types';

interface ProductGridProps {
  products: ProductRecord[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
