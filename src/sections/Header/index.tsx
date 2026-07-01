import { DesktopNavigation } from "@/sections/Header/components/DesktopNavigation";
import { HeaderActions } from "@/sections/Header/components/HeaderActions";
import { HeaderLogo } from "@/sections/Header/components/HeaderLogo";
import { CartNotification } from "@/sections/Header/components/CartNotification";

export const Header = () => {
  return (
    <header className="sticky box-border caret-transparent outline-[3px] z-[16] top-0">
      <div
        role="banner"
        className="static text-white backdrop-blur-[34px] shadow-[rgba(0,0,0,0.05)_0px_3px_6px_0px] box-border caret-transparent block outline-[3px] md:relative"
      >
        <div className="relative items-center box-border caret-transparent flex justify-between max-w-[1600px] outline-[3px] mx-auto px-4 py-3.5 md:justify-end md:max-w-full md:pt-[18px] md:pb-4 md:px-8">
          <DesktopNavigation />
          <HeaderActions
            variant="locale"
            currencyLabel="SEK"
            languageLabel="SV"
          />
          <HeaderActions
            variant="search"
            menuHref="#"
            menuAriaLabel="Växla meny"
            searchToggleAriaLabel="Öppna sökning"
            hiddenInputName="type"
            hiddenInputValue="product"
            searchPlaceholder="Search..."
            searchName="q"
            searchAriaLabel="Sök"
            clearAriaLabel="Ta bort alla"
            clearText="Växla meny"
            searchButtonAriaLabel="Sök"
            searchButtonText="Sök"
            closeSearchAriaLabel="Stäng sökning"
            popularText="most popular"
          />
          <HeaderLogo />
          <HeaderActions
            variant="default"
            accountHref="/sv-se/account"
            cartHref="/sv-se/cart"
          />
        </div>
      </div>
      <CartNotification />
    </header>
  );
};
