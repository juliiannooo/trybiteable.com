import { CookieBanner } from "@/components/CookieBanner";
import { AnnouncementBar } from "@/sections/AnnouncementBar";
import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { MainContent } from "@/sections/MainContent";
import { Footer } from "@/sections/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { LocalizationDrawer } from "@/components/LocalizationDrawer";
import { ProductOverlay } from "@/components/ProductOverlay";
import { MobileOverlay } from "@/components/MobileOverlay";

export const App = () => {
  return (
    <body className="text-neutral-900 text-sm not-italic normal-nums font-medium accent-auto bg-white box-border caret-transparent block tracking-[normal] leading-[21px] list-outside list-disc max-w-[2560px] outline-[3px] pointer-events-auto text-start indent-[0px] normal-case visible overflow-hidden mx-auto border-separate font-area_normal md:overflow-visible">
      <CookieBanner />
      <a
        href="#root"
        className="absolute text-white text-xl content-center bg-black box-border caret-transparent flex h-12 justify-center leading-[30px] outline-[3px] z-[100] px-4 py-2 left-1.5 -top-14"
      >
        Gå vidare till innehåll
      </a>
      <AnnouncementBar />
      <Header />
      <Hero />
      <MainContent />
      <Footer />
      <CartDrawer />
      <form className="box-border caret-transparent hidden outline-[3px]">
        <input
          type="hidden"
          name="form_type"
          value="localization"
          className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
        />
        <input
          type="hidden"
          name="utf8"
          value="✓"
          className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
        />
        <input
          type="hidden"
          name="_method"
          value="put"
          className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
        />
        <input
          type="hidden"
          name="return_to"
          value="/sv-se"
          className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
        />
        <input
          type="hidden"
          name="country_code"
          value="SE"
          className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
        />
        <input
          type="hidden"
          name="return_to"
          value="/sv-se"
          className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
        />
      </form>
      <LocalizationDrawer />
      <div className="bg-transparent box-border caret-transparent outline-[3px]"></div>
      <ul className="box-border caret-transparent hidden list-none outline-[3px] pl-0">
        <li className="box-border caret-transparent outline-[3px]">
          När du gör ett urval uppdateras sidan.
        </li>
      </ul>
      <div className="box-border caret-transparent outline-[3px]"></div>
      <ProductOverlay />
      <MobileOverlay />
      <div className="box-border caret-transparent outline-[3px]"></div>
    </body>
  );
};
