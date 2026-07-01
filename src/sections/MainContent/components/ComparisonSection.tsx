import { ComparisonIntro } from "@/sections/MainContent/components/ComparisonIntro";
import { ComparisonTable } from "@/sections/MainContent/components/ComparisonTable";

export const ComparisonSection = () => {
  return (
    <div className="bg-transparent box-border caret-transparent outline-[3px]">
      <div className="relative bg-white bg-[radial-gradient(rgb(125,189,251)_7%,rgb(125,189,251)_94%)] box-border caret-transparent outline-[3px] overflow-hidden">
        <div className="relative box-border caret-transparent max-w-[1400px] outline-[3px] z-[1] mx-auto px-[15px] py-[27px] md:px-[50px] md:py-9">
          <div className="box-border caret-transparent gap-x-11 grid [grid-template-areas:'content''table'] grid-cols-[1fr] outline-[3px] gap-y-11 md:gap-x-9 md:[grid-template-areas:'table_content'] md:grid-cols-[60%_1fr] md:gap-y-9">
            <ComparisonIntro />
            <ComparisonTable />
          </div>
        </div>
      </div>
    </div>
  );
};
