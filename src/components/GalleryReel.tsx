"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Heart } from "./icons";

const POSTER = "/media/gallery-reel-poster.jpg";
const SOURCES = [
  // MP4 first: it's the smaller file here and plays everywhere.
  { src: "/media/gallery-reel.mp4", type: "video/mp4" },
  { src: "/media/gallery-reel.webm", type: "video/webm" },
];

// A muted loop of real sets. Nothing downloads until it's near the viewport; it plays only while
// visible; with reduced motion it stays a still poster. The poster holds the space, so no layout shift.
export default function GalleryReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionOk, setMotionOk] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the media query is only readable in the browser
    setMotionOk(!calm);
    const video = videoRef.current;
    if (calm || !video) return;

    let loaded = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loaded) {
          loaded = true;
          for (const s of SOURCES) {
            const el = document.createElement("source");
            el.src = s.src;
            el.type = s.type;
            video.appendChild(el);
          }
          video.load();
        }
        const visible = entry.intersectionRatio > 0.25;
        if (visible && !pausedRef.current) video.play().catch((err) => console.warn("Reel autoplay blocked", err));
        else video.pause();
      },
      { rootMargin: "400px 0px", threshold: [0, 0.25] },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    const next = !paused;
    pausedRef.current = next;
    setPaused(next);
    if (next) video.pause();
    else video.play().catch((err) => console.warn("Reel play failed", err));
  }

  return (
    <figure className="reel">
      <div className="reel__frame" data-ready={ready}>
        <Image src={POSTER} alt="" width={540} height={960} sizes="(min-width: 900px) 260px, 62vw" className="reel__poster" />
        <video
          ref={videoRef}
          className="reel__video"
          muted
          loop
          playsInline
          preload="none"
          aria-label="Short looping video of recent nail sets"
          onPlaying={() => setReady(true)}
        />
        {motionOk && (
          <button type="button" className="reel__toggle" onClick={toggle} aria-label={paused ? "Play video" : "Pause video"}>
            {paused ? (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" /></svg>
            )}
          </button>
        )}
      </div>
      <figcaption><Heart />Recent sets, in motion</figcaption>
    </figure>
  );
}
