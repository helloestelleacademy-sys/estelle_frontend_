"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

const courses = [
  'Building Your Personal Branding Core',
  'Optimize Your LinkedIn Profile for AI & SEO Visibility',
  'Become a Thought Leader on LinkedIn',
  'Mastering Your Ideal Client Profile',
  'Positioning Your Personal Brand',
  'Client Content Attraction & Strategy',
  'Growth & Personal Brand Visibility',
  'Building a Community with Your Personal Brand',
  'Lead Generation with Your Personal Brand',
  'Business of Building a Personal Brand',
  'Art of Closing High Ticket Clients',
  'Turning Strategic Visibility to 7 Figure Income Revenue',
];

export function Challenges() {
  const carousel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  function goTo(index: number) {
    const container = carousel.current;
    const card = container?.children.item(index) as HTMLElement | null;
    if (container && card) container.scrollTo({ left: card.offsetLeft - 20, behavior: "smooth" });
  }
  return (
    <section id="courses" className="bg-[#f6f2f9] px-5 py-24 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-8 border-b border-plum/15 pb-10 lg:grid-cols-[1fr_360px] lg:items-end" data-reveal>
          <div>
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-brand uppercase"><span className="h-px w-8 bg-brand" /> The Estelle curriculum</p>
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.12] font-bold tracking-tight text-plum sm:text-6xl">Your next chapter starts here.</h2>
          </div>
          <p className="max-w-md text-base leading-7 text-plum/70">Twelve levels designed for your personal brand journey. Explore the courses and learn through questions, one step at a time.</p>
        </div>
        <div className="mt-8 flex items-center justify-between text-xs font-bold tracking-[0.14em] text-plum/55 uppercase"><span>Explore the curriculum</span><span>12 levels · ₦10,000 each</span></div>
        <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
          <p className="flex items-center gap-2 text-sm font-semibold text-brand"><Sparkles className="size-4" aria-hidden="true" /> Swipe to explore</p>
          <span className="rounded-full bg-plum px-3 py-1 text-xs font-bold text-white" aria-live="polite">{String(active + 1).padStart(2, "0")} / 12</span>
        </div>
        <div ref={carousel} role="region" aria-label="Course levels, swipe or use the navigation buttons" tabIndex={0}
          onScroll={(event) => { const el = event.currentTarget; const cards = Array.from(el.children) as HTMLElement[]; const closest = cards.reduce((best, card, index) => Math.abs(card.offsetLeft - 20 - el.scrollLeft) < Math.abs(cards[best].offsetLeft - 20 - el.scrollLeft) ? index : best, 0); setActive(closest); }}
          className="relative -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-brand [&::-webkit-scrollbar]:hidden md:mx-0 md:mt-5 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {courses.map((title, index) => (
            <article key={title} className="group flex min-h-[220px] w-[85%] shrink-0 snap-start flex-col rounded-[18px] md:w-auto border border-[#e8dfee] bg-white p-6 shadow-[0_8px_30px_rgba(52,30,76,0.035)] transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_16px_40px_rgba(52,30,76,0.09)]">
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-[#f2ecf7] font-serif text-lg font-bold text-brand">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-xs font-bold tracking-[0.12em] text-plum/45 uppercase">Level {index + 1}</span>
              </div>
              <h3 className="mt-6 max-w-[290px] text-lg leading-snug font-semibold text-plum">{title}</h3>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-plum/8 pt-4 text-sm"><span className="text-plum/55">Question-based course</span><span className="font-bold text-plum">₦10,000</span></div>
            </article>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 md:hidden">
          <div className="flex flex-1 gap-1" aria-hidden="true">{courses.map((course, index) => <span key={course} className={`h-1 flex-1 rounded-full ${index === active ? "bg-brand" : "bg-plum/15"}`} />)}</div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous course" disabled={active === 0} onClick={() => goTo(active - 1)} className="grid size-10 place-items-center rounded-full border border-plum/15 bg-white text-plum disabled:opacity-35"><ArrowLeft className="size-4" /></button>
            <button type="button" aria-label="Next course" disabled={active === courses.length - 1} onClick={() => goTo(active + 1)} className="grid size-10 place-items-center rounded-full bg-plum text-white disabled:opacity-35"><ArrowRight className="size-4" /></button>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-[18px] bg-plum px-6 py-6 text-white sm:px-8"><div><p className="text-xs font-bold tracking-[0.14em] text-gold uppercase">The complete journey</p><p className="mt-2 text-lg font-semibold">All 12 courses for ₦100,000</p><p className="mt-1 text-sm text-white/65">Save ₦20,000 with the bundle.</p></div><a href="#pricing" className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-gold px-6 font-bold text-plum transition hover:brightness-105">Explore pricing <span aria-hidden="true">→</span></a></div>
      </div>
    </section>
  );
}
