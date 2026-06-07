export interface Product {
  id: string;
  slug: string;
  name: string;
  model: string;
  type: "undermount" | "overmount" | "double";
  size: string;
  price: number;
  image: string;
  features: string[];
  description: string;
  specs: {
    material: string;
    depth: string;
    thickness: string;
    soundProof: string;
  };
}

export const products: Product[] = [
  {
    id: "1",
    slug: "sq-800",
    name: "헨더슨 SQ-800",
    model: "SQ-800",
    type: "undermount",
    size: "800 × 450 × 215mm",
    price: 480000,
    image: "linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)",
    features: [
      "플래그십 모델",
      "SUS304 스테인리스 3.2mm",
      "완벽한 소음 차단",
      "언더마운트 설치",
    ],
    description:
      "헨더슨의 최고급 사각 싱크볼. SUS304 최고 등급 스테인리스로 제작되었으며, 특수 방진 패드로 설거지 소음을 거의 완벽하게 차단합니다. 넓은 내부 공간으로 대형 조리기구 세척도 용이합니다.",
    specs: {
      material: "SUS304 스테인리스",
      depth: "215mm",
      thickness: "3.2mm",
      soundProof: "방음 패드 + 언더코팅",
    },
  },
  {
    id: "2",
    slug: "sq-700",
    name: "헨더슨 SQ-700",
    model: "SQ-700",
    type: "undermount",
    size: "700 × 430 × 210mm",
    price: 380000,
    image: "linear-gradient(135deg, #f0f0f0 0%, #dcdcdc 100%)",
    features: [
      "베스트셀러",
      "SUS304 스테인리스 2.8mm",
      "높은 소음 감소율",
      "표준 아파트 시공 최적화",
    ],
    description:
      "가장 많은 고객 선택을 받은 베스트셀러 모델입니다. 실용적인 크기와 우수한 성능을 갖춘 제품으로, 일반 가정의 주방에 가장 적합합니다.",
    specs: {
      material: "SUS304 스테인리스",
      depth: "210mm",
      thickness: "2.8mm",
      soundProof: "저주파 방음 처리",
    },
  },
  {
    id: "3",
    slug: "sq-600",
    name: "헨더슨 SQ-600",
    model: "SQ-600",
    type: "undermount",
    size: "600 × 420 × 205mm",
    price: 320000,
    image: "linear-gradient(135deg, #ebebeb 0%, #d4d4d4 100%)",
    features: [
      "언더마운트 & 인셋 겸용",
      "SUS304 스테인리스 2.5mm",
      "소형 주방 최적화",
      "합리적 가격대",
    ],
    description:
      "소형 주방이나 좁은 공간에 최적화된 모델입니다. 언더마운트와 인셋 방식 모두 가능하여 기존 주방 리모델링에도 유용합니다.",
    specs: {
      material: "SUS304 스테인리스",
      depth: "205mm",
      thickness: "2.5mm",
      soundProof: "기본 방음 처리",
    },
  },
  {
    id: "4",
    slug: "sq-780d",
    name: "헨더슨 SQ-780D (더블)",
    model: "SQ-780D",
    type: "double",
    size: "780 × 430 × 210mm",
    price: 520000,
    image: "linear-gradient(135deg, #f3f3f3 0%, #e0e0e0 100%)",
    features: [
      "더블 보울 구조",
      "SUS304 스테인리스 2.8mm",
      "대용량 세척 공간",
      "정수기/휴지통 모듈 호환",
    ],
    description:
      "두 개의 독립적인 싱크볼로 구성된 모델입니다. 한쪽에서는 세척, 다른 한쪽에서는 헹굼 등 동시에 여러 작업을 진행할 수 있어 요리가 많은 가정에 이상적입니다.",
    specs: {
      material: "SUS304 스테인리스",
      depth: "210mm",
      thickness: "2.8mm",
      soundProof: "각 보울 독립 방음",
    },
  },
  {
    id: "5",
    slug: "sq-500",
    name: "헨더슨 SQ-500",
    model: "SQ-500",
    type: "overmount",
    size: "500 × 400 × 200mm",
    price: 250000,
    image: "linear-gradient(135deg, #e8e8e8 0%, #d0d0d0 100%)",
    features: [
      "초소형 모델",
      "SUS304 스테인리스 2.3mm",
      "인셋 방식 전용",
      "미니 주방/세컨드 주방",
    ],
    description:
      "펜션, 원룸, 소형 오피스 등 극히 제한된 공간용 모델입니다. 인셋 방식으로 간단하게 설치할 수 있습니다.",
    specs: {
      material: "SUS304 스테인리스",
      depth: "200mm",
      thickness: "2.3mm",
      soundProof: "기본 방음",
    },
  },
  {
    id: "6",
    slug: "sq-pro",
    name: "헨더슨 SQ-PRO",
    model: "SQ-PRO",
    type: "undermount",
    size: "850 × 480 × 220mm",
    price: 580000,
    image: "linear-gradient(135deg, #f8f8f8 0%, #ececec 100%)",
    features: [
      "프로 시리즈",
      "SUS304 스테인리스 3.5mm",
      "상업용 주방 사양",
      "최고 내구성",
    ],
    description:
      "요식업, 카페 등 상업용 주방을 위해 설계된 프로 사양 모델입니다. 가장 두꺼운 3.5mm 스테인리스로 극도의 내구성을 자랑합니다.",
    specs: {
      material: "SUS304 스테인리스",
      depth: "220mm",
      thickness: "3.5mm",
      soundProof: "강화 방음",
    },
  },
];
