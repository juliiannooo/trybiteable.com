export const ProductCta = () => {
  return (
    <section className="bg-transparent box-border caret-transparent clear-both outline-[3px]">
      <div className="bg-sky-300 box-border caret-transparent outline-[3px]">
        <div className="box-border caret-transparent flex justify-center max-w-[1600px] outline-[3px] mx-auto px-4 md:px-8">
          <a
            href="/sv-se/products/creatine-monohydrate-gummies"
            className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]"
          >
            <button
              aria-label="GÅ TILL PRODUKT →"
              type="submit"
              name="commit"
              className="appearance-none text-white text-xs font-extrabold items-center bg-blue-700 caret-transparent inline-flex justify-center tracking-[2px] leading-[13.8px] outline-[3px] text-center uppercase w-full border my-4 px-6 py-4 rounded-[10px] border-transparent font-area_inktrap md:text-[15px] md:leading-[17.25px] md:w-auto"
            >
              <span className="text-xs box-border caret-transparent block leading-[13.8px] min-h-[auto] min-w-[auto] outline-[3px] md:text-[15px] md:leading-[17.25px]">
                GÅ TILL PRODUKT →
              </span>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};
