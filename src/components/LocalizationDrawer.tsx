export const LocalizationDrawer = () => {
  return (
    <div className="fixed bg-white box-border caret-transparent block flex-col h-full max-w-[500px] outline-[3px] translate-x-[100.0%] w-full z-[120] right-0 top-0">
      <div className="box-border caret-transparent flex flex-col h-full outline-[3px]">
        <header className="items-center border-l-neutral-900 border-r-neutral-900 border-t-neutral-900 box-border caret-transparent flex justify-between min-h-[auto] min-w-[auto] outline-[3px] px-8 py-4 border-b">
          <div className="text-[16.1px] font-extrabold box-border caret-transparent tracking-[0.5px] leading-[17.71px] min-h-[auto] min-w-[auto] outline-[3px] uppercase font-area_inktrap md:text-[17.5px] md:leading-[19.25px]">
            Lokaliseringsalternativ
          </div>
          <a
            role="button"
            aria-label="Stäng"
            href="#"
            className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]"
          >
            <img
              src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-32.svg"
              alt="Icon"
              className="relative items-center box-border caret-transparent flex h-6 outline-[3px] align-baseline w-6 md:h-7 md:w-7"
            />
          </a>
        </header>
        <div className="relative box-border caret-transparent grow-[100] min-h-[auto] min-w-[auto] outline-[3px] overflow-auto pt-4 px-8 after:accent-auto after:bg-[linear-gradient(rgba(0,0,0,0),rgb(255,255,255))] after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-sm after:not-italic after:normal-nums after:font-medium after:h-10 after:tracking-[normal] after:leading-[21px] after:list-outside after:list-disc after:outline-[3px] after:pointer-events-auto after:fixed after:text-start after:no-underline after:indent-[0px] after:normal-case after:visible after:w-[calc(100%_-_24px)] after:border-separate after:left-0 after:bottom-0 after:font-area_normal">
          <nav className="border-l-neutral-900 border-r-neutral-900 border-t-neutral-900 box-border caret-transparent outline-[3px] border-b">
            <ul className="box-border caret-transparent gap-x-2 flex list-none outline-[3px] gap-y-2 pl-0">
              <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px]">
                <a
                  href="#"
                  className="box-border caret-transparent inline-flex outline-[3px] border-neutral-900 p-2 border-b-2"
                >
                  Land/region
                </a>
              </li>
              <li className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px]">
                <a
                  href="#"
                  className="border-l-neutral-900 border-r-neutral-900 border-t-neutral-900 box-border caret-transparent inline-flex outline-[3px] p-2 border-b-transparent border-b-2"
                >
                  Språk
                </a>
              </li>
            </ul>
          </nav>
          <div className="box-border caret-transparent outline-[3px] py-6">
            <div className="box-border caret-transparent outline-[3px]">
              <div className="box-border caret-transparent outline-[3px] pb-6">
                <div className="items-center box-border caret-transparent gap-x-3 inline-flex outline-[3px] gap-y-3">
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/se.svg"
                    alt="Sverige"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Sverige
                  </span>
                  |
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    SEK kr
                  </span>
                </div>
                <p className="text-neutral-500 text-xs box-border caret-transparent leading-[18px] outline-[3px]">
                  Du skickar för närvarande till Sverige och din beställning
                  kommer att debiteras i SEK kr.
                </p>
              </div>
              <div className="relative box-border caret-transparent flex outline-[3px] mb-6">
                <span className="items-center box-border caret-transparent flex shrink-0 justify-end min-h-[auto] min-w-[auto] opacity-70 outline-[3px] w-11 -mr-11">
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-34.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-6 outline-[3px] align-baseline w-6 md:h-7 md:w-7"
                  />
                </span>
                <input
                  type="text"
                  placeholder="Sök plats..."
                  aria-label="Sök plats"
                  className="relative text-black bg-transparent box-border caret-transparent block min-h-[auto] min-w-[auto] w-full border pl-[55px] pr-3.5 py-[10.5px] rounded-[10px] border-solid border-black"
                />
              </div>
            </div>
            <ul className="box-border caret-transparent list-none outline-[3px] pl-0">
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/be.svg"
                    alt="Belgien"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Belgien
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/dk.svg"
                    alt="Danmark"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Danmark
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    DKK kr.
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/fi.svg"
                    alt="Finland"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Finland
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/fr.svg"
                    alt="Frankrike"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Frankrike
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/ie.svg"
                    alt="Irland"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Irland
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/it.svg"
                    alt="Italien"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Italien
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/nl.svg"
                    alt="Nederländerna"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Nederländerna
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/no.svg"
                    alt="Norge"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Norge
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    NOK kr
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/at.svg"
                    alt="Österrike"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Österrike
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/pl.svg"
                    alt="Polen"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Polen
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/pt.svg"
                    alt="Portugal"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Portugal
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/ch.svg"
                    alt="Schweiz"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Schweiz
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    CHF CHF
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/es.svg"
                    alt="Spanien"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Spanien
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/gb.svg"
                    alt="Storbritannien"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Storbritannien
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    GBP £
                  </span>
                </a>
              </li>
              <li className="box-border caret-transparent outline-[3px]">
                <a
                  href="#"
                  className="items-center box-border caret-transparent gap-x-3 flex justify-between outline-[3px] gap-y-3 py-1.5"
                >
                  <img
                    src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/de.svg"
                    alt="Tyskland"
                    className="aspect-[auto_24_/_18] shadow-[rgb(0,0,0)_0px_0px_0px_1px] box-border caret-transparent h-[18px] min-h-[auto] min-w-[auto] object-cover outline-[3px] align-baseline w-6 rounded-[3px]"
                  />
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] mr-auto">
                    Tyskland
                  </span>
                  <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
                    EUR €
                  </span>
                </a>
              </li>
            </ul>
          </div>
          <div className="box-border caret-transparent hidden outline-[3px] py-6">
            <div className="box-border caret-transparent outline-[3px]">
              <form className="box-border caret-transparent outline-[3px]">
                <input
                  type="hidden"
                  name="form_type"
                  value="localization"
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
                  name="_method"
                  value="put"
                  className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
                />
                <input
                  type="hidden"
                  name="return_to"
                  value="/sv-se"
                  className="relative appearance-none text-black bg-transparent box-border caret-transparent hidden px-3.5 py-[10.5px]"
                />
                <div className="box-border caret-transparent outline-[3px]">
                  <ul className="box-border caret-transparent list-none outline-[3px] pl-0">
                    <li className="relative box-border caret-transparent flex outline-[3px]">
                      <label className="items-center bg-neutral-900/10 box-border caret-transparent flex justify-between outline-[3px] text-wrap w-full mb-2 p-4 rounded-[10px] md:text-nowrap md:py-2 after:accent-auto after:box-border after:caret-transparent after:text-neutral-900 after:block after:text-sm after:not-italic after:normal-nums after:font-medium after:h-[5px] after:tracking-[normal] after:leading-[21px] after:list-outside after:list-none after:outline-[3px] after:pointer-events-auto after:text-start after:no-underline after:indent-[0px] after:normal-case after:text-wrap after:visible after:w-2.5 after:border-neutral-900 after:ml-6 after:-mt-1 after:border-b after:border-separate after:border-l after:border-solid after:font-area_normal after:md:text-nowrap">
                        Svenska
                      </label>
                    </li>
                    <li className="relative box-border caret-transparent flex outline-[3px]">
                      <label className="items-center box-border caret-transparent flex justify-between outline-[3px] text-wrap w-full mb-2 p-4 rounded-[10px] md:text-nowrap md:py-2">
                        English
                      </label>
                    </li>
                  </ul>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
