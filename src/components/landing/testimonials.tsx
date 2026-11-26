import * as A from "@/lib/assets";

const quotes = [
  { text: "I'm a freelancer and Estelle premium plan has motivated me to build my personal brand, through their 1-1 hands-on mentorship.", name: "Chinonyerem" },
  { text: "I'm a freelancer and Estelle premium plan has motivated me to build my personal brand, through their 1-1 hands-on mentorship.", name: "Chinonyerem" },
];

/** Figma 174:309–319: two 780px cards, the second bleeding off the right edge. */
export function Testimonials() {
  return (
    <section className="overflow-hidden bg-[#faf8fd] pt-20 lg:pt-[67px]">
      <h2 className="text-center text-[32px] font-semibold text-brand sm:text-[44.629px] lg:-translate-x-[2px]" data-reveal>
        TESTIMONIAL
      </h2>
      <div className="mx-auto max-w-[1440px]">
        <div
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mt-[41px] lg:gap-[33px] lg:overflow-visible lg:pl-[47px]"
          data-lenis-prevent-touch
        >
          {quotes.map((q, i) => (
            <figure
              key={i}
              className="relative flex w-[88vw] max-w-[780px] shrink-0 snap-start flex-col justify-between rounded-[28px] bg-white px-6 py-8 lg:h-[359px] lg:w-[780px] lg:px-[37px] lg:pt-[47px] lg:pb-[52px]"
              data-reveal-item
            >
              <blockquote className="max-w-[680px] text-lg text-black sm:text-[28.186px]">{q.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-[14.828px]">
                <img src={A.imgEllipse143} alt="" width={96.536} height={96.536} className="size-16 sm:size-[96.536px]" />
                <span className="text-lg font-medium text-plum sm:text-[28.186px]">{q.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
