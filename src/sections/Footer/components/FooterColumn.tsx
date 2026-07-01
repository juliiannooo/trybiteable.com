export type FooterColumnLink = {
  href: string;
  label: string;
  itemClassName: string;
};

export type FooterColumnProps = {
  className: string;
  title: string;
  links: FooterColumnLink[];
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <div
      className={`box-border caret-transparent basis-[15%] grow min-h-[auto] min-w-[auto] outline-[3px] py-4 md:py-6 ${props.className}`}
    >
      <div className="box-border caret-transparent block outline-[3px]">
        <div
          role="button"
          className="text-[15.4px] font-extrabold items-center box-border caret-transparent flex justify-between tracking-[0.5px] leading-[18.48px] outline-[3px] uppercase py-5 font-area_inktrap md:text-[17.5px] md:leading-[21px]"
        >
          <div className="text-[15.4px] box-border caret-transparent leading-[18.48px] min-h-[auto] min-w-[auto] outline-[3px] md:text-[17.5px] md:leading-[21px]">
            {props.title}
          </div>
          <div className="text-[15.4px] items-center box-border caret-transparent flex justify-center leading-[18.48px] min-h-[auto] min-w-[auto] opacity-100 outline-[3px] md:text-[17.5px] md:leading-[21px] md:opacity-0">
            <img
              src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/icon-16.svg"
              alt="Icon"
              className="text-[15.4px] box-border caret-transparent h-5 leading-[18.48px] outline-[3px] align-baseline w-5 md:text-[17.5px] md:leading-[21px]"
            />
          </div>
        </div>
        <div className="box-border caret-transparent grid grid-rows-[0fr] max-h-none outline-[3px] overflow-hidden md:grid-rows-[1fr] md:max-h-[2000px]">
          <ul className="box-border caret-transparent list-none min-h-[auto] min-w-[auto] outline-[3px] overflow-hidden pl-0">
            {props.links.map((link) => (
              <li
                key={`${link.href}-${link.label}`}
                className={link.itemClassName}
              >
                <a
                  href={link.href}
                  className="box-border caret-transparent inline-block outline-[3px] py-2 md:inline md:py-0"
                >
                  <span className="bg-[linear-gradient(rgb(255,255,255),rgb(255,255,255))] bg-no-repeat bg-size-[0%_1px] box-border caret-transparent outline-[3px] bg-[position:left_100%]">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
