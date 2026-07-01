import { HeroMedia } from "@/sections/Hero/components/HeroMedia";
import { HeroContent } from "@/sections/Hero/components/HeroContent";

export const Hero = () => {
  return (
    <section className="box-border caret-transparent mt-[-94px] outline-[3px]">
      <div className="box-border caret-transparent outline-[3px]">
        <div className="box-border caret-transparent max-w-[2560px] outline-[3px] mx-auto">
          <div className="box-border caret-transparent outline-[3px]">
            <div className="relative box-border caret-transparent outline-[3px] overflow-hidden">
              <HeroMedia />
              <HeroContent />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
