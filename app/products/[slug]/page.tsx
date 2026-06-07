import { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { KakaoButton } from "@/components/common/KakaoButton";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: ProductPageProps): Promise<Metadata> {
  const params = await props.params;
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return {
      title: "제품을 찾을 수 없습니다",
    };
  }

  return {
    title: `${product.name} - 헨더슨`,
    description: product.description,
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage(props: ProductPageProps) {
  const params = await props.params;
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const formattedPrice = new Intl.NumberFormat("ko-KR").format(product.price);

  return (
    <main className="flex flex-col">
      {/* 상단 네비게이션 */}
      <div className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium"
          >
            <ArrowLeft size={18} />
            제품 목록으로
          </Link>
        </div>
      </div>

      {/* 제품 상세 */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* 이미지 */}
            <div
              className="w-full h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg"
              style={{
                background: product.image,
              }}
            />

            {/* 정보 */}
            <div>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                  {product.type === "undermount"
                    ? "언더마운트"
                    : product.type === "overmount"
                      ? "인셋"
                      : "더블"}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-primary mb-2">
                {product.name}
              </h1>
              <p className="text-muted-foreground text-lg mb-6">
                모델명: {product.model}
              </p>

              <p className="text-foreground/80 text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              {/* 사양 */}
              <div className="bg-white border border-border rounded-lg p-6 mb-8">
                <h3 className="text-lg font-bold text-primary mb-4">
                  제품 사양
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">크기</p>
                    <p className="font-semibold text-foreground">
                      {product.size}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">소재</p>
                    <p className="font-semibold text-foreground">
                      {product.specs.material}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">깊이</p>
                    <p className="font-semibold text-foreground">
                      {product.specs.depth}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">두께</p>
                    <p className="font-semibold text-foreground">
                      {product.specs.thickness}
                    </p>
                  </div>
                </div>
              </div>

              {/* 특징 */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-primary mb-4">
                  주요 특징
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check size={20} className="text-accent flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 가격 및 CTA */}
              <div className="bg-primary text-primary-foreground rounded-lg p-8 mb-8">
                <p className="text-sm opacity-80 mb-2">예상 가격 (부가세 미포함)</p>
                <p className="text-4xl font-bold mb-6">₩{formattedPrice}</p>
                <p className="text-xs opacity-70 mb-6">
                  * 실제 판매가는 협력사별로 상이할 수 있습니다. 상담을 통해 정확한 가격을 확인하세요.
                </p>
                <KakaoButton />
              </div>

              {/* 소음 정보 */}
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
                <h4 className="font-semibold text-primary mb-2">
                  🔇 소음 감소
                </h4>
                <p className="text-sm text-foreground/80">
                  {product.specs.soundProof}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 다른 제품들 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary mb-8">다른 제품들</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products
              .filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/products/${relatedProduct.slug}`}
                  className="group border border-border rounded-lg overflow-hidden hover:border-accent transition-all hover:shadow-lg"
                >
                  <div
                    className="w-full h-32 bg-gradient-to-br from-gray-100 to-gray-200 group-hover:scale-105 transition-transform"
                    style={{
                      background: relatedProduct.image,
                    }}
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-primary">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {relatedProduct.model}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
