"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion";
import * as A from "@/lib/assets";

/** Only the first question has an answer in the Figma file; the rest are shown closed, as designed. */
const faqs: { q: string; a?: string }[] = [
  {
    q: "What do I gain in building my Personal Brand?",
    a: "Building your Personal brand with Estelle will help you build a legacy brand that impacts people through our experiences and story.",
  },
  { q: "How much does a course cost?", a: "Each course costs ₦10,000, from level 1 through level 12." },
  { q: "Is there a bundle?", a: "Yes. All 12 courses cost ₦100,000 as a bundle, saving ₦20,000 compared with buying each course individually." },
  { q: "What does my Organization gain?" },
];

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-[1042px] px-4 lg:px-0">
      <h2 className="text-center font-serif text-[28px] leading-[1.2] font-bold text-brand sm:text-[40px]" data-reveal>
        Frequently asked questions (FAQ)
      </h2>
      <Accordion defaultValue={[faqs[0].q]} className="mt-10 gap-6 lg:mt-[76px] lg:gap-[40px]">
        {faqs.map((f) => (
          <AccordionItem
            key={f.q}
            value={f.q}
            disabled={!f.a}
            className="rounded-[12px] border-0 bg-white px-5 lg:px-[38px]"
            data-reveal-item
          >
            <AccordionPrimitive.Header className="flex">
              <AccordionPrimitive.Trigger className="group flex min-h-[80px] flex-1 items-center justify-between gap-4 py-[21px] text-left text-lg leading-[1.2] text-plum outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:cursor-default aria-expanded:font-medium sm:text-[28px] lg:min-h-[98px] lg:py-[23px] aria-expanded:lg:pb-[33px]">
                <span>{f.q}</span>
                <img src={A.imgMinus} alt="" className="hidden size-[32px] shrink-0 group-aria-expanded:block" />
                <img src={A.imgPlus1} alt="" className="size-[26px] shrink-0 group-aria-expanded:hidden" />
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            {f.a && (
              <AccordionContent className="pb-[21px] text-base leading-[1.2] text-plum sm:text-[24px] lg:max-w-[927px] lg:pb-[50px]">
                {f.a}
              </AccordionContent>
            )}
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
