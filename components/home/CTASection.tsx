import { KakaoButton } from "@/components/common/KakaoButton";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          헨더슨 싱크볼로 완성된 주방을 경험하세요
        </h2>
        <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
          제품 선택부터 설치까지, 헨더슨이 함께합니다.
          <br />
          전문가 상담을 통해 당신에게 맞는 최적의 제품을 찾아보세요.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <KakaoButton />
          <button className="px-6 py-3 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-colors">
            전화 상담 (02-1234-5678)
          </button>
        </div>
      </div>
    </section>
  );
}
