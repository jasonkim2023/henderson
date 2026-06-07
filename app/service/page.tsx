import { Metadata } from "next";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "서비스 & FAQ - 헨더슨",
  description: "헨더슨 A/S, 자주 묻는 질문 및 고객 지원",
};

export default function ServicePage() {
  const categories = [
    { key: "product", label: "제품 관련" },
    { key: "installation", label: "설치 관련" },
    { key: "maintenance", label: "관리 & 유지보수" },
    { key: "service", label: "A/S & 서비스" },
  ];

  return (
    <main className="flex flex-col">
      {/* 헤로 섹션 */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            서비스 & 고객지원
          </h1>
          <p className="text-lg opacity-90 max-w-2xl">
            헨더슨은 구매 후에도 평생 고객을 지원합니다.
          </p>
        </div>
      </section>

      {/* A/S 정보 */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white border border-border rounded-lg p-8 text-center">
              <div className="text-4xl font-bold text-accent mb-4">1년</div>
              <h3 className="text-lg font-bold text-primary mb-2">
                무상 A/S 기간
              </h3>
              <p className="text-foreground/80 text-sm">
                구매 후 1년 이내 제조 결함에 대해 무상 수리 및 교체
              </p>
            </div>

            <div className="bg-white border border-border rounded-lg p-8 text-center">
              <div className="text-4xl font-bold text-accent mb-4">24/7</div>
              <h3 className="text-lg font-bold text-primary mb-2">
                상담 가능
              </h3>
              <p className="text-foreground/80 text-sm">
                카카오톡 비즈 채널을 통해 언제든지 상담 신청 가능
              </p>
            </div>

            <div className="bg-white border border-border rounded-lg p-8 text-center">
              <div className="text-4xl font-bold text-accent mb-4">10+</div>
              <h3 className="text-lg font-bold text-primary mb-2">
                년 수명 보증
              </h3>
              <p className="text-foreground/80 text-sm">
                적절한 관리 시 10년 이상의 제품 수명 보장
              </p>
            </div>
          </div>

          {/* A/S 프로세스 */}
          <div className="bg-white border border-border rounded-lg p-10 mb-20">
            <h2 className="text-2xl font-bold text-primary mb-8">
              A/S 신청 절차
            </h2>

            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "카카오톡 상담",
                  desc: "헨더슨 카카오톡 채널에서 A/S 신청",
                },
                {
                  step: "2",
                  title: "문제 진단",
                  desc: "전문가가 문제 상황을 파악합니다",
                },
                {
                  step: "3",
                  title: "방문 또는 수거",
                  desc: "필요에 따라 현장 방문 또는 제품 수거",
                },
                {
                  step: "4",
                  title: "수리 또는 교체",
                  desc: "무상 수리 또는 교체 진행",
                },
                {
                  step: "5",
                  title: "완료 및 점검",
                  desc: "정상 작동 확인 후 완료",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start pb-6 border-b border-border last:border-b-0 last:pb-0">
                  <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold flex-shrink-0 text-sm">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">
                      {item.title}
                    </h3>
                    <p className="text-foreground/70 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 유지보수 팁 */}
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-10">
            <h2 className="text-2xl font-bold text-primary mb-6">
              💡 장기 사용을 위한 팁
            </h2>

            <ul className="space-y-4">
              {[
                "매일 사용 후 부드러운 천으로 물기를 닦아주세요",
                "강한 산성·알칼리성 물질의 장시간 접촉을 피하세요",
                "금속 스크래치를 최소화하기 위해 부드러운 도구만 사용하세요",
                "주 1회 정도 중성세제로 가볍게 청소해주세요",
                "배수구와 방진 패드를 정기적으로 확인하세요",
              ].map((tip, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent font-bold flex-shrink-0">✓</span>
                  <span className="text-foreground/80">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            자주 묻는 질문
          </h2>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                className="group border border-border rounded-lg p-6 hover:border-accent transition-colors"
              >
                <summary className="flex cursor-pointer items-center justify-between font-bold text-primary">
                  <span>Q. {faq.question}</span>
                  <span className="text-accent group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-foreground/80 border-t border-border pt-4">
                  A. {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
