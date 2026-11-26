"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scrolling + restrained GSAP reveals, driven by data attributes in the sections. */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: !reduce });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page anchors go through Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      const id = a?.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -24 });
      }
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      if (reduce) return;

      // Hero entrance
      const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
      hero
        .from("[data-reveal-nav]", { y: -16, autoAlpha: 0, duration: 0.7 })
        .from("#about [data-reveal]", { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, "-=0.4")
        .from("#about [data-reveal-card]", { y: 40, autoAlpha: 0, rotate: 2, duration: 1.1 }, "-=0.8");

      // Floating coins / bolt on the profile card
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 8 : -8, duration: 2.4 + i * 0.3, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });

      // Section reveals (outside the hero)
      gsap.utils.toArray<HTMLElement>("main > :not(#about) [data-reveal], main > :not(#about) [data-reveal-card]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Grouped items stagger in per parent
      const groups = new Map<Element, HTMLElement[]>();
      gsap.utils.toArray<HTMLElement>("[data-reveal-item]").forEach((el) => {
        const p = el.parentElement!;
        groups.set(p, [...(groups.get(p) ?? []), el]);
      });
      groups.forEach((items, parent) => {
        gsap.from(items, {
          y: 40,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: parent, start: "top 85%", once: true },
        });
      });

      // Level-up stages: image + card rise together
      gsap.utils.toArray<HTMLElement>("[data-stage-card], [data-stage-img]").forEach((el) => {
        gsap.from(el, {
          y: 60,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // The winding quest path draws itself as you scroll
      const path = document.querySelector<HTMLElement>("[data-path]");
      if (path) {
        gsap.fromTo(
          path,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            ease: "none",
            scrollTrigger: { trigger: path, start: "top 70%", end: "bottom 60%", scrub: true },
          },
        );
      }
    });

    // Scaled Figma compositions settle their height after mount; keep trigger positions in sync.
    let raf = 0;
    const refresh = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener("load", refresh);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
