export const DesktopNavigation = () => {
  return (
    <div className="box-border caret-transparent hidden min-h-0 min-w-0 outline-[3px] mr-0 md:flex md:min-h-[auto] md:min-w-[auto] md:mr-auto">
      <a
        href="#"
        aria-label="Växla meny"
        role="button"
        className="items-center box-border caret-transparent flex min-h-0 min-w-0 outline-[3px] mr-3 md:min-h-[auto] md:min-w-[auto] md:mr-4"
      >
        <img
          src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-2.svg"
          alt="Icon"
          className="box-border caret-transparent h-[27px] outline-[3px] align-baseline w-[27px] md:h-7 md:w-7"
        />
      </a>
      <ul className="font-medium [align-items:normal] box-border caret-transparent block tracking-[normal] list-none min-h-0 min-w-0 outline-[3px] normal-case pl-0 md:font-semibold md:items-center md:flex md:tracking-[0.5px] md:min-h-[auto] md:min-w-[auto] md:uppercase">
        <li className="font-medium box-border caret-transparent tracking-[normal] min-h-0 min-w-0 outline-[3px] normal-case md:font-semibold md:tracking-[0.5px] md:min-h-[auto] md:min-w-[auto] md:uppercase">
          <a
            href="/sv-se/products/creatine-monohydrate-gummies"
            className="font-medium box-border caret-transparent inline tracking-[normal] max-w-none outline-[3px] normal-case p-0 md:font-semibold md:block md:tracking-[0.5px] md:max-w-[156px] md:uppercase md:p-2"
          >
            <span className="font-medium box-border caret-transparent inline outline-[3px] text-clip normal-case text-wrap overflow-visible pb-0.5 md:font-bold md:block md:text-ellipsis md:uppercase md:text-nowrap md:overflow-hidden">
              Gå till produkt
            </span>
          </a>
        </li>
        <li className="font-medium box-border caret-transparent tracking-[normal] min-h-0 min-w-0 outline-[3px] normal-case md:font-semibold md:tracking-[0.5px] md:min-h-[auto] md:min-w-[auto] md:uppercase">
          <a
            href="/sv-se/pages/our-story"
            className="font-medium box-border caret-transparent inline tracking-[normal] max-w-none outline-[3px] normal-case p-0 md:font-semibold md:block md:tracking-[0.5px] md:max-w-[156px] md:uppercase md:p-2"
          >
            <span className="font-medium box-border caret-transparent inline outline-[3px] text-clip normal-case text-wrap overflow-visible pb-0.5 md:font-bold md:block md:text-ellipsis md:uppercase md:text-nowrap md:overflow-hidden">
              Vår story
            </span>
          </a>
        </li>
        <li className="font-medium box-border caret-transparent tracking-[normal] min-h-0 min-w-0 outline-[3px] normal-case md:font-semibold md:tracking-[0.5px] md:min-h-[auto] md:min-w-[auto] md:uppercase">
          <a
            href="/sv-se/pages/why-biteable"
            className="font-medium box-border caret-transparent inline tracking-[normal] max-w-none outline-[3px] normal-case p-0 md:font-semibold md:block md:tracking-[0.5px] md:max-w-[156px] md:uppercase md:p-2"
          >
            <span className="font-medium box-border caret-transparent inline outline-[3px] text-clip normal-case text-wrap overflow-visible pb-0.5 md:font-bold md:block md:text-ellipsis md:uppercase md:text-nowrap md:overflow-hidden">
              Varför Biteable
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
};
