export const ProductOverlay = () => {
  return (
    <div className="relative box-border caret-transparent outline-[3px]">
      <div className="fixed bg-white box-border caret-transparent flex flex-col h-full max-w-[500px] outline-[3px] translate-x-[100.0%] w-full z-[100] right-0 top-0">
        <nav className="fixed box-border caret-transparent flex justify-end max-w-[500px] outline-[3px] w-full z-[101] p-4 right-0 top-0">
          <div
            role="button"
            aria-label="Stäng"
            className="items-center box-border caret-transparent flex justify-center min-h-[auto] min-w-[auto] outline-[3px]"
          >
            <img
              src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-13.svg"
              alt="Icon"
              className="box-border caret-transparent h-6 outline-[3px] align-baseline w-6 md:h-7 md:w-7"
            />
          </div>
        </nav>
        <div className="fixed box-border caret-transparent flex flex-col h-full max-w-[500px] outline-[3px] w-full z-[100] overflow-auto pt-14 pb-[74px] px-8 right-0 top-auto md:px-[60px] md:top-0">
          <div className="absolute box-border caret-transparent flex h-3/6 justify-center outline-[3px] translate-x-[-50.0%] translate-y-[-50.0%] w-6/12 left-2/4 top-2/4">
            <div className="relative box-border caret-transparent h-20 min-h-[auto] min-w-[auto] outline-[3px] w-20">
              <div className="absolute border-t-stone-300 box-border caret-transparent h-16 outline-[3px] w-16 m-2 rounded-[50%] border-b-transparent border-x-transparent border-8 border-solid"></div>
              <div className="absolute border-t-stone-300 box-border caret-transparent h-16 outline-[3px] w-16 m-2 rounded-[50%] border-b-transparent border-x-transparent border-8 border-solid"></div>
              <div className="absolute border-t-stone-300 box-border caret-transparent h-16 outline-[3px] w-16 m-2 rounded-[50%] border-b-transparent border-x-transparent border-8 border-solid"></div>
              <div className="absolute border-t-stone-300 box-border caret-transparent h-16 outline-[3px] w-16 m-2 rounded-[50%] border-b-transparent border-x-transparent border-8 border-solid"></div>
            </div>
          </div>
          <div className="box-border caret-transparent hidden outline-[3px] my-4">
            <a
              href="#"
              className="items-center box-border caret-transparent gap-x-2 flex justify-items-center outline-[3px] gap-y-2 underline underline-offset-4"
            >
              Visa alla detaljer
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
