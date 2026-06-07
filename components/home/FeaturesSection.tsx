import { Shield, VolumeOff, Layers, Maximize2 } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "SUS304 스테인리스",
    description: "304등급 스테인리스로 부식과 녹으로부터 완벽하게 보호됩니다.",
  },
  {
    icon: VolumeOff,
    title: "완벽한 소음 차단",
    description: "특수 방진 패드로 설거지 소음을 70% 이상 감소시킵니다.",
  },
  {
    icon: Layers,
    title: "언더마운트 설계",
    description: "상판 아래 설치로 깔끔한 주방 연출과 음식물 처리가 용이합니다.",
  },
  {
    icon: Maximize2,
    title: "넓은 사각 공간",
    description: "직각 구조로 내부 공간을 100% 활용하여 대형 조리기구도 수용합니다.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            헨더슨의 4대 특장점
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            프리미엄 사각 싱크볼의 정의를 새로 쓰다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Icon
                      size={32}
                      className="text-accent"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
