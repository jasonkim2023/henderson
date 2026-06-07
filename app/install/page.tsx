import { Metadata } from "next";
import { KakaoButton } from "@/components/common/KakaoButton";

export const metadata: Metadata = {
  title: "설치 가이드 - 헨더슨",
  description: "헨더슨 싱크볼 설치 방법, 언더마운트 vs 인셋 비교",
};

export default function InstallPage() {
  return (
    <main className="flex flex-col">
      {/* 헤로 섹션 */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            설치 가이드
          </h1>
          <p className="text-lg opacity-90 max-w-2xl">
            당신의 주방에 맞는 최적의 설치 방법을 안내합니다.
          </p>
        </div>
      </section>

      {/* 설치 방법 비교 */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* 언더마운트 */}
            <div className="border-2 border-primary rounded-lg p-10 bg-white">
              <h2 className="text-2xl font-bold text-primary mb-6">
                언더마운트 (Undermount)
              </h2>
              <p className="text-foreground/80 mb-8">
                싱크볼을 상판 아래에 설치하는 방식으로, 고급스러운 느낌과 뛰어난 기능성을 자랑합니다.
              </p>

              <h3 className="text-lg font-semibold text-primary mb-4">
                📍 장점
              </h3>
              <ul className="space-y-3 mb-8">
                {[
                  "깔끔하고 일체감 있는 외관",
                  "음식물을 직접 상판에서 쓸어 내릴 수 있음",
                  "세련되고 프리미엄한 느낌",
                  "청소가 간편함",
                  "상판과 싱크볼 사이에 틈이 없음",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-foreground/80">
                    <span className="text-accent font-bold flex-shrink-0">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-lg font-semibold text-primary mb-4">
                ⚠️ 고려사항
              </h3>
              <ul className="space-y-3">
                {[
                  "시공 난이도가 높음",
                  "설치 비용이 더 높음 (약 50만원)",
                  "기존 인셋에서 언더마운트로 변경 시 상판 개수정 필요",
                  "천연석 상판 적합성 확인 필요",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-foreground/80">
                    <span className="text-red-500 flex-shrink-0">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 인셋 */}
            <div className="border-2 border-accent rounded-lg p-10 bg-white">
              <h2 className="text-2xl font-bold text-accent mb-6">
                인셋 (Overmount)
              </h2>
              <p className="text-foreground/80 mb-8">
                싱크볼을 상판 위에 올려 설치하는 가장 일반적인 방식입니다.
              </p>

              <h3 className="text-lg font-semibold text-accent mb-4">
                📍 장점
              </h3>
              <ul className="space-y-3 mb-8">
                {[
                  "시공이 매우 간편함",
                  "설치 비용이 저렴함 (약 30만원)",
                  "대부분의 기존 주방과 호환됨",
                  "셀프 시공도 가능함",
                  "나중에 제거 및 교체가 쉬움",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-foreground/80">
                    <span className="text-accent font-bold flex-shrink-0">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-lg font-semibold text-accent mb-4">
                ⚠️ 고려사항
              </h3>
              <ul className="space-y-3">
                {[
                  "상판과 싱크볼 사이에 틈이 생김",
                  "틈새에 물때가 쌓일 수 있음",
                  "비교적 덜 세련된 외관",
                  "정기적인 청소와 관리 필요",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-foreground/80">
                    <span className="text-red-500 flex-shrink-0">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 설치 단계 */}
          <div className="bg-white border border-border rounded-lg p-10">
            <h2 className="text-2xl font-bold text-primary mb-8">
              일반적인 설치 단계
            </h2>

            <div className="space-y-8">
              {[
                {
                  step: "1",
                  title: "상담 및 측정",
                  description:
                    "카카오톡 상담을 통해 현장 방문 측정을 예약합니다.",
                },
                {
                  step: "2",
                  title: "제품 선택 및 주문",
                  description:
                    "측정 결과에 따라 적합한 모델과 설치 방식을 선택하고 주문합니다.",
                },
                {
                  step: "3",
                  title: "시공 준비",
                  description:
                    "제품 도착 후 전문 시공업체와 시공 일정을 조율합니다.",
                },
                {
                  step: "4",
                  title: "설치 시공",
                  description:
                    "전문 시공업체에 의해 2-4시간 내에 설치가 완료됩니다.",
                },
                {
                  step: "5",
                  title: "설치 완료 및 점검",
                  description:
                    "설치 완료 후 정상 작동 여부를 확인하고 사용 방법을 안내합니다.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-foreground/80">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            설치 관련 자주 묻는 질문
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              {
                q: "기존 싱크볼 제거 비용은 별도인가요?",
                a: "네, 기존 싱크볼 제거는 보통 20-30만원의 추가 비용이 발생합니다. 정확한 비용은 상담 시 안내드립니다.",
              },
              {
                q: "설치 후 AS는 어떻게 받나요?",
                a: "구매 후 1년 내 제조 결함에 대해 무상 수리 및 교체 서비스를 제공합니다. 이후에는 유상으로 대응합니다.",
              },
              {
                q: "천연석 상판이 아닌데 설치 가능한가요?",
                a: "네, 인테리어 상판, 포리머 상판 등 대부분의 상판재에 설치 가능합니다. 다만 스티로폼이나 일부 특수재는 상담이 필요합니다.",
              },
              {
                q: "설치 후 물이 새면 어떻게 하나요?",
                a: "인셋 방식에서 물이 새는 경우 실란트 재시공으로 해결 가능합니다. A/S 신청 시 무상으로 진행합니다.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border border-border rounded-lg p-6 hover:border-accent transition-colors"
              >
                <h3 className="text-lg font-bold text-primary mb-3">
                  Q. {item.q}
                </h3>
                <p className="text-foreground/80">A. {item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            설치 상담을 원하시나요?
          </h2>
          <p className="text-lg opacity-90 mb-8">
            현장 측정부터 시공까지, 저희가 모두 도와드립니다.
          </p>
          <KakaoButton />
        </div>
      </section>
    </main>
  );
}
