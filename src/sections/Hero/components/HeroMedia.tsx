export const HeroMedia = () => {
  return (
    <div className="box-border caret-transparent outline-[3px] w-full">
      <picture className="relative box-border caret-transparent block h-full outline-[3px] w-full md:hidden">
        <img
          src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/79.png"
          alt=""
          sizes="100vw"
          className="aspect-[auto_1500_/_2200] box-border caret-transparent block h-[700px] object-cover outline-[3px] align-baseline w-full md:hidden md:h-[900px]"
        />
      </picture>
      <picture className="relative box-border caret-transparent hidden h-full outline-[3px] w-full md:block">
        <img
          src="https://c.animaapp.com/mqxqjzxdTuSDWm/assets/84.png"
          alt=""
          sizes="100vw"
          className="aspect-[auto_4500_/_2000] box-border caret-transparent hidden h-[700px] object-cover outline-[3px] align-baseline w-full md:block md:h-[900px]"
        />
      </picture>
    </div>
  );
};
