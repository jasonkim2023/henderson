export function WhySection() {
  const stats = [
    { number: "10+", label: "년 이상 수명" },
    { number: "70%", label: "소음 감소율" },
    { number: "100%", label: "공간 활용도" },
    { number: "304", label: "스테인리스 등급" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            헨더슨을 선택하는 이유
          </h2>
          <p className="text-lg text-slate-700 max-w-2xl mx-auto">
            국내 제조의 프리미엄 품질과 합리적인 가격대로 고객만족도 1위
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-blue-600 mb-2">
                {stat.number}
              </div>
              <p className="text-lg text-slate-700">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* 추가 정보 */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-primary mb-3">국내 제조</h3>
            <p className="text-slate-700 text-sm">
              경기도 자체 공장에서 엄격한 품질 관리를 거쳐 생산합니다.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold text-primary mb-3">최고급 소재</h3>
            <p className="text-slate-700 text-sm">
              SUS304 스테인리스로 부식과 녹으로부터 완벽히 보호됩니다.
            </p>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold text-primary mb-3">전문가 설치</h3>
            <p className="text-slate-700 text-sm">
              카카오톡 채널을 통해 전문 시공업체 연결 및 A/S를 제공합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
