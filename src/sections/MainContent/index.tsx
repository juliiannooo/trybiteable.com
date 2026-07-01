import { Divider } from "@/components/Divider";
import { ComparisonSection } from "@/sections/MainContent/components/ComparisonSection";
import { MobileSwipeHint } from "@/sections/MainContent/components/MobileSwipeHint";
import { ProductCta } from "@/sections/MainContent/components/ProductCta";
import { ImageMarqueeBanner } from "@/sections/MainContent/components/ImageMarqueeBanner";
import { ShippingMarquee } from "@/sections/MainContent/components/ShippingMarquee";

export const MainContent = () => {
  return (
    <main role="main" className="box-border caret-transparent outline-[3px]">
      <Divider
        containerVariant="bg-white max-w-[2560px]"
        ruleVariant="bg-black"
      />
      <ComparisonSection />
      <MobileSwipeHint />
      <ProductCta />
      <Divider
        containerVariant="bg-white max-w-[2560px]"
        ruleVariant="bg-black"
      />
      <ImageMarqueeBanner />
      <Divider
        containerVariant="max-w-[1600px] px-4 md:px-8"
        ruleVariant="bg-white"
      />
      <ShippingMarquee />
      <Divider
        containerVariant="max-w-[1600px] px-4 md:px-8"
        ruleVariant="bg-white"
      />
    </main>
  );
};
