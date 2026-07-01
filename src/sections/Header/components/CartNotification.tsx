export const CartNotification = () => {
  return (
    <div className="box-border caret-transparent outline-[3px]">
      <div className="box-border caret-transparent outline-[3px]">
        <div
          aria-label="Artikeln har lagts till i varukorgen"
          role="dialog"
          className="box-border caret-transparent hidden outline-[3px]"
        >
          <div className="box-border caret-transparent outline-[3px]">
            <p className="box-border caret-transparent outline-[3px]">
              <img
                src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-11.svg"
                alt="Icon"
                className="box-border caret-transparent inline h-3 outline-[3px] align-baseline w-4"
              />
              Artikeln har lagts till i varukorgen
            </p>
            <button
              type="button"
              aria-label="Stäng"
              className="text-white text-xs font-extrabold items-center bg-blue-700 caret-transparent inline-flex justify-center tracking-[2px] leading-[13.8px] outline-[3px] text-center uppercase border px-6 py-4 rounded-[10px] border-white font-area_inktrap md:text-[15px] md:leading-[17.25px]"
            >
              <img
                src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-12.svg"
                alt="Icon"
                className="text-xs box-border caret-transparent leading-[13.8px] outline-[3px] align-baseline md:text-[15px] md:leading-[17.25px]"
              />
            </button>
          </div>
          <div className="box-border caret-transparent outline-[3px]"></div>
          <div className="box-border caret-transparent outline-[3px]">
            <a
              href="/sv-se/cart"
              className="text-white text-xs font-extrabold items-center bg-blue-700 box-border caret-transparent flex justify-center tracking-[2px] leading-[18px] outline-[3px] text-center uppercase w-full border px-6 py-4 rounded-[10px] border-solid border-transparent font-area_inktrap md:text-[15px] md:leading-[22.5px]"
            ></a>
            <form className="box-border caret-transparent outline-[3px]">
              <button
                aria-label="GÅ TILL KASSAN →"
                name="checkout"
                className="appearance-none text-white text-xs font-extrabold items-center bg-blue-700 caret-transparent flex justify-center tracking-[2px] leading-[13.8px] outline-[3px] text-center uppercase w-full border px-6 py-4 rounded-[10px] border-transparent font-area_inktrap md:text-[15px] md:leading-[17.25px]"
              >
                GÅ TILL KASSAN →
              </button>
            </form>
            <button
              aria-label="Fortsätt shoppa"
              type="button"
              className="text-white text-xs font-extrabold items-center bg-blue-700 caret-transparent inline-flex justify-center tracking-[2px] leading-[13.8px] outline-[3px] text-center uppercase border px-6 py-4 rounded-[10px] border-white font-area_inktrap md:text-[15px] md:leading-[17.25px]"
            >
              Fortsätt shoppa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
