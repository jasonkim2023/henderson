import Link from "next/link";
import { KakaoButton } from "@/components/common/KakaoButton";

export function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 flex items-center justify-center relative overflow-hidden">
      {/* 배경 그래디언트 */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 20% 30%, #4F46E5 0%, transparent 40%), radial-gradient(circle at 80% 80%, #06B6D4 0%, transparent 50%)",
          }}
        />
      </div>

      {/* 콘텐츠 */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* 텍스트 콘텐츠 */}
        <div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            직선의 <span className="text-accent">완성</span>
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8">
            프리미엄 사각 싱크볼 헨더슨. SUS304 스테인리스와 언더마운트 설계로 완성한 모던 주방.
          </p>

          {/* 브랜드 철학 */}
          <div className="mb-8 space-y-3 text-sm text-primary-foreground/85">
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold text-lg flex-shrink-0">✓</span>
              <div>
                <p className="font-semibold text-primary-foreground">Design Philosophy</p>
                <p className="text-xs opacity-75">직선으로 정의된 미니멀한 디자인</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold text-lg flex-shrink-0">✓</span>
              <div>
                <p className="font-semibold text-primary-foreground">Functional Design</p>
                <p className="text-xs opacity-75">생활에 맞춘 실용적인 기능성</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold text-lg flex-shrink-0">✓</span>
              <div>
                <p className="font-semibold text-primary-foreground">Green Design</p>
                <p className="text-xs opacity-75">환경을 배려한 지속 가능한 제조</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-accent font-bold text-lg flex-shrink-0">✓</span>
              <div>
                <p className="font-semibold text-primary-foreground">Leadership & Responsibility</p>
                <p className="text-xs opacity-75">기술 혁신과 고객 책임</p>
              </div>
            </div>
          </div>

          {/* CTA 버튼 */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/products"
              className="px-8 py-3 bg-accent text-primary font-semibold rounded-lg hover:opacity-90 transition-opacity text-center"
            >
              제품 보기
            </Link>
            <KakaoButton />
          </div>
        </div>

        {/* 싱크볼 이미지 (SVG) */}
        <div className="flex items-center justify-center">
          <svg
            viewBox="0 0 300 300"
            className="w-full max-w-md h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* 배경 */}
            <defs>
              <linearGradient id="sinkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#E8E8E8", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#A0A0A0", stopOpacity: 1 }} />
              </linearGradient>
              <linearGradient id="highlightGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#FFFFFF", stopOpacity: 0.6 }} />
                <stop offset="100%" style={{ stopColor: "#FFFFFF", stopOpacity: 0 }} />
              </linearGradient>
            </defs>

            {/* 그림자 */}
            <ellipse cx="150" cy="260" rx="100" ry="20" fill="rgba(0,0,0,0.2)" />

            {/* 싱크볼 메인 바디 (사각형) */}
            <rect x="60" y="80" width="180" height="140" rx="8" fill="url(#sinkGradient)" stroke="#808080" strokeWidth="2" />

            {/* 싱크볼 내부 (어두운 부분) */}
            <rect x="75" y="95" width="150" height="110" rx="6" fill="#2a2a2a" opacity="0.8" />

            {/* 하이라이트 (반사광) */}
            <rect x="60" y="80" width="180" height="35" rx="8" fill="url(#highlightGradient)" />

            {/* 싱크볼 내부 깊이 표현 */}
            <ellipse cx="150" cy="100" rx="70" ry="15" fill="rgba(255,255,255,0.1)" />

            {/* 배수구 */}
            <circle cx="150" cy="190" r="12" fill="#1a1a1a" />
            <circle cx="150" cy="190" r="8" fill="#0a0a0a" />

            {/* 오버플로우 홀 */}
            <circle cx="90" cy="150" r="4" fill="#1a1a1a" opacity="0.6" />
            <circle cx="210" cy="150" r="4" fill="#1a1a1a" opacity="0.6" />

            {/* 3D 깊이 효과 */}
            <path
              d="M 75 95 Q 75 120 75 150"
              stroke="rgba(0,0,0,0.3)"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 225 95 Q 225 120 225 150"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
              fill="none"
            />

            {/* "HENDERSON" 텍스트 */}
            <text
              x="150"
              y="240"
              textAnchor="middle"
              fill="#E8E8E8"
              fontSize="16"
              fontWeight="bold"
              fontFamily="Arial, sans-serif"
            >
              HENDERSON
            </text>
          </svg>
        </div>
      </div>

      {/* 스크롤 힌트 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-primary-foreground/50"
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
    </section>
  );
}
