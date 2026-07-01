export const MobileOverlay = () => {
  return (
    <div className="fixed bg-white box-border caret-transparent hidden flex-col h-[1000px] outline-[3px] w-screen z-[999] left-0 top-0">
      <nav className="box-border caret-transparent flex justify-end outline-[3px] w-full z-[2]">
        <div
          role="button"
          aria-label="Stäng"
          className="items-center bg-white caret-transparent flex h-6 justify-center outline-[3px] w-6 m-2 p-2 rounded-[10px] md:h-7 md:w-7"
        >
          <img
            src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-35.svg"
            alt="Icon"
            className="relative text-black items-center caret-transparent flex h-6 outline-[3px] align-baseline w-6 md:h-7 md:w-7"
          />
        </div>
      </nav>
      <div className="items-center box-border caret-transparent gap-x-8 flex flex-col justify-center outline-[3px] gap-y-8 z-[1] px-5">
        <button
          role="button"
          aria-label="Tillbaka"
          className="appearance-none text-white text-xs font-extrabold items-center bg-transparent caret-transparent block justify-center tracking-[2px] leading-[13.8px] outline-[3px] text-center uppercase underline-offset-[6px] border mt-1 pt-0 px-0 border-transparent font-area_inktrap md:text-[15px] md:leading-[17.25px]"
        >
          <span className="relative text-xs box-border caret-transparent leading-[13.8px] outline-[3px] underline-offset-[6px] md:text-[15px] md:leading-[17.25px] before:accent-auto before:bg-white before:box-border before:caret-transparent before:text-white before:block before:text-xs before:not-italic before:normal-nums before:font-extrabold before:h-px before:tracking-[2px] before:leading-[13.8px] before:list-outside before:list-disc before:outline-[3px] before:pointer-events-auto before:absolute before:text-center before:no-underline before:indent-[0px] before:uppercase before:underline-offset-[6px] before:origin-[100%_50%] before:visible before:w-full before:border-separate before:left-0 before:-bottom-1 before:font-area_inktrap before:md:text-[15px] before:md:leading-[17.25px] after:accent-auto after:bg-white after:box-border after:caret-transparent after:text-white after:block after:text-xs after:not-italic after:normal-nums after:font-extrabold after:h-px after:tracking-[2px] after:leading-[13.8px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:absolute after:text-center after:no-underline after:indent-[0px] after:uppercase after:underline-offset-[6px] after:origin-[0%_50%] after:visible after:w-full after:border-separate after:left-0 after:-bottom-1 after:font-area_inktrap after:md:text-[15px] after:md:leading-[17.25px]">
            Tillbaka
          </span>
        </button>
      </div>
    </div>
  );
};
