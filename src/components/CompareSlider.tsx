"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ComparePair } from "@/content/photos";
import { Arrows, Heart } from "./icons";

const MIN = 4;
const MAX = 96;
const clamp = (v: number) => Math.min(MAX, Math.max(MIN, v));

// Reveal slider: plays a short sweep when it comes into view, then follows the scroll
// (scroll down = more of the second look) until the visitor grabs it.
export default function CompareSlider({ pairs }: { pairs: ComparePair[] }) {
  const [pairIndex, setPairIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(50);
  const userTookOver = useRef(false);
  const pair = pairs[pairIndex];

  function setPos(value: number) {
    const v = clamp(value);
    posRef.current = v;
    rootRef.current?.style.setProperty("--pos", `${v}%`);
    handleRef.current?.setAttribute("aria-valuenow", String(Math.round(v)));
  }

  function takeOver() {
    userTookOver.current = true;
    rootRef.current?.setAttribute("data-touched", "true");
  }

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let introFrame = 0;
    let introDone = false;
    let scrollQueued = false;
    let introStart = 0;
    // Keyframes for the intro sweep: [time 0..1, position]
    const keys: [number, number][] = [[0, 50], [0.3, 82], [0.68, 20], [1, 50]];
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    function intro(now: number) {
      if (userTookOver.current) return;
      if (!introStart) introStart = now;
      const t = Math.min(1, (now - introStart) / 2800);
      const k = keys.findIndex(([kt]) => kt >= t);
      const [t0, p0] = keys[Math.max(0, k - 1)];
      const [t1, p1] = keys[k];
      const local = t1 === t0 ? 1 : (t - t0) / (t1 - t0);
      setPos(p0 + (p1 - p0) * ease(local));
      if (t < 1) introFrame = requestAnimationFrame(intro);
      else { introDone = true; followScroll(); }
    }

    function followScroll() {
      scrollQueued = false;
      if (userTookOver.current || !introDone || !root) return;
      const r = root.getBoundingClientRect();
      // 0 when the slider is where it sits on load, 1 once it has scrolled mostly out of view.
      const progress = Math.min(1, Math.max(0, (innerHeight * 0.55 - r.top) / (r.height * 1.1)));
      setPos(50 - progress * 42);
    }

    const onScroll = () => {
      if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(followScroll); }
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !introStart) {
        // Let the hero entrance land before the sweep starts.
        setTimeout(() => { introFrame = requestAnimationFrame(intro); }, 900);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(root);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(introFrame);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  function posFromEvent(e: React.PointerEvent) {
    const r = rootRef.current!.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    takeOver();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.setAttribute("data-dragging", "true");
    setPos(posFromEvent(e));
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    setPos(posFromEvent(e));
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.removeAttribute("data-dragging");
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const step = e.shiftKey ? 20 : 5;
    const moves: Record<string, number> = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step };
    if (e.key in moves) setPos(posRef.current + moves[e.key]);
    else if (e.key === "Home") setPos(MIN);
    else if (e.key === "End") setPos(MAX);
    else return;
    e.preventDefault();
    takeOver();
  }

  return (
    <div>
      <div
        ref={rootRef}
        className="compare"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <Image
          src={pair.after.src}
          alt={pair.after.alt}
          width={pair.after.width}
          height={pair.after.height}
          placeholder="blur"
          blurDataURL={pair.after.blurDataURL}
          sizes="(min-width: 900px) 30vw, 80vw"
          quality={85}
          preload
          draggable={false}
        />
        <div className="compare__before">
          <Image
            src={pair.before.src}
            alt={pair.before.alt}
            width={pair.before.width}
            height={pair.before.height}
            placeholder="blur"
            blurDataURL={pair.before.blurDataURL}
            sizes="(min-width: 900px) 30vw, 80vw"
            quality={85}
            preload
            draggable={false}
          />
        </div>
        <span className="compare__hint" aria-hidden>Drag to compare</span>
        <span className="compare__label compare__label--before">{pair.beforeLabel}</span>
        <span className="compare__label compare__label--after">{pair.afterLabel}</span>
        <div className="compare__line" aria-hidden />
        <div
          ref={handleRef}
          className="compare__handle"
          role="slider"
          tabIndex={0}
          aria-label={`Compare ${pair.beforeLabel} with ${pair.afterLabel}`}
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={50}
          aria-valuetext={`${pair.beforeLabel} on the left, ${pair.afterLabel} on the right`}
          onKeyDown={onKeyDown}
        >
          <Arrows />
        </div>
      </div>
      {pairs.length > 1 && (
        <div className="compare__pairs" role="group" aria-label="Choose a before and after">
          {pairs.map((p, i) => (
            <button key={p.id} type="button" aria-pressed={i === pairIndex} aria-label={`Set ${i + 1}`} onClick={() => setPairIndex(i)}>
              <Heart className="w-4" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
