// Writes one HyperFrames project per reel from the definitions below.
// Real photos only (processed, metadata-free copies from public/photos). Motion only; nothing generated.
// Usage: node video/build-reels.mjs   -> exports/work/reels/<name>/ (gitignored)
import fs from 'node:fs';
import path from 'node:path';

const HERE = import.meta.dirname;
const SITE = path.resolve(HERE, '..');
const PHOTOS = path.join(SITE, 'public/photos');
const OUT = path.join(SITE, 'exports/work/reels');
const FORBIDDEN = ['15-fourth-of-july.jpg', 'about-lexus-wedding.jpg', '13-pink-iphone-inspo.jpg']; // kids' hands, wedding, a face
const OVERLAP = 0.4;
const END = 2.5;

const p = (n) => fs.readdirSync(PHOTOS).find((f) => f.startsWith(`${n}-`));
const shot = (n, opts = {}) => ({ type: 'shot', photo: p(n), ...opts });
const reveal = (a, b, dur) => ({ type: 'reveal', a: p(a), b: p(b), dur });

const REELS = {
  chrome: { eyebrow: 'Nails with Lexus', title: 'Chrome & cat eye', dur: 2.4, shots: [shot('01', { sweep: true }), shot('03', { sweep: true }), shot('05', { sweep: true })] },
  neutral: { eyebrow: 'Nails with Lexus', title: 'Neutral, but never boring', dur: 2.2, shots: [reveal('11', '04', 3.0), shot('08'), shot('02')] },
  art: { eyebrow: 'Nails with Lexus', title: 'Art sets', dur: 2.0, shots: [shot('09'), shot('10'), shot('14'), shot('07')] },
  compilation: {
    eyebrow: 'Builder Gel & Gel-X',
    title: 'Nails with Lexus',
    dur: 2.2,
    shots: [shot('02'), shot('03', { sweep: true }), shot('01', { sweep: true }), reveal('11', '05', 2.7), shot('07'), shot('10'), shot('09'), shot('16'), shot('08'), shot('14')],
  },
};

const C = { pink: '#f7d6db', blush: '#fdeef0', cherry: '#c8102e', deep: '#9c0b23', ink: '#3b0d14', muted: '#7a3a44', white: '#ffffff' };
const FONT_FACES = `
  @font-face { font-family: "Cherry Bomb One"; src: url("assets/fonts/cherry-bomb-one.woff2") format("woff2"); font-display: block; }
  @font-face { font-family: "Figtree"; src: url("assets/fonts/figtree.woff2") format("woff2"); font-weight: 300 900; font-display: block; }`;
const HEART = `<svg viewBox="0 0 24 22" fill="currentColor"><path d="M12 21.2c-.4 0-.8-.1-1.1-.4C5.6 16.5 1 12.6 1 7.4 1 3.9 3.6 1.2 7 1.2c2 0 3.8 1 5 2.6 1.2-1.6 3-2.6 5-2.6 3.4 0 6 2.7 6 6.2 0 5.2-4.6 9.1-9.9 13.4-.3.3-.7.4-1.1.4Z"/></svg>`;
const BOW = `<svg viewBox="0 0 64 48" fill="currentColor"><path d="M30 20c-6-9-17-16-24-13S1 22 6 27s15 1 24-3Z"/><path d="M34 20c6-9 17-16 24-13s5 15 0 20-15 1-24-3Z"/><path d="M29 24c-4 6-9 14-13 21l7-1 3 4c3-8 5-15 6-22Zm6 0c4 6 9 14 13 21l-7-1-3 4c-3-8-5-15-6-22Z"/><rect x="27" y="16" width="10" height="11" rx="4.5"/></svg>`;
const ARROWS = `<svg viewBox="0 0 28 16" fill="none" stroke="${C.cherry}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2 2 8l6 6M20 2l6 6-6 6"/></svg>`;

// The photo frame: same almond-tip arch as the site, inside the 3:4 grid crop and the Instagram text band.
const FRAME = { left: 156, top: 510, width: 768, height: 960 };
const frameCss = (id) => `
  #${id}-frame { position: absolute; left: ${FRAME.left}px; top: ${FRAME.top}px; width: ${FRAME.width}px; height: ${FRAME.height}px;
    border-radius: 384px 384px 44px 44px; overflow: hidden; background: ${C.blush};
    box-shadow: 0 0 0 12px ${C.white}, 0 50px 90px -40px rgba(59, 13, 20, 0.55); }
  #${id}-inner { position: absolute; inset: 0; }
  #${id}-inner img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }`;

function shotScene(id, s, dur, first) {
  const sweep = s.sweep
    ? `<div id="${id}-sweep"></div>`
    : '';
  return `<template>
  <style>
    #root { position: absolute; inset: 0; }
    ${frameCss(id)}
    #${id}-sweep { position: absolute; top: -10%; bottom: -10%; left: -50%; width: 50%;
      background: linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 100%); mix-blend-mode: soft-light; }
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
    <div id="${id}-frame" class="clip" data-start="0" data-duration="${dur}">
      <div id="${id}-inner">
        <img id="${id}-img" src="assets/photos/${s.photo}" alt="" />
        ${sweep}
      </div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${first ? '' : `tl.fromTo("#${id}-frame", { opacity: 0 }, { opacity: 1, duration: ${OVERLAP}, ease: "power1.out" }, 0);
    tl.fromTo("#${id}-inner", { scale: 1.04 }, { scale: 1, duration: 0.7, ease: "power2.out" }, 0);`}
    tl.fromTo("#${id}-img", { scale: 1.0, y: 0 }, { scale: 1.08, y: -16, duration: ${dur}, ease: "none" }, 0);
    ${s.sweep ? `tl.fromTo("#${id}-sweep", { xPercent: 0 }, { xPercent: 400, duration: 1.2, ease: "power2.inOut" }, ${first ? 0.35 : 0.45});` : ''}
    window.__timelines["${id}"] = tl;
  </script>
</template>
`;
}

// Reveal-slider wipe between two real looks: A sits on top and is wiped away to show B.
function revealScene(id, s, first) {
  const W = FRAME.width;
  const at = (pct) => `inset(0 ${100 - pct}% 0 0)`;
  return `<template>
  <style>
    #root { position: absolute; inset: 0; }
    ${frameCss(id)}
    #${id}-a { position: absolute; inset: 0; clip-path: ${at(100)}; }
    #${id}-line { position: absolute; top: 0; bottom: 0; left: -3px; width: 6px; background: ${C.white}; }
    #${id}-handle { position: absolute; top: 55%; left: -46px; width: 92px; height: 92px; margin-top: -46px; border-radius: 50%;
      background: ${C.white}; display: grid; place-items: center; box-shadow: 0 10px 24px -8px rgba(59,13,20,0.5); }
    #${id}-handle svg { width: 40px; height: 24px; }
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
    <div id="${id}-frame" class="clip" data-start="0" data-duration="${s.dur}">
      <div id="${id}-inner">
        <img id="${id}-b" src="assets/photos/${s.b}" alt="" />
        <div id="${id}-a"><img id="${id}-aimg" src="assets/photos/${s.a}" alt="" /></div>
        <div id="${id}-line"></div>
        <div id="${id}-handle">${ARROWS}</div>
      </div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${first ? '' : `tl.fromTo("#${id}-frame", { opacity: 0 }, { opacity: 1, duration: ${OVERLAP}, ease: "power1.out" }, 0);`}
    tl.fromTo(["#${id}-b", "#${id}-aimg"], { scale: 1.0 }, { scale: 1.06, duration: ${s.dur}, ease: "none" }, 0);
    // position as % of the frame: 100 -> 18 -> 62 -> 0, the same gesture as the site's hero slider
    const keys = [[0.35, 100], [1.25, 18], [1.85, 62], [${(s.dur - 0.35).toFixed(2)}, 0]];
    tl.set("#${id}-a", { clipPath: "${at(100)}" }, 0);
    tl.set(["#${id}-line", "#${id}-handle"], { x: ${W} }, 0);
    for (let i = 1; i < keys.length; i++) {
      const [t0, p0] = keys[i - 1];
      const [t1, p1] = keys[i];
      const d = t1 - t0;
      tl.fromTo("#${id}-a", { clipPath: "inset(0 " + (100 - p0) + "% 0 0)" }, { clipPath: "inset(0 " + (100 - p1) + "% 0 0)", duration: d, ease: "power2.inOut" }, t0);
      tl.fromTo(["#${id}-line", "#${id}-handle"], { x: ${W} * p0 / 100 }, { x: ${W} * p1 / 100, duration: d, ease: "power2.inOut" }, t0);
    }
    tl.to(["#${id}-line", "#${id}-handle"], { opacity: 0, duration: 0.2 }, ${(s.dur - 0.35).toFixed(2)});
    window.__timelines["${id}"] = tl;
  </script>
</template>
`;
}

// Title and floating hearts/bows over the photo section. Visible from frame 0 (the hook).
function decoScene(reel, dur) {
  const floaters = [
    { k: HEART, x: 42, y: 600, w: 70, o: 1, dy: -40, r: -10 },
    { k: BOW, x: 952, y: 520, w: 96, o: 1, dy: -30, r: 8 },
    { k: HEART, x: 968, y: 1010, w: 54, o: 0.8, dy: -50, r: 14 },
    { k: BOW, x: 30, y: 1180, w: 80, o: 0.85, dy: -36, r: -8 },
    { k: HEART, x: 120, y: 1520, w: 110, o: 1, dy: -60, r: -12 },
    { k: BOW, x: 760, y: 1560, w: 150, o: 1, dy: -70, r: 10 },
    { k: HEART, x: 470, y: 1700, w: 60, o: 0.7, dy: -44, r: 18 },
  ];
  return `<template>
  <style>
    ${FONT_FACES}
    #root { position: absolute; inset: 0; }
    #deco-eyebrow { position: absolute; left: 60px; right: 60px; top: 280px; text-align: center; font-family: "Figtree"; font-weight: 800;
      font-size: 32px; letter-spacing: 0.18em; text-transform: uppercase; color: ${C.deep}; }
    #deco-title { position: absolute; left: 60px; right: 60px; top: 330px; text-align: center; font-family: "Cherry Bomb One";
      font-size: 76px; line-height: 0.95; color: ${C.cherry}; text-wrap: balance; }
    .deco-f { position: absolute; color: ${C.white}; filter: drop-shadow(0 8px 14px rgba(200, 16, 46, 0.25)); }
    .deco-f svg { display: block; width: 100%; height: auto; }
  </style>
  <div id="root" data-composition-id="deco" data-width="1080" data-height="1920">
    <div id="deco-eyebrow" class="clip" data-start="0" data-duration="${dur}">${reel.eyebrow}</div>
    <div id="deco-title" class="clip" data-start="0" data-duration="${dur}">${reel.title}</div>
    ${floaters.map((f, i) => `<div id="deco-f${i}" class="clip deco-f" data-start="0" data-duration="${dur}" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;opacity:${f.o}" data-layout-ignore><div id="deco-f${i}-in">${f.k}</div></div>`).join('\n    ')}
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#deco-title", { opacity: 1 }, { opacity: 1, duration: ${dur} }, 0);
    ${floaters.map((f, i) => `tl.fromTo("#deco-f${i}-in", { y: 0, rotation: 0 }, { y: ${f.dy}, rotation: ${f.r}, duration: ${dur}, ease: "sine.inOut" }, 0);`).join('\n    ')}
    window.__timelines["deco"] = tl;
  </script>
</template>
`;
}

function endScene() {
  return `<template>
  <style>
    ${FONT_FACES}
    #root { position: absolute; inset: 0; }
    #end-card { position: absolute; inset: 0; background: radial-gradient(120% 80% at 50% 40%, ${C.blush} 0%, ${C.pink} 70%); }
    #end-stack { position: absolute; left: 60px; right: 60px; top: 300px; display: flex; flex-direction: column; align-items: center; text-align: center; }
    #end-heart { width: 150px; color: ${C.cherry}; }
    #end-heart svg, #end-bow svg { display: block; width: 100%; height: auto; }
    #end-name { margin-top: 26px; font-family: "Cherry Bomb One"; color: ${C.cherry}; font-size: 210px; line-height: 0.86; }
    #end-name span { display: block; font-size: 0.62em; }
    #end-what { margin-top: 56px; font-family: "Figtree"; font-weight: 800; font-size: 68px; color: ${C.ink}; }
    #end-where { margin-top: 18px; font-family: "Figtree"; font-weight: 700; font-size: 44px; letter-spacing: 0.16em; text-transform: uppercase; color: ${C.muted}; }
    #end-book { margin-top: 70px; padding: 34px 56px; border-radius: 999px; background: ${C.cherry}; color: ${C.white};
      font-family: "Figtree"; font-weight: 800; font-size: 44px; box-shadow: 0 18px 40px -16px rgba(156, 11, 35, 0.7); }
    #end-bow { position: absolute; left: 780px; top: 230px; width: 190px; }
    .end-deco { position: absolute; color: #ffffff; filter: drop-shadow(0 10px 18px rgba(200,16,46,.22)); }
    .end-deco svg { display: block; width: 100%; height: auto; }
    #end-bow { color: ${C.white}; filter: drop-shadow(0 10px 18px rgba(200,16,46,.25)); }
  </style>
  <div id="root" data-composition-id="end" data-width="1080" data-height="1920">
    <div id="end-card" class="clip" data-start="0" data-duration="${END}">
      <div id="end-bow" data-layout-ignore>${BOW}</div>
      <div id="end-h1" class="end-deco" style="left:110px;top:1420px;width:120px" data-layout-ignore>${HEART}</div>
      <div id="end-b2" class="end-deco" style="left:720px;top:1500px;width:200px" data-layout-ignore>${BOW}</div>
      <div id="end-h2" class="end-deco" style="left:470px;top:1690px;width:70px" data-layout-ignore>${HEART}</div>
      <div id="end-h3" class="end-deco" style="left:70px;top:420px;width:64px" data-layout-ignore>${HEART}</div>
      <div id="end-stack">
        <div id="end-heart">${HEART}</div>
        <div id="end-name">Nails<span>with Lexus</span></div>
        <div id="end-what">Builder Gel &amp; Gel-X</div>
        <div id="end-where">Provo, Utah</div>
        <div id="end-book">Book: @nails.with.lexus</div>
      </div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#end-card", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" }, 0);
    tl.fromTo(["#end-heart", "#end-name", "#end-what", "#end-where", "#end-book"], { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: "power3.out", stagger: 0.03 }, 0.03);
    tl.fromTo("#end-bow", { rotation: -14, scale: 0.6 }, { rotation: 8, scale: 1, duration: 0.6, ease: "back.out(1.6)" }, 0.1);
    tl.fromTo("#end-heart", { scale: 1 }, { scale: 1.08, duration: 0.5, ease: "sine.inOut" }, 0.7);
    tl.fromTo(["#end-h1", "#end-b2", "#end-h2", "#end-h3"], { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.6)", stagger: 0.05 }, 0.1);
    window.__timelines["end"] = tl;
  </script>
</template>
`;
}

function build(name, reel) {
  const dir = path.join(OUT, name);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, 'compositions'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'assets/photos'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'assets/fonts'), { recursive: true });
  for (const f of fs.readdirSync(path.join(HERE, 'shared/fonts'))) fs.copyFileSync(path.join(HERE, 'shared/fonts', f), path.join(dir, 'assets/fonts', f));

  let t = 0;
  const hosts = [];
  reel.shots.forEach((s, i) => {
    const used = s.type === 'reveal' ? [s.a, s.b] : [s.photo];
    for (const f of used) {
      if (!f || FORBIDDEN.includes(f)) throw new Error(`${name}: photo not allowed or missing: ${f}`);
      fs.copyFileSync(path.join(PHOTOS, f), path.join(dir, 'assets/photos', f));
    }
    const id = `s${i + 1}`;
    const dur = s.type === 'reveal' ? s.dur : reel.dur;
    const html = s.type === 'reveal' ? revealScene(id, s, i === 0) : shotScene(id, s, dur, i === 0);
    fs.writeFileSync(path.join(dir, 'compositions', `${id}.html`), html);
    hosts.push({ id, start: +t.toFixed(2), dur, lane: (i % 2) + 1, z: 10 + i });
    t += dur - OVERLAP;
  });
  const shotsEnd = +(hosts.at(-1).start + hosts.at(-1).dur).toFixed(2);
  const endStart = +(shotsEnd - OVERLAP).toFixed(2);
  const total = +(endStart + END).toFixed(2);
  fs.writeFileSync(path.join(dir, 'compositions', 'deco.html'), decoScene(reel, shotsEnd));
  fs.writeFileSync(path.join(dir, 'compositions', 'end.html'), endScene());
  const endLane = hosts.length > 1 ? hosts.at(-2).lane : 2;

  const host = (h, extra = '') => `      <div id="${h.id}" data-composition-id="${h.id}" data-composition-src="compositions/${h.id}.html" data-start="${h.start}" data-duration="${h.dur}" data-track-index="${h.lane}" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:${h.z}"${extra}></div>`;
  const index = `<!doctype html>
<html lang="en" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: ${C.pink}; }
      #bg { position: absolute; inset: 0; background: radial-gradient(110% 70% at 50% 45%, ${C.blush} 0%, ${C.pink} 65%); }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1080" data-height="1920">
      <div id="bg"></div>
${hosts.map((h) => host(h)).join('\n')}
${host({ id: 'deco', start: 0, dur: shotsEnd, lane: 3, z: 60 })}
${host({ id: 'end', start: endStart, dur: END, lane: endLane, z: 80 })}
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;
  fs.writeFileSync(path.join(dir, 'index.html'), index);
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: `reel-${name}`, private: true, type: 'module' }, null, 2));
  fs.writeFileSync(path.join(dir, 'hyperframes.json'), JSON.stringify({
    $schema: 'https://hyperframes.heygen.com/schema/hyperframes.json',
    registry: 'https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry',
    paths: { blocks: 'compositions', components: 'compositions/components', assets: 'assets' },
    media: { autoProxy: true },
    authoringSkill: 'hyperframes',
  }, null, 2));
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ id: `reel-${name}`, name: `reel-${name}` }, null, 2));
  console.log(`${name}: ${hosts.length} shots, ${total}s, photos: ${fs.readdirSync(path.join(dir, 'assets/photos')).join(', ')}`);
}

for (const [name, reel] of Object.entries(REELS)) build(name, reel);
