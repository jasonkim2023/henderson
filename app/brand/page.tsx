import { Metadata } from "next";
import { Shield, Award, Lightbulb, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "브랜드 소개 - 헨더슨",
  description: "헨더슨 브랜드 소개, 철학, 가치, 품질 기준",
};

export default function BrandPage() {
  return (
    <main className="flex flex-col">
      {/* 헤로 섹션 */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            헨더슨의 이야기
          </h1>
          <p className="text-lg opacity-90 max-w-2xl">
            직선의 완성을 추구하는 프리미엄 사각 싱크볼 브랜드
          </p>
        </div>
      </section>

      {/* 브랜드 철학 */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-4">
                브랜드 철학
              </h2>
              <p className="text-lg text-foreground/80 mb-6">
                헨더슨은 단순한 주방용품 제조사가 아닙니다. 우리는 직선의 미학과 기능성의 완벽한 조화를 추구하며, 모든 고객이 프리미엄 주방을 경험할 수 있도록 노력합니다.
              </p>
              <p className="text-lg text-foreground/80">
                국내 제조, 최고급 소재, 정교한 마감으로 만들어지는 헨더슨의 싱크볼은 단순한 세척 용품이 아닌, 주방의 품격을 높이는 인테리어 오브제입니다.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg p-12 h-64 flex items-center justify-center">
              <p className="text-3xl font-bold text-center text-primary/60">
                직선의 완성
              </p>
            </div>
          </div>

          {/* 가치 기둥 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "품질",
                description: "SUS304 최고 등급 스테인리스로 만든 프리미엄 품질",
              },
              {
                icon: Award,
                title: "신뢰",
                description: "10년 이상 수명 보증, 국내 제조의 책임감",
              },
              {
                icon: Lightbulb,
                title: "혁신",
                description: "언더마운트 설계, 완벽한 소음 차단 기술",
              },
              {
                icon: Users,
                title: "고객",
                description: "전문가 상담과 A/S로 평생 지원하는 브랜드",
              },
            ].map((value, i) => {
              const Icon = value.icon;
              return (
                <div key={i} className="text-center">
                  <div className="flex justify-center mb-4">
                    <Icon size={40} className="text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 규격 및 인증 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            규격 및 인증
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-4">
                제조 기준
              </h3>
              <ul className="space-y-3 text-foreground/80">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>SUS304 (18Cr-8Ni) 스테인리스 사용</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>최소 두께 2.3mm 이상</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>완전 자동화 생산 설비</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>100% 품질 검사</span>
                </li>
              </ul>
            </div>

            <div className="border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-4">
                국제 인증
              </h3>
              <ul className="space-y-3 text-foreground/80">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>ISO 9001 품질경영시스템 인증</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>ISO 14001 환경경영시스템 인증</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>KS 표준 적합 제품</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>CE 인증</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
