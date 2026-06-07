import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "@/components/common/ProductCard";

export function ProductsSection() {
  const featuredProducts = products.slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              대표 제품
            </h2>
            <p className="text-lg text-muted-foreground">
              헨더슨의 인기 모델들을 만나보세요
            </p>
          </div>
          <Link
            href="/products"
            className="mt-6 sm:mt-0 text-accent font-semibold hover:underline inline-block"
          >
            전체 제품 보기 →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
