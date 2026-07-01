import { FooterColumns } from "@/sections/Footer/components/FooterColumns";
import { FooterBottom } from "@/sections/Footer/components/FooterBottom";
import { FooterBrandImage } from "@/sections/Footer/components/FooterBrandImage";

export const Footer = () => {
  return (
    <section className="bg-transparent box-border caret-transparent outline-[3px]">
      <footer className="text-white bg-black box-border caret-transparent outline-[3px] py-px">
        <FooterColumns />
        <FooterBottom />
        <FooterBrandImage />
      </footer>
    </section>
  );
};
