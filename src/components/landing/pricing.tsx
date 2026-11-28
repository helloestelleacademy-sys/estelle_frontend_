export function Pricing() {
  return (
    <section id="pricing" className="bg-[#faf8fd] px-4 py-20 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-2xl" data-reveal>
          <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">Simple pricing</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight font-bold text-plum sm:text-5xl">Choose how you learn</h2>
          <p className="mt-5 text-base leading-relaxed text-plum/70 sm:text-lg">Pick a course at a time, or get all twelve together and save.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="flex flex-col rounded-2xl border border-plum/10 bg-white p-7 sm:p-9" data-reveal-item>
            <p className="text-sm font-bold tracking-wide text-brand uppercase">Individual course</p>
            <h3 className="mt-4 text-4xl font-bold text-plum">₦10,000 <span className="text-base font-medium text-plum/60">/ course</span></h3>
            <p className="mt-4 leading-relaxed text-plum/70">Choose any level, from 1 to 12, and pay for each course individually.</p>
            <a href="#courses" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl border border-brand px-5 font-bold text-brand hover:bg-brand/5">Browse courses</a>
          </article>
          <article className="flex flex-col rounded-2xl bg-plum p-7 text-white sm:p-9" data-reveal-item>
            <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-bold tracking-wide text-gold uppercase">All 12 courses</p><span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-plum">Save ₦20,000</span></div>
            <h3 className="mt-4 text-4xl font-bold">₦100,000</h3>
            <p className="mt-2 text-sm text-white/60">Instead of ₦120,000 when bought individually</p>
            <p className="mt-4 leading-relaxed text-white/75">Get access to the complete twelve-course bundle.</p>
            <a href="https://nestuge.com/estellelearning" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-gold px-5 font-bold text-plum transition hover:brightness-105">Continue to payment <span className="ml-2" aria-hidden="true">↗</span></a>
          </article>
        </div>
      </div>
    </section>
  );
}
