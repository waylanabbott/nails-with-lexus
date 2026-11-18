"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import BookLink from "./BookLink";
import { Heart, Instagram } from "./icons";

const LINKS = [
  { href: "/#sets", label: "The sets" },
  { href: "/#prices", label: "Prices" },
  { href: "/#about", label: "About" },
  { href: "/#area", label: "Where" },
  { href: "/#faq", label: "FAQ" },
];

// Gains a ground once you scroll, hides while scrolling down, returns on the way up.
export default function Header() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let lastY = scrollY;
    let queued = false;
    const update = () => {
      queued = false;
      const el = ref.current;
      if (!el) return;
      const y = scrollY;
      el.dataset.scrolled = String(y > 24);
      el.dataset.hidden = String(y > 480 && y > lastY + 4);
      if (Math.abs(y - lastY) > 4) lastY = y;
    };
    const onScroll = () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header ref={ref} className="header" data-scrolled="false" data-hidden="false">
      <div className="wrap header__inner">
        <Link href="/" className="wordmark" aria-label="Nails with Lexus home">
          <Heart className="w-[1.05rem]" />
          Nails with Lexus
        </Link>
        <nav className="nav" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <BookLink magnetic>
          <Instagram />
          Book
        </BookLink>
      </div>
    </header>
  );
}
