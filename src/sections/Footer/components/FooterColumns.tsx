import { FooterColumn } from "@/sections/Footer/components/FooterColumn";
import { NewsletterSignup } from "@/sections/Footer/components/NewsletterSignup";

export const FooterColumns = () => {
  return (
    <div className="box-border caret-transparent gap-x-[normal] flex flex-col max-w-[1600px] outline-[3px] gap-y-[normal] mx-auto my-4 px-4 md:gap-x-8 md:flex-row md:gap-y-8 md:my-6 md:px-8">
      <FooterColumn
        className=""
        title="SHOP"
        links={[
          {
            href: "/sv-se/products/creatine-monohydrate-gummies",
            label: "Köp Creatine Gummies →",
            itemClassName:
              "box-border caret-transparent outline-[3px] mt-0 mb-4 md:my-2",
          },
        ]}
      />
      <FooterColumn
        className="border-t-white/20 border-b-white border-x-white border-t md:border-t-white md:border-t-0"
        title="SUPPORT"
        links={[
          {
            href: "/sv-se/pages/faqs",
            label: "FAQs",
            itemClassName:
              "box-border caret-transparent outline-[3px] my-0 md:my-2",
          },
          {
            href: "/sv-se/pages/shipping-delivery",
            label: "Frakt och leverans",
            itemClassName:
              "box-border caret-transparent outline-[3px] my-0 md:my-2",
          },
          {
            href: "/sv-se/pages/money-back-guarantee",
            label: "Pengarna tillbaka-garanti",
            itemClassName:
              "box-border caret-transparent outline-[3px] my-0 md:my-2",
          },
          {
            href: "/sv-se/pages/returns",
            label: "Returer",
            itemClassName:
              "box-border caret-transparent outline-[3px] my-0 md:my-2",
          },
          {
            href: "/sv-se/pages/contact",
            label: "Kontakta oss",
            itemClassName:
              "box-border caret-transparent outline-[3px] mt-0 mb-4 md:my-2",
          },
        ]}
      />
      <FooterColumn
        className="box-border caret-transparent basis-[15%] grow min-h-[auto] min-w-[auto] outline-[3px] py-4 border-t-white/20 border-b-white border-x-white border-t md:py-6 md:border-t-white md:border-t-0"
        title="INFORMATION"
        links={[
          {
            href: "/sv-se/policies/terms-of-service",
            label: "Allmänna villkor",
            itemClassName:
              "box-border caret-transparent outline-[3px] my-0 md:my-2",
          },
          {
            href: "/sv-se/pages/privacy-policy",
            label: "Integritetspolicy",
            itemClassName:
              "box-border caret-transparent outline-[3px] mt-0 mb-4 md:my-2",
          },
        ]}
      />
      <FooterColumn
        className="box-border caret-transparent basis-[15%] grow min-h-[auto] min-w-[auto] outline-[3px] py-4 border-t-white/20 border-b-white border-x-white border-t md:py-6 md:border-t-white md:border-t-0"
        title="Om oss"
        links={[
          {
            href: "/sv-se/pages/our-story",
            label: "Vår story",
            itemClassName:
              "box-border caret-transparent outline-[3px] my-0 md:my-2",
          },
          {
            href: "/sv-se/pages/why-biteable",
            label: "Varför Biteable",
            itemClassName:
              "box-border caret-transparent outline-[3px] my-0 md:my-2",
          },
          {
            href: "/sv-se/pages/partnerships",
            label: "Samarbeten",
            itemClassName:
              "box-border caret-transparent outline-[3px] my-0 md:my-2",
          },
          {
            href: "/sv-se/pages/retail-partnerships",
            label: "Bli återförsäljare",
            itemClassName:
              "box-border caret-transparent outline-[3px] mt-0 mb-4 md:my-2",
          },
        ]}
      />
      <NewsletterSignup />
    </div>
  );
};
