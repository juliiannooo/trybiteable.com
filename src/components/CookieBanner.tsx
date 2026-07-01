export const CookieBanner = () => {
  return (
    <div
      role="dialog"
      aria-label="We respect your privacy"
      className="box-border caret-transparent outline-[3px] z-[2147483647] rounded-bl rounded-br rounded-tl rounded-tr"
    >
      <div className="fixed text-black text-base bg-white shadow-[rgba(0,0,0,0.2)_0px_0px_18px_0px] box-border caret-transparent flex flex-col leading-6 max-w-full outline-[3px] w-auto z-[2147483647] overflow-hidden p-8 bottom-0 inset-x-0 md:max-w-sm md:w-96 md:left-auto md:right-4 md:bottom-4">
        <div className="self-center box-border caret-transparent leading-[0px] min-h-[auto] min-w-[auto] outline-[3px] text-center md:self-auto">
          <img
            src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/10.svg"
            alt="Cookie banner"
            className="box-border caret-transparent inline max-h-[30px] max-w-sm outline-[3px] align-baseline mx-auto"
          />
        </div>
        <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] text-left my-4">
          This website uses cookies to ensure you get the best experience.{" "}
          <a
            href="/sv-se/pages/privacy-policy"
            className="box-border caret-transparent inline-block opacity-80 outline-[3px] underline p-[3.2px]"
          >
            Learn more
          </a>
        </span>
        <div className="content-between items-center box-border caret-transparent flex flex-col grow shrink-0 min-h-[auto] min-w-[auto] outline-[3px] md:flex-row">
          <button
            type="button"
            className="text-[14.4px] font-bold items-center bg-transparent caret-transparent block basis-[0%] grow justify-center leading-[16.56px] min-h-[auto] min-w-[auto] order-3 text-center text-wrap w-full mb-[5px] px-[18px] py-[10.8px] rounded-bl rounded-br rounded-tl rounded-tr border-2 border-transparent md:order-none md:text-nowrap md:w-auto md:mb-0"
          >
            Preferences
          </button>
          <button
            type="button"
            className="text-[14.4px] font-bold items-center bg-transparent caret-transparent block basis-[0%] grow justify-center leading-[16.56px] min-h-[auto] min-w-[auto] text-center text-wrap w-full ml-0 mb-[5px] px-[18px] py-[10.8px] rounded-bl rounded-br rounded-tl rounded-tr border-2 border-black md:text-nowrap md:w-auto md:ml-[7.2px] md:mb-0"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};
