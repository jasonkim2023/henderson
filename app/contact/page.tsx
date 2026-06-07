import { Metadata } from "next";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { KakaoButton } from "@/components/common/KakaoButton";

export const metadata: Metadata = {
  title: "상담 문의 - 헨더슨",
  description: "헨더슨 상담 및 문의 연락처",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col">
      {/* 헤로 섹션 */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            상담 문의
          </h1>
          <p className="text-lg opacity-90 max-w-2xl">
            헨더슨의 전문가가 당신의 주방을 위해 최적의 제품과 설치 방법을 제안합니다.
          </p>
        </div>
      </section>

      {/* 상담 방법 */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            상담 방법
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 카카오톡 */}
            <div className="bg-white border border-border rounded-lg p-8 text-center hover:border-accent transition-colors">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-[#FEE500] rounded-lg">
                  <MessageCircle size={40} className="text-gray-900" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                카카오톡 상담
              </h3>
              <p className="text-foreground/80 text-sm mb-6">
                가장 편리한 방식으로 24시간 상담이 가능합니다.
              </p>
              <a
                href="https://pf.kakao.com/_xxxxxG/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-[#FEE500] text-gray-900 font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                상담 시작
              </a>
              <p className="text-xs text-muted-foreground mt-4">
                평균 응답 시간: 1분
              </p>
            </div>

            {/* 전화 */}
            <div className="bg-white border border-border rounded-lg p-8 text-center hover:border-accent transition-colors">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-accent rounded-lg">
                  <Phone size={40} className="text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                전화 상담
              </h3>
              <p className="text-foreground/80 text-sm mb-6">
                직접 전화로 상담을 받으실 수 있습니다.
              </p>
              <a
                href="tel:02-1234-5678"
                className="inline-block px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                02-1234-5678
              </a>
              <p className="text-xs text-muted-foreground mt-4">
                평일 10:00 - 18:00<br />
                토요일 10:00 - 15:00
              </p>
            </div>

            {/* 이메일 */}
            <div className="bg-white border border-border rounded-lg p-8 text-center hover:border-accent transition-colors">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-accent/20 rounded-lg">
                  <Mail size={40} className="text-accent" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                이메일 상담
              </h3>
              <p className="text-foreground/80 text-sm mb-6">
                자세한 사항은 이메일로 문의해주세요.
              </p>
              <a
                href="mailto:info@henderson-sink.com"
                className="inline-block px-6 py-2 bg-accent/10 text-accent font-semibold rounded-lg hover:bg-accent/20 transition-colors border border-accent/30"
              >
                메일 보내기
              </a>
              <p className="text-xs text-muted-foreground mt-4">
                응답 시간: 24시간 이내
              </p>
            </div>
          </div>
        </div>

        {/* 상담 항목 */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-border rounded-lg p-10">
          <h3 className="text-2xl font-bold text-primary mb-8">
            상담 가능 항목
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "제품 상담",
                items: [
                  "제품 선택 및 추천",
                  "모델별 비교",
                  "가격 및 사양 문의",
                ],
              },
              {
                title: "설치 상담",
                items: [
                  "현장 측정",
                  "설치 방법 선택",
                  "시공업체 연결",
                ],
              },
              {
                title: "A/S 신청",
                items: [
                  "제품 결함 상담",
                  "수리 신청",
                  "교체 신청",
                ],
              },
              {
                title: "기타 상담",
                items: [
                  "사용 방법",
                  "유지보수",
                  "기타 문의사항",
                ],
              },
            ].map((category, i) => (
              <div key={i}>
                <h4 className="font-semibold text-primary mb-3">
                  {category.title}
                </h4>
                <ul className="space-y-2">
                  {category.items.map((item, j) => (
                    <li key={j} className="flex gap-2 text-foreground/80 text-sm">
                      <span className="text-accent flex-shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 회사 정보 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            회사 정보
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-background border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-6">
                기업 정보
              </h3>
              <div className="space-y-4 text-foreground/80">
                <div>
                  <p className="font-semibold text-foreground">상호명</p>
                  <p>주식회사 에이블</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">본사 주소</p>
                  <p>경기도 고양시 덕산로 246, 다동</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    사업자등록번호
                  </p>
                  <p>758-86-00160</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">전화</p>
                  <p>02-1234-5678</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">이메일</p>
                  <p>info@henderson-sink.com</p>
                </div>
              </div>
            </div>

            <div className="bg-background border border-border rounded-lg p-8">
              <h3 className="text-xl font-bold text-primary mb-6">
                업무 시간
              </h3>
              <div className="space-y-4 text-foreground/80">
                <div>
                  <p className="font-semibold text-foreground">월요일 - 금요일</p>
                  <p>10:00 ~ 18:00</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">토요일</p>
                  <p>10:00 ~ 15:00</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">일요일, 공휴일</p>
                  <p>휴무</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold text-foreground mb-2">
                    카카오톡 상담
                  </p>
                  <p className="text-sm">24/7 가능</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            헨더슨과 함께 완성된 주방을 만드세요
          </h2>
          <p className="text-lg opacity-90 mb-8">
            지금 바로 상담을 신청하세요. 무료 현장 측정과 전문가 조언을 제공합니다.
          </p>
          <KakaoButton />
        </div>
      </section>
    </main>
  );
}
