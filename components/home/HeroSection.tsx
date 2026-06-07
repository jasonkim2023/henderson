import Link from "next/link";
import { KakaoButton } from "@/components/common/KakaoButton";

export function HeroSection() {
  return (
    <section className="min-h-screen bg-primary flex items-center justify-center relative overflow-hidden">
      {/* 배경 그래디언트 */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 30% 50%, #FFD700 0%, transparent 50%), radial-gradient(circle at 70% 70%, #888888 0%, transparent 50%)",
          }}
        />
      </div>

      {/* 콘텐츠 */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
          직선의 <span className="text-accent">완성</span>
        </h1>
        <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          프리미엄 사각 싱크볼 헨더슨. SUS304 스테인리스와 언더마운트 설계로 완성한 모던 주방.
        </p>

        {/* CTA 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/products"
            className="px-8 py-3 bg-accent text-primary font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            제품 보기
          </Link>
          <KakaoButton />
        </div>

        {/* 스크롤 힌트 */}
        <div className="mt-16 animate-bounce">
          <svg
            className="w-6 h-6 mx-auto text-primary-foreground/50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
