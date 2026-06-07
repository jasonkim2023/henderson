import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { WhySection } from "@/components/home/WhySection";
import { InstallSection } from "@/components/home/InstallSection";
import { CTASection } from "@/components/home/CTASection";
import { KakaoButton } from "@/components/common/KakaoButton";

export default function Home() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <ProductsSection />
      <WhySection />
      <InstallSection />
      <CTASection />
      <KakaoButton variant="floating" />
    </main>
  );
}
