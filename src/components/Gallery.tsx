"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import type { Photo } from "@/content/photos";
import { GALLERY_FILTERS, type GalleryFilter } from "@/content/site";
import { Heart } from "./icons";

const isFilter = (v: string | null): v is GalleryFilter => GALLERY_FILTERS.some((f) => f.id === v);

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [animateKey, setAnimateKey] = useState(0);

  // The filter lives in the URL (?style=french) so a shared link opens on that style.
  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("style");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the URL is only possible after hydration
    if (isFilter(fromUrl)) setFilter(fromUrl);
  }, []);

  const counts = Object.fromEntries(
    GALLERY_FILTERS.map((f) => [f.id, f.id === "all" ? photos.length : photos.filter((p) => p.tags.includes(f.id)).length]),
  );
  const visible = filter === "all" ? photos : photos.filter((p) => p.tags.includes(filter));

  function choose(next: GalleryFilter) {
    if (next === filter) return;
    const url = new URL(location.href);
    if (next === "all") url.searchParams.delete("style");
    else url.searchParams.set("style", next);
    history.replaceState(null, "", url);

    const apply = () => flushSync(() => { setFilter(next); setAnimateKey((k) => k + 1); });
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !calm) document.startViewTransition(apply);
    else apply();
  }

  return (
    <div>
      <div className="chips" role="group" aria-label="Filter the sets by style">
        {GALLERY_FILTERS.filter((f) => counts[f.id] > 0).map((f) => (
          <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => choose(f.id)}>
            {f.label}
            <span className="count">{counts[f.id]}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "set" : "sets"}
      </p>
      <ul className="grid" style={{ marginTop: "1.5rem" }}>
        {visible.map((p, i) => (
          <li
            key={`${p.file}-${animateKey}`}
            className={`tile${p.feature ? " tile--feature" : ""}${animateKey ? " tile-enter" : ""}`}
            style={{ "--i": i, viewTransitionName: `tile-${p.file.slice(0, 2)}` } as React.CSSProperties}
          >
            <figure className="m-0">
              <div className="tile__frame">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  placeholder="blur"
                  blurDataURL={p.blurDataURL}
                  sizes={p.feature ? "(min-width: 1180px) 640px, (min-width: 760px) 62vw, 46vw" : "(min-width: 1180px) 300px, (min-width: 760px) 31vw, 46vw"}
                />
              </div>
              <figcaption>
                <Heart />
                {p.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
