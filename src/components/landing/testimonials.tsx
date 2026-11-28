import Image from "next/image";

export function Testimonials() {
  return (
    <section className="bg-[#faf8fd] px-5 py-20 sm:px-8 lg:py-28" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-[1200px]">
        <div data-reveal>
          <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">Learner stories</p>
          <h2 id="testimonials-heading" className="mt-4 font-serif text-3xl leading-tight font-bold text-plum sm:text-5xl">Their stories, in their words.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <figure className="rounded-[24px] border border-[#e5dced] bg-white p-5 shadow-[0_12px_40px_rgba(52,30,76,0.06)] sm:p-8" data-reveal-item>
            <figcaption className="flex items-center gap-4 rounded-2xl border border-plum/10 bg-[#faf8fd] p-4">
              <Image src="/assets/testimonial-gift.jpeg" alt="Gift Chukwuma" width={72} height={72} className="size-[72px] shrink-0 rounded-full object-cover object-[center_38%]" />
              <div><p className="text-lg font-bold text-plum">Gift Chukwuma</p><p className="mt-1 text-sm leading-relaxed text-plum/65">Digital Marketer · Ex Mainstack (Nigeria)</p></div>
            </figcaption>
            <p className="mt-7 text-xs font-bold tracking-[0.14em] text-brand uppercase">Personal brand growth</p>
            <blockquote className="mt-4 text-base leading-[1.8] text-plum/85 sm:text-lg">“I joined Estelle Mentorship &amp; took the courses. In less than 30 days, my LinkedIn personal brand had a 25% increase in followers, 307.83% increase in impressions &amp; engagement, booked 5 clients for social media strategy consultation, speaking invitation, a full time job offer even without applying and other opportunities.”</blockquote>
          </figure>
          <figure className="rounded-[24px] border border-[#e5dced] bg-white p-5 shadow-[0_12px_40px_rgba(52,30,76,0.06)] sm:p-8" data-reveal-item>
            <figcaption className="flex items-center gap-4 rounded-2xl border border-plum/10 bg-[#faf8fd] p-4">
              <Image src="/assets/testimonial-komal.jpeg" alt="Komal Vivek" width={72} height={72} className="size-[72px] shrink-0 rounded-full object-cover object-[center_38%]" />
              <div><p className="text-lg font-bold text-plum">Komal Vivek</p><p className="mt-1 text-sm leading-relaxed text-plum/65">Content Writer (India)</p></div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
