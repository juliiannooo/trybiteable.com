export const MobileSwipeHint = () => {
  return (
    <section className="bg-transparent box-border caret-transparent clear-both block outline-[3px] md:hidden">
      <div className="bg-[radial-gradient(rgb(125,189,251)_13%,rgb(125,189,251)_86%)] box-border caret-transparent opacity-100 outline-[3px] text-center mx-auto md:opacity-[0.01]">
        <div className="box-border caret-transparent max-w-[1600px] outline-[3px] mx-auto px-4 md:px-8">
          <div className="relative box-border caret-transparent outline-[3px] overflow-hidden rounded-[14px]">
            <div className="box-border caret-transparent outline-[3px] w-full"></div>
            <div className="relative items-center bg-transparent box-border caret-transparent flex justify-center outline-[3px] z-[5] p-4 inset-0 md:px-20 md:py-8">
              <div className="text-black items-center box-border caret-transparent flex flex-col justify-center min-h-[auto] min-w-[auto] outline-[3px] w-full md:min-h-0 md:min-w-0">
                <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] mb-3 md:min-h-0 md:min-w-0">
                  <p className="box-border caret-transparent outline-[3px]">
                    Svep för att jämföra →
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
