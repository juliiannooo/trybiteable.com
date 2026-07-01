export type HeaderActionsProps = {
  variant: string;
  currencyLabel?: string;
  languageLabel?: string;
  menuHref?: string;
  menuAriaLabel?: string;
  searchToggleAriaLabel?: string;
  searchPlaceholder?: string;
  searchName?: string;
  searchAriaLabel?: string;
  hiddenInputName?: string;
  hiddenInputValue?: string;
  clearAriaLabel?: string;
  clearText?: string;
  searchButtonAriaLabel?: string;
  searchButtonText?: string;
  closeSearchAriaLabel?: string;
  popularText?: string;
  accountHref?: string;
  cartHref?: string;
};

export const HeaderActions = (props: HeaderActionsProps) => {
  if (props.variant === "locale") {
    return (
      <div className="box-border caret-transparent outline-[3px] gap-x-4 hidden shrink-0 min-h-0 min-w-0 gap-y-4 mr-3 md:flex md:min-h-[auto] md:min-w-[auto]">
        <button className="appearance-none text-xs font-extrabold items-center bg-transparent caret-transparent gap-x-1 inline-flex shrink-0 justify-center tracking-[normal] leading-[13.8px] min-h-0 min-w-0 outline-[3px] gap-y-1 text-center normal-case p-0 font-area_inktrap md:text-[15px] md:flex md:tracking-[0.5px] md:leading-[17.25px] md:min-h-[auto] md:min-w-[auto] md:uppercase md:font-area_normal">
          <span className="text-xs items-center box-border caret-transparent gap-x-1.5 flex tracking-[normal] leading-[13.8px] min-h-0 min-w-0 outline-[3px] gap-y-1.5 normal-case text-nowrap font-area_inktrap md:text-[15px] md:tracking-[0.5px] md:leading-[17.25px] md:min-h-[auto] md:min-w-[auto] md:uppercase md:font-area_normal">
            {props.currencyLabel}
          </span>
          <img
            src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-3.svg"
            alt="Icon"
            className="text-xs box-border caret-transparent h-[15px] tracking-[normal] leading-[13.8px] outline-[3px] normal-case align-baseline w-[15px] font-area_inktrap md:text-[15px] md:tracking-[0.5px] md:leading-[17.25px] md:uppercase md:font-area_normal"
          />
        </button>
        <button className="appearance-none text-xs font-extrabold items-center bg-transparent caret-transparent gap-x-1 inline-flex shrink-0 justify-center tracking-[normal] leading-[13.8px] min-h-0 min-w-0 outline-[3px] gap-y-1 text-center normal-case p-0 font-area_inktrap md:text-[15px] md:flex md:tracking-[0.5px] md:leading-[17.25px] md:min-h-[auto] md:min-w-[auto] md:uppercase md:font-area_normal">
          <span className="text-xs items-center box-border caret-transparent gap-x-1.5 flex tracking-[normal] leading-[13.8px] min-h-0 min-w-0 outline-[3px] gap-y-1.5 normal-case text-nowrap font-area_inktrap md:text-[15px] md:tracking-[0.5px] md:leading-[17.25px] md:min-h-[auto] md:min-w-[auto] md:uppercase md:font-area_normal">
            {props.languageLabel}
          </span>
          <img
            src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-3.svg"
            alt="Icon"
            className="text-xs box-border caret-transparent h-[15px] tracking-[normal] leading-[13.8px] outline-[3px] normal-case align-baseline w-[15px] font-area_inktrap md:text-[15px] md:tracking-[0.5px] md:leading-[17.25px] md:uppercase md:font-area_normal"
          />
        </button>
      </div>
    );
  }

  if (props.variant === "search") {
    return (
      <div className="box-border caret-transparent outline-[3px] relative [align-items:normal] flex min-h-[auto] min-w-[auto] mr-0 md:items-center md:min-w-10 md:mr-2.5">
        <a
          href={props.menuHref}
          aria-label={props.menuAriaLabel}
          role="button"
          className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] mr-3 md:hidden md:min-h-0 md:min-w-0 md:mr-4"
        >
          <img
            src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-4.svg"
            alt="Icon"
            className="box-border caret-transparent block h-[27px] outline-[3px] align-baseline w-[27px] md:inline-block md:h-7 md:w-7"
          />
        </a>
        <div className="relative [align-items:normal] box-border caret-transparent flex h-auto min-h-[auto] min-w-[30px] outline-[3px] w-auto overflow-hidden mr-2 md:items-center md:h-12 md:min-w-10 md:w-10 md:mr-auto">
          <div
            role="button"
            aria-label={props.searchToggleAriaLabel}
            className="absolute items-center box-border caret-transparent flex h-auto outline-offset-0 outline-[3px] transform-none w-auto z-[1] inset-0 md:[align-items:normal] md:h-7 md:outline-offset-4 md:translate-x-[-50.0%] md:translate-y-[-50.0%] md:w-7 md:left-2/4 md:top-2/4"
          >
            <img
              src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-5.svg"
              alt="Icon"
              className="box-border caret-transparent h-[27px] opacity-0 outline-[3px] align-baseline w-[27px] md:h-7 md:w-7"
            />
          </div>
          <form
            role="search"
            className="items-center box-border caret-transparent flex justify-start min-h-[auto] min-w-[auto] outline-[3px] w-[30px] md:min-w-0 md:w-full"
          >
            <input
              type="hidden"
              name={props.hiddenInputName}
              value={props.hiddenInputValue}
              className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
            />
            <div className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] w-full">
              <label className="items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] ml-0 md:ml-2">
                <img
                  src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-6.svg"
                  alt="Icon"
                  className="box-border caret-transparent h-[27px] outline-[3px] align-baseline w-[27px] md:h-7 md:w-7"
                />
              </label>
              <input
                type="text"
                placeholder={props.searchPlaceholder}
                name={props.searchName}
                role="combobox"
                aria-label={props.searchAriaLabel}
                className="relative text-neutral-900 text-base bg-transparent box-border caret-transparent block h-7 leading-6 min-h-[auto] min-w-[210px] opacity-50 w-full mx-0 px-4 py-3 border-0 border-white md:absolute md:text-sm md:h-5 md:leading-[21px] md:min-h-0 md:min-w-[120px] md:opacity-0 md:w-0 md:ml-2 md:mr-8 md:p-0 md:border-b"
              />
              <div className="box-border caret-transparent hidden outline-[3px]">
                <div
                  role="button"
                  aria-label={props.clearAriaLabel}
                  className="box-border caret-transparent outline-[3px]"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-7.svg"
                    alt="Icon"
                    className="box-border caret-transparent inline-block h-[27px] outline-[3px] align-baseline w-[27px] md:h-7 md:w-7"
                  />
                  <span className="box-border caret-transparent outline-[3px]">
                    {props.clearText}
                  </span>
                </div>
              </div>
              <button
                aria-label={props.searchButtonAriaLabel}
                className="appearance-none text-xs font-extrabold items-center bg-blue-700 caret-transparent hidden h-12 justify-center tracking-[2px] leading-[13.8px] outline-[3px] text-center uppercase -mr-px px-2 py-4 rounded-r-[10px] font-area_inktrap md:text-[15px] md:leading-[17.25px]"
              >
                <img
                  src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-8.svg"
                  alt="Icon"
                  className="text-xs box-border caret-transparent inline-block h-[27px] leading-[13.8px] outline-[3px] align-baseline w-[27px] mx-2 md:text-[15px] md:h-7 md:leading-[17.25px] md:w-7"
                />
                <span className="text-xs box-border caret-transparent leading-[13.8px] outline-[3px] mx-2 md:text-[15px] md:leading-[17.25px]">
                  {props.searchButtonText}
                </span>
              </button>
              <button
                aria-label={props.closeSearchAriaLabel}
                className="appearance-none text-xs font-extrabold items-center bg-transparent caret-transparent hidden justify-center tracking-[2px] leading-[13.8px] outline-[3px] text-center uppercase border p-1 rounded-[10px] border-white font-area_inktrap md:text-[15px] md:leading-[17.25px]"
              >
                <img
                  src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-7.svg"
                  alt="Icon"
                  className="text-xs box-border caret-transparent inline-block h-[27px] leading-[13.8px] outline-[3px] align-baseline w-[27px] md:text-[15px] md:h-7 md:leading-[17.25px] md:w-7"
                />
              </button>
            </div>
            <div className="box-border caret-transparent hidden outline-[3px]">
              <div className="box-border caret-transparent outline-[3px] w-full">
                <div className="box-border caret-transparent outline-[3px]">
                  <div className="box-border caret-transparent outline-[3px]">
                    {props.popularText}
                  </div>
                  <ul className="box-border caret-transparent list-none outline-[3px] pl-0"></ul>
                </div>
                <div className="box-border caret-transparent outline-[3px]"></div>
              </div>
              <div className="relative box-border caret-transparent inline-block h-20 outline-[3px] w-20">
                <div className="absolute border-t-stone-300 box-border caret-transparent h-16 outline-[3px] w-16 m-2 rounded-[50%] border-b-transparent border-x-transparent border-8 border-solid"></div>
                <div className="absolute border-t-stone-300 box-border caret-transparent h-16 outline-[3px] w-16 m-2 rounded-[50%] border-b-transparent border-x-transparent border-8 border-solid"></div>
                <div className="absolute border-t-stone-300 box-border caret-transparent h-16 outline-[3px] w-16 m-2 rounded-[50%] border-b-transparent border-x-transparent border-8 border-solid"></div>
                <div className="absolute border-t-stone-300 box-border caret-transparent h-16 outline-[3px] w-16 m-2 rounded-[50%] border-b-transparent border-x-transparent border-8 border-solid"></div>
              </div>
              <div className="box-border caret-transparent outline-[3px]"></div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <ul className="box-border caret-transparent flex list-none min-h-[auto] min-w-[auto] outline-[3px] pl-0">
      <li className="relative box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] mr-0 md:mr-1">
        <a
          href={props.accountHref}
          className="items-center box-border caret-transparent flex flex-col outline-[3px]"
        >
          <img
            src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-9.svg"
            alt="Icon"
            className="box-border caret-transparent h-[27px] outline-[3px] align-baseline w-[27px] md:h-7 md:w-7"
          />
        </a>
      </li>
      <li className="relative box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] ml-3">
        <a
          href={props.cartHref}
          className="items-center box-border caret-transparent flex flex-col outline-[3px]"
        >
          <img
            src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-10.svg"
            alt="Icon"
            className="box-border caret-transparent h-[27px] outline-[3px] align-baseline w-[27px] md:h-7 md:w-7"
          />
        </a>
      </li>
    </ul>
  );
};
