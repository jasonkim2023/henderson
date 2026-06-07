import { Metadata } from "next";
import { products } from "@/data/products";
import { ProductCard } from "@/components/common/ProductCard";

export const metadata: Metadata = {
  title: "제품 - 헨더슨",
  description: "헨더슨 사각 싱크볼 전체 제품 라인업",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-col">
      {/* 헤로 섹션 */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            전체 제품 라인업
          </h1>
          <p className="text-lg opacity-90 max-w-2xl">
            당신의 주방 크기와 스타일에 맞는 완벽한 싱크볼을 찾아보세요.
          </p>
        </div>
      </section>

      {/* 제품 그리드 */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 선택 가이드 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            제품 선택 가이드
          </h2>

          <div className="space-y-8">
            <div className="border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-4">
                🏠 가정용 표준 주방
              </h3>
              <p className="text-foreground/80 mb-4">
                대부분의 한국 아파트와 주택 주방에 적합합니다.
              </p>
              <p className="text-accent font-semibold">
                추천: SQ-700 (베스트셀러) 또는 SQ-800 (프리미엄)
              </p>
            </div>

            <div className="border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-4">
                🍳 많이 요리하는 가정
              </h3>
              <p className="text-foreground/80 mb-4">
                대형 냄비, 에어프라이어 등을 자주 세척합니다.
              </p>
              <p className="text-accent font-semibold">
                추천: SQ-800 또는 SQ-780D (더블 보울)
              </p>
            </div>

            <div className="border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-4">
                📐 좁은 공간의 주방
              </h3>
              <p className="text-foreground/80 mb-4">
                원룸, 오피스텔, 작은 주방 공간입니다.
              </p>
              <p className="text-accent font-semibold">
                추천: SQ-600 또는 SQ-500
              </p>
            </div>

            <div className="border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-4">
                🍽️ 상업용/카페
              </h3>
              <p className="text-foreground/80 mb-4">
                하루 종일 많은 양의 세척이 필요합니다.
              </p>
              <p className="text-accent font-semibold">
                추천: SQ-PRO (프로 시리즈)
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
