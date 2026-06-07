import Link from "next/link";
import { Product } from "@/data/products";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat("ko-KR").format(product.price);

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group rounded-lg overflow-hidden bg-white border border-border hover:border-accent transition-all duration-300 shadow-sm hover:shadow-lg cursor-pointer h-full flex flex-col">
        {/* 이미지 */}
        <div
          className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden group-hover:scale-105 transition-transform duration-300"
          style={{
            background: product.image,
          }}
        />

        {/* 타입 배지 */}
        <div className="px-4 pt-4">
          <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
            {product.type === "undermount"
              ? "언더마운트"
              : product.type === "overmount"
                ? "인셋"
                : "더블"}
          </div>
        </div>

        {/* 콘텐츠 */}
        <div className="px-4 py-3 flex-1 flex flex-col">
          <h3 className="font-bold text-lg text-primary mb-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{product.model}</p>
          <p className="text-xs text-muted-foreground mb-4">{product.size}</p>

          {/* 특징 */}
          <ul className="space-y-1 mb-4 flex-1">
            {product.features.slice(0, 2).map((feature, i) => (
              <li key={i} className="text-xs text-foreground/70">
                • {feature}
              </li>
            ))}
          </ul>

          {/* 가격 */}
          <p className="text-lg font-bold text-primary">
            ₩{formattedPrice}
          </p>
        </div>

        {/* 버튼 */}
        <div className="px-4 pb-4">
          <button className="w-full flex items-center justify-center gap-2 py-2 text-primary font-semibold group-hover:text-accent transition-colors">
            상세보기
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </Link>
  );
}
