export const CartDrawer = () => {
  return (
    <div className="box-border caret-transparent outline-[3px]">
      <div className="fixed bg-white box-border caret-transparent flex flex-col h-full max-w-[500px] outline-[3px] translate-x-[100.0%] w-full z-50 right-0 top-0">
        <div
          role="dialog"
          aria-label="Din varukorg"
          className="box-border caret-transparent flex flex-col h-full min-h-[auto] min-w-[auto] outline-[3px]"
        >
          <header className="items-center border-l-neutral-900 border-r-neutral-900 border-t-neutral-900 box-border caret-transparent flex justify-between min-h-[auto] min-w-[auto] outline-[3px] p-4 border-b md:px-6">
            <div className="text-[16.1px] font-extrabold box-border caret-transparent tracking-[0.5px] leading-[17.71px] min-h-[auto] min-w-[auto] outline-[3px] uppercase font-area_inktrap md:text-[17.5px] md:leading-[19.25px]">
              Din varukorg
            </div>
            <a
              role="button"
              aria-label="Stäng"
              href="#"
              className="relative items-center box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px] after:accent-auto after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-sm after:not-italic after:normal-nums after:font-medium after:tracking-[normal] after:leading-[21px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-area_normal"
            >
              <img
                src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-32.svg"
                alt="Icon"
                className="relative items-center box-border caret-transparent flex h-6 outline-[3px] align-baseline w-6 md:h-7 md:w-7"
              />
            </a>
          </header>
          <div className="box-border caret-transparent flex flex-col grow-[100] min-h-[auto] min-w-[auto] outline-[3px] overscroll-x-contain overscroll-y-contain overflow-auto px-4 md:overscroll-x-auto md:overscroll-y-auto md:px-6">
            <div className="box-border caret-transparent flex h-full min-h-[auto] min-w-[auto] outline-[3px]">
              <form className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] w-full">
                <div className="box-border caret-transparent flex h-full outline-[3px]">
                  <div className="items-center box-border caret-transparent flex flex-col flex-wrap justify-center min-h-[auto] min-w-[auto] outline-[3px] w-full mt-6 mb-10">
                    <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px]">
                      <img
                        src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-33.svg"
                        alt="Icon"
                        className="box-border caret-transparent inline-block h-10 outline-[3px] align-baseline w-10"
                      />
                    </div>
                    <p className="text-[16.1px] font-extrabold box-border caret-transparent tracking-[0.5px] leading-[17.71px] min-h-[auto] min-w-[auto] outline-[3px] uppercase font-area_inktrap md:text-[17.5px] md:leading-[19.25px]">
                      Din varukorg är tom
                    </p>
                    <a
                      href="/sv-se"
                      className="text-white text-xs font-extrabold items-center bg-blue-700 box-border caret-transparent flex justify-center tracking-[2px] leading-[18px] min-h-[auto] min-w-[auto] outline-[3px] text-center uppercase border my-4 px-6 py-4 rounded-[10px] border-solid border-transparent font-area_inktrap md:text-[15px] md:leading-[22.5px]"
                    >
                      Fortsätt shoppa
                    </a>
                    <div className="items-center border-b-neutral-900 border-l-neutral-900 border-r-neutral-900 box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] outline-[3px] w-full mt-10 pt-10 border-t">
                      <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] font-area_inktrap">
                        Har du ett konto?
                      </span>
                      <p className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px]">
                        <a
                          href="https://trybiteable.com/customer_authentication/redirect?locale=sv&region_country=SE"
                          className="box-border caret-transparent outline-[3px] underline"
                        >
                          Logga in
                        </a>
                        för att betala snabbare.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  role="alert"
                  className="box-border caret-transparent outline-[3px]"
                ></div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
