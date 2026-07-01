export const NewsletterSignup = () => {
  return (
    <div className="box-border caret-transparent basis-[31%] grow min-h-[auto] min-w-[auto] outline-[3px] py-4 border-t-white/20 border-b-white border-x-white border-t md:basis-3/12 md:py-6 md:border-t-white md:border-t-0">
      <section className="items-start box-border caret-transparent flex basis-full flex-col justify-center outline-[3px]">
        <div className="text-[15.4px] font-extrabold box-border caret-transparent justify-start tracking-[0.5px] leading-[18.48px] min-h-[auto] min-w-[auto] outline-[3px] text-center uppercase py-5 font-area_inktrap md:text-[17.5px] md:leading-[21px] md:text-left">
          Håll dig uppdaterad
        </div>
        <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] mb-4 py-2">
          <p className="box-border caret-transparent outline-[3px]">
            Få tidig tillgång till nya produkter, samarbeten och exklusiva
            erbjudanden.
          </p>
        </div>
        <form className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] w-full">
          <input
            type="hidden"
            name="form_type"
            value="customer"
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
            name="contact[tags]"
            value="newsletter"
            className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
          />
          <div className="box-border caret-transparent flex flex-col max-w-[600px] outline-[3px] md:flex-row">
            <input
              type="email"
              name="contact[email]"
              value=""
              placeholder="Din e-postadress"
              className="relative text-black text-base box-border caret-transparent block h-12 leading-6 min-h-[auto] min-w-[auto] text-left w-full border-neutral-900 mb-4 px-3 py-2 rounded-[14px] border-b border-l border-r border-t border-solid md:text-sm md:leading-[21px] md:rounded-r-none md:rounded-l-[10px] md:border-r-0"
            />
            <button
              type="submit"
              name="commit"
              aria-label="aria-label=Prenumerera"
              className="appearance-none text-xs font-extrabold items-center bg-blue-700 caret-transparent flex h-12 justify-center tracking-[2px] leading-[13.8px] min-h-[auto] min-w-[auto] outline-[3px] text-center uppercase text-nowrap w-full border mb-4 mx-auto p-4 rounded-[10px] border-transparent font-area_inktrap md:text-[15px] md:leading-[17.25px] md:w-auto md:rounded-l-none"
            >
              <span className="text-xs box-border caret-transparent block leading-[13.8px] min-h-[auto] min-w-[auto] outline-[3px] text-nowrap md:text-[15px] md:leading-[17.25px]">
                Prenumerera
              </span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
