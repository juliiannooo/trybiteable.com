export type DividerProps = {
  containerVariant: string;
  ruleVariant: string;
};

export const Divider = (props: DividerProps) => {
  return (
    <section className="bg-transparent box-border caret-transparent clear-both outline-[3px]">
      <div
        className={`box-border caret-transparent outline-[3px] mx-auto ${props.containerVariant}`}
      >
        <hr
          className={`caret-transparent h-px outline-[3px] w-full overflow-visible ${props.ruleVariant}`}
        />
      </div>
    </section>
  );
};
