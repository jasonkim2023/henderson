import { ArrowRight } from "lucide-react";
import Link from "next/link";

const installMethods = [
  {
    title: "언더마운트",
    description: "싱크볼을 상판 아래에 설치",
    benefits: [
      "깔끔한 외관",
      "음식물 직접 쓸어 내리기 가능",
      "프리미엄 느낌",
      "청소 용이",
    ],
    color: "bg-gradient-to-br from-primary/90 to-primary",
  },
  {
    title: "인셋 (오버마운트)",
    description: "싱크볼을 상판 위에 올려 설치",
    benefits: [
      "시공 간편",
      "저렴한 비용",
      "기존 주방 호환성 높음",
      "셀프 시공 가능",
    ],
    color: "bg-gradient-to-br from-accent/80 to-accent/60",
  },
];

export function InstallSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            설치 방법 비교
          </h2>
          <p className="text-lg text-muted-foreground">
            당신의 주방 상황에 맞는 최적의 설치 방법을 선택하세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {installMethods.map((method, index) => (
            <div key={index} className={`${method.color} rounded-lg p-8 text-white`}>
              <h3 className="text-2xl font-bold mb-2">{method.title}</h3>
              <p className="mb-6 opacity-90">{method.description}</p>

              <h4 className="font-semibold mb-3 text-sm uppercase opacity-80">
                장점
              </h4>
              <ul className="space-y-2 mb-8">
                {method.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/install"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            설치 가이드 자세히 보기
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
