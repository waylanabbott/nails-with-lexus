"use client";

import { useEffect } from "react";

// Page-wide motion wiring: section arrivals, hero pointer depth, magnetic buttons, sticky book bar.
// Everything is visible without this; it only adds movement.
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // Section arrivals (skipped under reduced motion: everything is simply shown)
    if (calm) document.querySelectorAll("[data-arrive]").forEach((el) => el.classList.add("is-in"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    if (!calm) document.querySelectorAll("[data-arrive]").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // Hero depth: floaters shift by depth with the pointer (desktop) or with scroll (phones).
    const hero = document.querySelector<HTMLElement>("[data-depth-stage]");
    if (hero && !calm) {
      if (fine) {
        const onMove = (e: PointerEvent) => {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        };
        hero.addEventListener("pointermove", onMove);
        cleanups.push(() => hero.removeEventListener("pointermove", onMove));
      } else {
        let queued = false;
        const onScroll = () => {
          if (queued) return;
          queued = true;
          requestAnimationFrame(() => {
            queued = false;
            hero.style.setProperty("--py", Math.min(1, scrollY / innerHeight).toFixed(3));
          });
        };
        addEventListener("scroll", onScroll, { passive: true });
        cleanups.push(() => removeEventListener("scroll", onScroll));
      }
    }

    // Magnetic buttons
    if (fine && !calm) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
        };
        const leave = () => { el.style.transform = ""; };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
    }

    // Sticky book bar: shows once the hero's own buttons have scrolled away.
    const bar = document.querySelector<HTMLElement>(".bookbar");
    const heroCtas = document.querySelector(".hero__ctas");
    if (bar && heroCtas) {
      const barIo = new IntersectionObserver(([e]) => {
        bar.dataset.show = String(!e.isIntersecting && e.boundingClientRect.top < 0);
      });
      barIo.observe(heroCtas);
      cleanups.push(() => barIo.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
