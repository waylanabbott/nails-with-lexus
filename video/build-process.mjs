// Writes one HyperFrames project per "process" explainer reel, from exports/process/process-steps.json.
// Flat nail-only motion graphics (SVG + GSAP); the one real photo is the closing "The real result" shot.
// Usage: node video/build-process.mjs   -> exports/work/process/<name>/ (gitignored)
import fs from 'node:fs';
import path from 'node:path';

const HERE = import.meta.dirname;
const SITE = path.resolve(HERE, '..');
const PHOTOS = path.join(SITE, 'public/photos');
const OUT = path.join(SITE, 'exports/work/process');
const CONFIG = JSON.parse(fs.readFileSync(path.join(HERE, 'process-steps.json'), 'utf8'));
const FORBIDDEN = ['13-pink-iphone-inspo.jpg', '15-fourth-of-july.jpg', 'about-lexus-wedding.jpg'];
const ANIMS = ['push', 'file', 'dehydrate', 'base', 'apex', 'cure', 'refine', 'color', 'oil', 'size', 'etch', 'tipgel', 'press', 'shape'];
const PHOTO_DUR = 2.4;
const END = 2.5;
const XFADE = 0.3;

const C = { pink: '#f7d6db', blush: '#fdeef0', cherry: '#c8102e', deep: '#9c0b23', ink: '#3b0d14', muted: '#7a3a44', white: '#ffffff',
  skin: '#f6c4ac', skinSide: '#f9d3c0', skinShade: '#ecae95', crease: '#e3a088', nail: '#f8e4df', nailRim: '#e7b2a6' };
const FONT_FACES = `
  @font-face { font-family: "Cherry Bomb One"; src: url("assets/fonts/cherry-bomb-one.woff2") format("woff2"); font-display: block; }
  @font-face { font-family: "Figtree"; src: url("assets/fonts/figtree.woff2") format("woff2"); font-weight: 300 900; font-display: block; }`;
const HEART = `<svg viewBox="0 0 24 22" fill="currentColor"><path d="M12 21.2c-.4 0-.8-.1-1.1-.4C5.6 16.5 1 12.6 1 7.4 1 3.9 3.6 1.2 7 1.2c2 0 3.8 1 5 2.6 1.2-1.6 3-2.6 5-2.6 3.4 0 6 2.7 6 6.2 0 5.2-4.6 9.1-9.9 13.4-.3.3-.7.4-1.1.4Z"/></svg>`;
const BOW = `<svg viewBox="0 0 64 48" fill="currentColor"><path d="M30 20c-6-9-17-16-24-13S1 22 6 27s15 1 24-3Z"/><path d="M34 20c6-9 17-16 24-13s5 15 0 20-15 1-24-3Z"/><path d="M29 24c-4 6-9 14-13 21l7-1 3 4c3-8 5-15 6-22Zm6 0c4 6 9 14 13 21l-7-1-3 4c-3-8-5-15-6-22Z"/><rect x="27" y="16" width="10" height="11" rx="4.5"/></svg>`;
const HEART_PATH = 'M12 21.2c-.4 0-.8-.1-1.1-.4C5.6 16.5 1 12.6 1 7.4 1 3.9 3.6 1.2 7 1.2c2 0 3.8 1 5 2.6 1.2-1.6 3-2.6 5-2.6 3.4 0 6 2.7 6 6.2 0 5.2-4.6 9.1-9.9 13.4-.3.3-.7.4-1.1.4Z';

// ---------- The nail: one large almond-tip arch (the site's --tip frame shape), no finger ----------
// Drawn in canvas pixels (1080x1920). The flat end of the arch is the cuticle end.
const NX = 190;
const NW = 700; // the top is a half circle of radius NW / 2
const NBOTTOM = 1560;
const NTOP = { full: 650, short: 1090 };
const SLIVER = 24; // free edge still to be filed off
const STEEL = { body: '#cfcad6', light: '#efedf3', shade: '#a59eb1' };

// Which nail state each step leaves behind (cumulative).
const LEAVES = { push: 'pushed', file: 'shaped', dehydrate: 'dry', base: 'base', apex: 'builder', refine: 'refined', color: 'color', oil: 'oil', etch: 'etched', press: 'tip', shape: 'shaped' };

function stepDuration(label) {
  const words = label.split(/\s+/).length;
  return Math.max(1.15, +(0.45 + 0.25 * words).toFixed(2));
}

function arch(top, w = NW) {
  const x = 540 - w / 2;
  const r = w / 2;
  const rb = 48;
  return `M${x},${top + r} A${r},${r} 0 0 1 ${x + w},${top + r} L${x + w},${NBOTTOM - rb} Q${x + w},${NBOTTOM} ${x + w - rb},${NBOTTOM} L${x + rb},${NBOTTOM} Q${x},${NBOTTOM} ${x},${NBOTTOM - rb} Z`;
}

const naturalTop = (reel) => (reel === 'gel-x' ? NTOP.short : NTOP.full);
const productTop = (reel, state) => (state.has('tip') ? NTOP.full : naturalTop(reel));

// The nail in a given state. Natural layers clip to the natural nail; product layers clip to the current outline
// (the long tip once Gel-X is pressed on).
function nailSvg(id, reel, state) {
  const has = (k) => state.has(k);
  const show = (on) => (on ? 1 : 0);
  const tip = has('tip');
  const nat = naturalTop(reel);
  const top = productTop(reel, state);
  const natPath = arch(nat);
  const path = arch(top);
  const smile = nat + (reel === 'gel-x' ? 130 : 300);
  const sliver = reel === 'gel-x' ? tip && !has('shaped') : !has('shaped');
  const etch = Array.from({ length: 9 }, (_, i) => nat + 170 + i * 30).filter((y) => y < 1530)
    .map((y, i) => `<path d="M${200 + (i % 2) * 18},${y} L880,${y - 6}" stroke="#d99a90" stroke-width="3" stroke-dasharray="18 14" opacity="0.75"/>`).join('');
  return `
  <svg id="${id}-svg" viewBox="0 0 1080 1920" width="1080" height="1920" overflow="visible">
    <defs>
      <clipPath id="${id}-nat"><path d="${natPath}"/></clipPath>
      <clipPath id="${id}-clip"><path d="${path}"/></clipPath>
      <linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7cfc8"/><stop offset="1" stop-color="#efb1aa"/></linearGradient>
      <linearGradient id="${id}-tipgrad" gradientUnits="userSpaceOnUse" x1="0" y1="${NBOTTOM}" x2="0" y2="${NTOP.full}">
        <stop offset="0" stop-color="#f6c6cf" stop-opacity="0.25"/><stop offset="0.5" stop-color="#fbe8eb" stop-opacity="0.82"/><stop offset="1" stop-color="#fff9f7" stop-opacity="0.96"/>
      </linearGradient>
      <radialGradient id="${id}-soft"><stop offset="0" stop-color="${C.white}"/><stop offset="1" stop-color="${C.white}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}-uv" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#efe4ff"/><stop offset="1" stop-color="#b9a2ff" stop-opacity="0.15"/></radialGradient>
      <linearGradient id="${id}-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a" stop-opacity="0"/><stop offset="1" stop-color="#ffc85a" stop-opacity="0.95"/></linearGradient>
    </defs>
    <path d="${arch(top - (sliver ? SLIVER : 0))}" transform="translate(20 24)" fill="#e9b0ba" opacity="0.45"/>
    <g id="${id}-sliver" opacity="${show(sliver)}"><path d="${arch(top - SLIVER)}" fill="#fbeee9" stroke="#e3a89e" stroke-width="4"/></g>
    <g clip-path="url(#${id}-nat)">
      <path d="${natPath}" fill="url(#${id}-body)"/>
      <path d="M150,${smile} Q540,${smile - 110} 930,${smile} L930,${nat - 40} L150,${nat - 40} Z" fill="#fdf3ee"/>
      <ellipse cx="540" cy="${NBOTTOM}" rx="170" ry="120" fill="#fbe4de"/>
      <path id="${id}-natshine" d="M292,${nat + 200} Q278,${(nat + 1640) / 2} 292,1440" stroke="${C.white}" stroke-width="22" stroke-linecap="round" fill="none" opacity="${has('dry') ? 0 : 0.45}"/>
      <g id="${id}-etched" opacity="${show(has('etched') && !tip)}">${etch}</g>
      <g id="${id}-film" opacity="${show(!has('pushed'))}"><path d="M150,1600 L150,1500 Q540,1430 930,1500 L930,1600 Z" fill="#f1d2c6"/></g>
    </g>
    <path d="${natPath}" fill="none" stroke="#e3a89e" stroke-width="3" opacity="${tip ? 0.5 : 0}"/>
    <path d="${arch(NTOP.full)}" fill="url(#${id}-tipgrad)" opacity="${show(tip)}"/>
    <g clip-path="url(#${id}-clip)">
      <path id="${id}-base" d="${path}" fill="#ef9fb0" opacity="${has('base') ? 0.35 : 0}"/>
      <g id="${id}-builder" opacity="${show(has('builder'))}">
        <path d="${path}" fill="#f8d3da" opacity="0.75"/>
        <path id="${id}-rim" d="${path}" fill="none" stroke="${C.white}" stroke-opacity="0.55" stroke-width="30"/>
        <ellipse id="${id}-apexglow" cx="540" cy="${top + 360}" rx="190" ry="260" fill="url(#${id}-soft)" opacity="0.85"/>
      </g>
      <g id="${id}-color" opacity="${show(has('color'))}">
        <path d="${path}" fill="${C.cherry}"/>
        <ellipse cx="540" cy="${top + 360}" rx="170" ry="240" fill="url(#${id}-soft)" opacity="0.25"/>
      </g>
      <g id="${id}-flood" opacity="0"><path d="M100,0 Q183,-46 266,0 T432,0 T598,0 T764,0 T930,0 T1096,0 L1096,1300 L100,1300 Z" fill="${C.cherry}"/></g>
      <g id="${id}-oil" opacity="${show(has('oil'))}"><rect x="150" y="1400" width="780" height="180" fill="url(#${id}-gold)"/></g>
      <path id="${id}-shine" d="M300,${top + 200} Q284,${(top + 1650) / 2} 298,1450" stroke="${C.white}" stroke-width="26" stroke-linecap="round" fill="none" opacity="${has('refined') || has('color') ? 0.7 : 0}"/>
      <g id="${id}-sweep" opacity="0"><rect x="-200" y="400" width="140" height="1400" fill="${C.white}" opacity="0.75" transform="rotate(18 540 1100)"/></g>
      <g id="${id}-uvglow" opacity="0"><path d="${path}" fill="url(#${id}-uv)"/></g>
    </g>
    <path d="${path}" fill="none" stroke="#e3a89e" stroke-width="4"/>
  </svg>`;
}

// ---------- Tools: simple flat icons, working end at the origin; a wrapper translate places them ----------
const TOOLS = {
  pusher: (id) => `<g id="${id}-tool"><g transform="rotate(-35)">
    <rect x="40" y="-14" width="380" height="28" rx="14" fill="${STEEL.body}"/>
    <rect x="200" y="-26" width="220" height="52" rx="26" fill="${STEEL.shade}"/>
    <path d="M-6,-46 Q-44,0 -6,46 L52,14 L52,-14 Z" fill="${STEEL.body}"/>
    <path d="M-10,-28 Q-28,0 -12,22" stroke="${STEEL.light}" stroke-width="8" fill="none" stroke-linecap="round"/>
  </g></g>`,
  brush: (id, bristle, angle = 55) => `<g id="${id}-tool"><g transform="rotate(${angle})">
    <rect x="-27" y="-470" width="54" height="310" rx="27" fill="${C.white}" stroke="#ead2d6" stroke-width="4"/>
    <rect x="-33" y="-176" width="66" height="72" rx="8" fill="${STEEL.body}"/>
    <rect x="-20" y="-176" width="12" height="72" fill="${STEEL.light}"/>
    <path d="M-31,-108 L31,-108 Q35,-40 0,0 Q-35,-40 -31,-108 Z" fill="${bristle}"/>
  </g></g>`,
  file: (id) => `<g id="${id}-tool">
    <rect x="-300" y="-36" width="600" height="72" rx="36" fill="#efd5c3"/>
    <rect x="-300" y="-9" width="600" height="18" fill="${C.white}"/>
    ${Array.from({ length: 22 }, (_, i) => `<circle cx="${-262 + i * 25}" cy="${i % 2 ? -22 : 22}" r="3" fill="#d8b49e"/>`).join('')}
  </g>`,
  buffer: (id, foam = '#f7c9d2') => `<g id="${id}">
    <rect x="-170" y="-62" width="340" height="124" rx="28" fill="${C.white}" stroke="#ead2d6" stroke-width="5"/>
    <rect x="-167" y="-18" width="334" height="36" fill="${foam}"/>
  </g>`,
  dropper: (id) => `<g id="${id}-tool"><g transform="rotate(25)">
    <ellipse cx="0" cy="-370" rx="40" ry="56" fill="${C.cherry}"/>
    <rect x="-30" y="-326" width="60" height="26" rx="8" fill="${C.deep}"/>
    <path d="M-22,-300 L-22,-70 Q-22,-30 0,0 Q22,-30 22,-70 L22,-300 Z" fill="#eef4ff" stroke="#c9d6ea" stroke-width="4"/>
    <path d="M-13,-200 L-13,-70 Q-13,-38 0,-18 Q13,-38 13,-70 L13,-200 Z" fill="#ffd27a"/>
  </g></g>`,
  // LED lamp: a white arch with lavender LEDs on its underside, wide enough to pass over the nail.
  lamp: (id) => {
    const leds = [195, 215, 235, 255, 270, 285, 305, 325, 345].map((a) => {
      const r = (a * Math.PI) / 180;
      return `<circle class="${id}-led" cx="${(540 + 384 * Math.cos(r)).toFixed(1)}" cy="${(1040 + 384 * Math.sin(r)).toFixed(1)}" r="11" fill="#b9a2ff"/>`;
    }).join('');
    return `<g id="${id}-lamp">
      <path d="M110,1700 L110,1040 A430,430 0 0 1 970,1040 L970,1700" fill="none" stroke="${C.white}" stroke-width="80"/>
      <path d="M150,1700 L150,1040 A390,390 0 0 1 930,1040 L930,1700" fill="none" stroke="#e7dcef" stroke-width="6"/>
      ${leds}
      <rect x="50" y="1690" width="140" height="44" rx="16" fill="${C.cherry}"/>
      <rect x="890" y="1690" width="140" height="44" rx="16" fill="${C.cherry}"/>
    </g>`;
  },
};

const dust = (id, cx, cy) => [0, 1, 2, 3, 4, 5].map((i) => `<circle class="${id}-dust" cx="${cx + (i - 2.5) * 22}" cy="${cy + (i % 2) * 14}" r="${6 + (i % 3) * 2}" fill="${C.white}"/>`).join('');

// The Gel-X tip on its own: long arch, clear, with its untrimmed free edge and the gel in its well.
// Move (x, y) and turn (rotation, scale about the tip's centre) live on separate groups so GSAP never composes them.
const TIP_HELD = { x: 300, y: 155, rotation: 10, scale: 0.55 };
function tipGroup(id) {
  return `<g id="${id}-tipmove"><g transform="translate(540 1105)"><g id="${id}-tipturn"><g transform="translate(-540 -1105)">
    <clipPath id="${id}-tipclip"><path d="${arch(NTOP.full)}"/></clipPath>
    <path d="${arch(NTOP.full - SLIVER)} ${arch(NTOP.full)}" fill="#fbeee9" fill-rule="evenodd" stroke="#e3a89e" stroke-width="4"/>
    <path d="${arch(NTOP.full)}" fill="url(#${id}-tipgrad)" stroke="#e3a89e" stroke-width="4"/>
    <g clip-path="url(#${id}-tipclip)"><rect id="${id}-tipfill" x="150" y="1250" width="780" height="330" fill="#f2aebb" opacity="0.7"/></g>
  </g></g></g></g>`;
}
const tipHeld = (id, t) => `tl.set("#${id}-tipmove", { x: ${TIP_HELD.x}, y: ${TIP_HELD.y} }, ${t});
        tl.set("#${id}-tipturn", { rotation: ${TIP_HELD.rotation}, scale: ${TIP_HELD.scale}, svgOrigin: "0 0" }, ${t});`;

// ---------- Per-step animation: SVG extras + GSAP lines ----------
function stepAnim(id, anim, d, reel, state) {
  const T = (x) => (x * d).toFixed(2);
  const top = productTop(reel, state);
  switch (anim) {
    case 'push':
      return { svg: `<g transform="translate(560 1500)">${TOOLS.pusher(id)}</g>`, js: `
        tl.fromTo("#${id}-tool", { x: 700, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.22)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { x: -20, y: 40, duration: ${T(0.13)}, ease: "sine.inOut", yoyo: true, repeat: 3 }, ${T(0.25)});
        tl.to("#${id}-film", { y: 70, opacity: 0, duration: ${T(0.45)}, ease: "power1.inOut" }, ${T(0.27)});
        tl.to("#${id}-tool", { x: 700, opacity: 0, duration: ${T(0.16)}, ease: "power2.in" }, ${T(0.82)});` };
    case 'file':
    case 'shape':
      // Passes across the free edge; each pass shaves the untrimmed sliver.
      return { svg: `<g transform="translate(540 ${top - SLIVER + 4})">${TOOLS.file(id)}</g>${anim === 'file' ? `<g transform="translate(540 1150)">${TOOLS.buffer(`${id}-buffer`)}</g>` : ''}${dust(id, 540, top + 10)}`, js: `
        tl.fromTo("#${id}-tool", { x: 800, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.15)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { x: -120, duration: ${T(0.08)}, ease: "sine.inOut", yoyo: true, repeat: 3 }, ${T(0.18)});
        tl.to("#${id}-sliver", { opacity: 0, duration: ${T(0.3)}, ease: "power1.in" }, ${T(0.2)});
        tl.fromTo(".${id}-dust", { y: 0, opacity: 0 }, { y: 160, duration: ${T(0.4)}, ease: "power1.in", stagger: ${T(0.05)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.22)});
        tl.to("#${id}-tool", { x: -900, opacity: 0, duration: ${T(0.12)}, ease: "power2.in" }, ${T(anim === 'file' ? 0.52 : 0.8)});
        ${anim === 'file' ? `tl.fromTo("#${id}-buffer", { x: 800, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.12)}, ease: "power3.out" }, ${T(0.6)});
        tl.to("#${id}-buffer", { y: -120, duration: ${T(0.06)}, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${T(0.73)});
        tl.to("#${id}-buffer", { x: -900, opacity: 0, duration: ${T(0.08)}, ease: "power2.in" }, ${T(0.91)});` : `tl.to("#${id}-shine", { opacity: 0.7, duration: ${T(0.2)} }, ${T(0.7)});`}` };
    case 'refine':
      return { svg: `<g transform="translate(540 1000) rotate(-8)">${TOOLS.file(id)}</g>${dust(id, 540, 1040)}`, js: `
        tl.fromTo("#${id}-tool", { x: 800, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.15)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { x: -120, y: 120, duration: ${T(0.08)}, ease: "sine.inOut", yoyo: true, repeat: 3 }, ${T(0.18)});
        tl.to("#${id}-rim", { strokeWidth: 12, duration: ${T(0.4)} }, ${T(0.2)});
        tl.fromTo(".${id}-dust", { y: 0, opacity: 0 }, { y: 160, duration: ${T(0.4)}, ease: "power1.in", stagger: ${T(0.05)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.22)});
        tl.to("#${id}-tool", { x: -900, opacity: 0, duration: ${T(0.12)}, ease: "power2.in" }, ${T(0.66)});
        tl.to("#${id}-shine", { opacity: 0.7, duration: ${T(0.2)} }, ${T(0.72)});` };
    case 'dehydrate':
      return { svg: `<g transform="translate(540 0)">${TOOLS.brush(id, '#e9eef7')}</g>${[0, 1, 2, 3, 4].map((i) => `<circle class="${id}-drop" cx="${440 + i * 50}" cy="${1150 + (i % 2) * 60}" r="${14 + (i % 3) * 5}" fill="#e6eeff" stroke="#b7c9ea" stroke-width="3"/>`).join('')}`, js: `
        tl.fromTo("#${id}-tool", { x: 700, y: 1150, opacity: 0 }, { x: 0, y: 1150, opacity: 1, duration: ${T(0.18)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { y: 1300, duration: ${T(0.12)}, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${T(0.22)});
        tl.to("#${id}-natshine", { opacity: 0, duration: ${T(0.4)} }, ${T(0.3)});
        tl.to("#${id}-tool", { x: 700, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.72)});
        tl.fromTo(".${id}-drop", { y: 0, scale: 0.4, opacity: 0, transformOrigin: "50% 50%" }, { y: -220, scale: 1, duration: ${T(0.55)}, ease: "power1.out", stagger: ${T(0.06)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.3)});` };
    case 'base':
      // A rosy film slides up from the cuticle end and settles on the nail.
      return { svg: `<g transform="translate(540 0)">${TOOLS.brush(id, '#f2aebb')}</g>`, js: `
        tl.set("#${id}-base", { opacity: 0.35 }, 0);
        tl.fromTo("#${id}-base", { y: ${NBOTTOM - top} }, { y: 0, duration: ${T(0.55)}, ease: "power2.out" }, ${T(0.2)});
        tl.fromTo("#${id}-tool", { x: 700, y: 1480, opacity: 0 }, { x: 0, y: 1480, opacity: 1, duration: ${T(0.18)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { y: ${top + 150}, duration: ${T(0.55)}, ease: "power2.out" }, ${T(0.2)});
        tl.to("#${id}-tool", { x: 700, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.8)});` };
    case 'apex': {
      const inset = `<g transform="translate(430 1640)"><g id="${id}-inset"><rect width="220" height="150" rx="24" fill="${C.white}" stroke="#ead2d6" stroke-width="4"/><path d="M24,112 Q110,100 196,118" stroke="${C.nail}" stroke-width="14" fill="none" stroke-linecap="round"/><path id="${id}-apexline" d="M24,104 C64,58 120,54 150,70 C172,82 186,96 196,108" stroke="${C.cherry}" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="260" stroke-dashoffset="260"/><circle id="${id}-apexdot" cx="104" cy="60" r="11" fill="${C.cherry}" opacity="0"/></g></g>`;
      // The builder layer fades up and its rim thickens; the apex glows where the layer is highest.
      return { svg: `<g transform="translate(540 0)">${TOOLS.brush(id, '#f2aebb')}</g>${inset}`, js: `
        tl.fromTo("#${id}-builder", { opacity: 0 }, { opacity: 1, duration: ${T(0.4)}, ease: "power1.inOut" }, ${T(0.2)});
        tl.fromTo("#${id}-rim", { strokeWidth: 0 }, { strokeWidth: 30, duration: ${T(0.55)}, ease: "power2.out" }, ${T(0.2)});
        tl.fromTo("#${id}-apexglow", { scale: 0.3, opacity: 0.4, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: ${T(0.35)}, ease: "back.out(1.6)" }, ${T(0.45)});
        tl.to("#${id}-apexglow", { opacity: 0.7, duration: ${T(0.1)}, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${T(0.8)});
        tl.fromTo("#${id}-tool", { x: 700, y: 1480, opacity: 0 }, { x: 0, y: 1480, opacity: 1, duration: ${T(0.18)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { y: ${top + 150}, duration: ${T(0.55)}, ease: "power1.inOut" }, ${T(0.2)});
        tl.to("#${id}-tool", { x: 700, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.8)});
        tl.fromTo("#${id}-inset", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: ${T(0.15)} }, ${T(0.15)});
        tl.to("#${id}-apexline", { strokeDashoffset: 0, duration: ${T(0.45)}, ease: "power1.inOut" }, ${T(0.3)});
        tl.to("#${id}-apexdot", { opacity: 1, duration: ${T(0.1)} }, ${T(0.72)});` };
    }
    case 'color':
      // Cherry floods up from the cuticle end, then the top coat shine sweeps across.
      return { svg: `<g transform="translate(540 0)">${TOOLS.brush(id, C.cherry)}</g>`, js: `
        tl.set("#${id}-flood", { opacity: 1 }, 0);
        tl.fromTo("#${id}-flood", { y: ${NBOTTOM + 60}, x: -80 }, { y: ${top - 80}, x: 0, duration: ${T(0.5)}, ease: "power1.inOut" }, ${T(0.12)});
        tl.set("#${id}-color", { opacity: 1 }, ${T(0.62)});
        tl.fromTo("#${id}-tool", { x: 700, y: 1480, opacity: 0 }, { x: 0, y: 1480, opacity: 1, duration: ${T(0.14)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { y: ${top + 150}, duration: ${T(0.48)}, ease: "power1.inOut" }, ${T(0.14)});
        tl.to("#${id}-tool", { x: 700, opacity: 0, duration: ${T(0.12)}, ease: "power2.in" }, ${T(0.62)});
        tl.set("#${id}-sweep", { opacity: 1 }, ${T(0.66)});
        tl.fromTo("#${id}-sweep", { x: 0 }, { x: 1300, duration: ${T(0.26)}, ease: "power2.inOut" }, ${T(0.66)});
        tl.fromTo("#${id}-shine", { opacity: 0 }, { opacity: 0.7, duration: ${T(0.15)} }, ${T(0.8)});` };
    case 'cure':
      return { svg: TOOLS.lamp(id), js: `
        tl.fromTo("#${id}-lamp", { x: 1100 }, { x: 0, duration: ${T(0.24)}, ease: "power3.out" }, 0);
        tl.fromTo("#${id}-uvglow", { opacity: 0 }, { opacity: 0.9, duration: ${T(0.12)}, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${T(0.28)});
        tl.fromTo(".${id}-led", { opacity: 0.3 }, { opacity: 1, duration: ${T(0.08)}, yoyo: true, repeat: 5, stagger: ${T(0.02)} }, ${T(0.26)});
        tl.to("#${id}-lamp", { x: -1100, duration: ${T(0.18)}, ease: "power2.in" }, ${T(0.8)});` };
    case 'oil':
      return { svg: `<g transform="translate(610 1430)">${TOOLS.dropper(id)}</g><circle id="${id}-drip" cx="610" cy="1440" r="16" fill="#ffd27a"/>${[0, 1, 2].map((i) => `<path class="${id}-h" d="${HEART_PATH}" transform="translate(${400 + i * 110} 1380) scale(2.6)" fill="${C.white}"/>`).join('')}`, js: `
        tl.fromTo("#${id}-tool", { x: 700, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.2)}, ease: "power3.out" }, 0);
        tl.fromTo("#${id}-drip", { y: -20, opacity: 0 }, { y: 80, duration: ${T(0.18)}, ease: "power2.in", keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.3)});
        tl.fromTo("#${id}-oil", { opacity: 0 }, { opacity: 1, duration: ${T(0.25)} }, ${T(0.44)});
        tl.to("#${id}-tool", { x: 700, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.55)});
        tl.fromTo(".${id}-h", { y: 0, opacity: 0 }, { y: -260, duration: ${T(0.4)}, ease: "power1.out", stagger: ${T(0.06)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.5)});` };
    case 'size': {
      // Three tips held over the nail: too narrow, too wide, then the one that fits edge to edge.
      const tips = [[0.84, '#cdb9be'], [1.18, '#cdb9be'], [1, C.cherry]].map(([sx, stroke], i) =>
        `<g id="${id}-tip${i}" opacity="0"><path d="${arch(NTOP.full, NW * sx)}" fill="${C.white}" fill-opacity="0.5" stroke="${stroke}" stroke-width="${i === 2 ? 9 : 6}"/></g>`).join('');
      const check = `<g transform="translate(900 760)"><g id="${id}-check" opacity="0"><circle r="54" fill="${C.cherry}"/><path d="M-26,2 L-8,20 L26,-16" stroke="${C.white}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
      return { svg: tips + check, js: `
        tl.to("#${id}-tip0", { opacity: 1, duration: ${T(0.06)} }, 0.05);
        tl.to("#${id}-tip0", { opacity: 0, duration: ${T(0.06)} }, ${T(0.3)});
        tl.to("#${id}-tip1", { opacity: 1, duration: ${T(0.06)} }, ${T(0.33)});
        tl.to("#${id}-tip1", { opacity: 0, duration: ${T(0.06)} }, ${T(0.56)});
        tl.to("#${id}-tip2", { opacity: 1, duration: ${T(0.06)} }, ${T(0.59)});
        tl.fromTo("#${id}-check", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: ${T(0.15)}, ease: "back.out(2)" }, ${T(0.66)});` };
    }
    case 'etch':
      return { svg: `<g transform="translate(540 1330)">${TOOLS.buffer(`${id}-tool`, '#e7dfe6')}</g>${dust(id, 540, 1380)}`, js: `
        tl.fromTo("#${id}-tool", { x: 800, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.15)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { x: -90, duration: ${T(0.07)}, yoyo: true, repeat: 6, ease: "sine.inOut" }, ${T(0.2)});
        tl.fromTo("#${id}-etched", { opacity: 0 }, { opacity: 1, duration: ${T(0.4)} }, ${T(0.25)});
        tl.fromTo(".${id}-dust", { y: 0, opacity: 0 }, { y: 160, duration: ${T(0.4)}, stagger: ${T(0.05)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.25)});
        tl.to("#${id}-tool", { x: -900, opacity: 0, duration: ${T(0.12)}, ease: "power2.in" }, ${T(0.8)});` };
    case 'tipgel':
      // The tip waits beside the nail while gel goes into its well (the part that sits on the nail).
      return { svg: `${tipGroup(id)}<g transform="translate(840 0)">${TOOLS.brush(id, '#f2aebb', 40)}</g>`, js: `
        ${tipHeld(id, 0)}
        tl.fromTo("#${id}-tipmove", { opacity: 0, x: ${TIP_HELD.x + 200} }, { opacity: 1, x: ${TIP_HELD.x}, duration: ${T(0.18)}, ease: "power3.out" }, 0);
        tl.fromTo("#${id}-tool", { x: 500, y: 1300, opacity: 0 }, { x: 0, y: 1300, opacity: 1, duration: ${T(0.18)}, ease: "power3.out" }, ${T(0.15)});
        tl.to("#${id}-tool", { y: 1360, duration: ${T(0.08)}, yoyo: true, repeat: 3 }, ${T(0.35)});
        tl.fromTo("#${id}-tipfill", { opacity: 0 }, { opacity: 0.7, duration: ${T(0.4)}, ease: "power1.inOut" }, ${T(0.33)});
        tl.to("#${id}-tool", { x: 500, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.8)});` };
    case 'press':
      // The clear tip slides up from where it waited and locks onto the short nail, making the long almond.
      return { svg: `${tipGroup(id)}<circle id="${id}-lock" cx="540" cy="${NTOP.full + 40}" r="60" fill="none" stroke="${C.white}" stroke-width="10" opacity="0"/>`, js: `
        ${tipHeld(id, 0)}
        tl.to("#${id}-tipmove", { x: 0, y: 0, duration: ${T(0.42)}, ease: "power3.inOut" }, 0.05);
        tl.to("#${id}-tipturn", { rotation: 0, scale: 1, svgOrigin: "0 0", duration: ${T(0.42)}, ease: "power3.inOut" }, 0.05);
        tl.to("#${id}-tipturn", { scale: 1.025, svgOrigin: "0 0", duration: ${T(0.06)}, yoyo: true, repeat: 1, ease: "sine.out" }, ${T(0.48)});
        tl.set("#${id}-lock", { opacity: 0.9, scale: 0.4, transformOrigin: "50% 50%" }, ${T(0.5)});
        tl.to("#${id}-lock", { scale: 2.4, opacity: 0, duration: ${T(0.3)}, ease: "power2.out" }, ${T(0.5)});
        tl.to("#${id}-tipfill", { opacity: 0, duration: ${T(0.3)} }, ${T(0.5)});` };
    default:
      throw new Error(`Unknown anim: ${anim}`);
  }
}

// Each step scene: the nail in its state before this step, the step's tool on top, and the step label.
function stepScene(id, reel, step, index, total, state, dur) {
  const before = new Set(state);
  const anim = stepAnim(id, step.anim, dur, reel, before);
  return `<template>
  <style>
    ${FONT_FACES}
    #root { position: absolute; inset: 0; }
    #${id}-art { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
    #${id}-art svg { width: 1080px; height: 1920px; }
    #${id}-label { position: absolute; left: 70px; right: 70px; top: 480px; display: flex; justify-content: center; }
    #${id}-pill { display: inline-flex; align-items: center; gap: 22px; padding: 18px 40px 18px 18px; border-radius: 999px; background: ${C.white};
      box-shadow: 0 14px 30px -16px rgba(59,13,20,0.45); font-family: "Figtree"; font-weight: 800; font-size: 50px; color: ${C.ink}; white-space: nowrap; }
    #${id}-num { width: 76px; height: 76px; border-radius: 50%; background: ${C.cherry}; color: ${C.white}; display: grid; place-items: center;
      font-family: "Cherry Bomb One"; font-size: 44px; font-weight: 400; }
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
    <div id="${id}-art" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-overflow>
      ${nailSvg(id, reel, before).replace(/<\/svg>\s*$/, `<g id="${id}-tools">${anim.svg}</g></svg>`)}
    </div>
    <div id="${id}-label" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion>
      <div id="${id}-pill" data-layout-allow-occlusion><span id="${id}-num" data-layout-allow-occlusion>${index + 1}</span><span data-layout-allow-occlusion>${step.label}</span></div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#${id}-pill", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.16, ease: "power3.out" }, 0.02);
    ${anim.js}
    window.__timelines["${id}"] = tl;
  </script>
</template>
`;
}

// Soft white hearts and bows in the margins, floating gently for the whole step section.
const DECO = [
  { kind: 'heart', x: 40, y: 690, w: 90, rot: -14 },
  { kind: 'bow', x: 930, y: 660, w: 120, rot: 10 },
  { kind: 'bow', x: 20, y: 1240, w: 110, rot: -8 },
  { kind: 'heart', x: 960, y: 1230, w: 70, rot: 12 },
  { kind: 'heart', x: 150, y: 1760, w: 80, rot: 8 },
  { kind: 'bow', x: 850, y: 1770, w: 120, rot: -10 },
];

// Title, eyebrow, progress dots and decorations over the step section. On screen from frame 0 (the hook).
function titleScene(reel, starts, dur) {
  const gap = 34;
  const float = +(dur / 6).toFixed(2);
  return `<template>
  <style>
    ${FONT_FACES}
    #root { position: absolute; inset: 0; }
    #ttl-eyebrow { position: absolute; left: 60px; right: 60px; top: 280px; text-align: center; font-family: "Figtree"; font-weight: 800;
      font-size: 32px; letter-spacing: 0.18em; text-transform: uppercase; color: ${C.deep}; }
    #ttl-title { position: absolute; left: 60px; right: 60px; top: 326px; text-align: center; font-family: "Cherry Bomb One";
      font-size: 82px; line-height: 0.95; color: ${C.cherry}; }
    #ttl-dots { position: absolute; top: 434px; left: 0; right: 0; display: flex; justify-content: center; gap: ${gap - 18}px; }
    .ttl-dot { width: 18px; height: 18px; border-radius: 50%; background: ${C.white}; box-shadow: inset 0 0 0 3px #efc3cb; }
    .ttl-deco { position: absolute; color: ${C.white}; opacity: 0.8; filter: drop-shadow(0 10px 18px rgba(200,16,46,.18)); }
    .ttl-deco svg { width: 100%; height: auto; display: block; }
  </style>
  <div id="root" data-composition-id="ttl" data-width="1080" data-height="1920">
    ${DECO.map((d, i) => `<div id="ttl-deco${i}" class="ttl-deco clip" data-start="0" data-duration="${dur}" data-layout-allow-overflow data-layout-allow-occlusion style="left:${d.x}px; top:${d.y}px; width:${d.w}px; transform: rotate(${d.rot}deg)">${d.kind === 'heart' ? HEART : BOW}</div>`).join('\n    ')}
    <div id="ttl-eyebrow" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion>Nails with Lexus</div>
    <div id="ttl-title" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion data-layout-allow-overlap>${reel.title}</div>
    <div id="ttl-dots" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion>${starts.map((_, i) => `<span class="ttl-dot" id="ttl-d${i}"></span>`).join('')}</div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${starts.map((t, i) => `tl.fromTo("#ttl-d${i}", { backgroundColor: "${C.white}", scale: 1 }, { backgroundColor: "${C.cherry}", scale: 1.25, duration: 0.18, ease: "back.out(2)" }, ${t});`).join('\n    ')}
    ${DECO.map((d, i) => `tl.fromTo("#ttl-deco${i}", { y: 0, rotation: ${d.rot} }, { y: ${i % 2 ? 18 : -18}, rotation: ${d.rot + (i % 2 ? -5 : 5)}, duration: ${float}, ease: "sine.inOut", yoyo: true, repeat: 5 }, 0);`).join('\n    ')}
    tl.fromTo("#ttl-title", { opacity: 1 }, { opacity: 1, duration: ${dur} }, 0);
    window.__timelines["ttl"] = tl;
  </script>
</template>
`;
}

// The comparison reel's main scene: two side-view cutaways built layer by layer.
function compareScene(cfg, dur) {
  const L = cfg.labels;
  const nailCurve = 'M150,166 Q300,148 424,170';
  const builderTop = 'M150,160 C200,118 280,112 330,128 C370,140 400,154 424,166';
  const cut = (side) => `
    <svg id="cmp-${side}" viewBox="0 20 440 510" width="450" height="620" overflow="visible">
      <path d="M0,330 L0,200 Q0,172 40,168 L330,162 Q410,162 426,230 Q432,292 382,312 L0,334 Z" fill="${C.skin}"/>
      <path d="M0,300 L380,292" stroke="${C.skinShade}" stroke-width="5" opacity="0.6"/>
      <path id="cmp-${side}-nail" d="${nailCurve}" stroke="${C.nail}" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="${nailCurve}" stroke="${C.nailRim}" stroke-width="3" fill="none" transform="translate(0 7)"/>
      ${side === 'l'
        ? `<path id="cmp-l-polish" d="${nailCurve}" transform="translate(0 -11)" stroke="${C.cherry}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="300" stroke-dashoffset="300"/>`
        : `<path id="cmp-r-builder" d="${builderTop} L424,166 Q300,148 150,160 Z" transform="translate(0 -8)" fill="#f5bfca"/>
           <path id="cmp-r-color" d="${builderTop}" transform="translate(0 -12)" stroke="${C.cherry}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="300" stroke-dashoffset="300"/>
           <g id="cmp-r-apex"><circle cx="262" cy="104" r="11" fill="${C.ink}"/><path d="M262,92 L262,40" stroke="${C.ink}" stroke-width="4"/></g>`}
      <g font-family="Figtree" font-weight="800" font-size="34" fill="${C.ink}">
        <g id="cmp-${side}-lnat"><path d="M300,178 L300,400" stroke="${C.muted}" stroke-width="3" stroke-dasharray="6 8"/><text x="220" y="440" text-anchor="middle">${L.natural}</text></g>
        ${side === 'l'
          ? `<g id="cmp-l-lpol"><path d="M210,150 L130,80" stroke="${C.cherry}" stroke-width="3"/><text x="120" y="60" text-anchor="middle" fill="${C.cherry}">${L.polish}</text></g>`
          : `<g id="cmp-r-lbld"><path d="M190,140 L190,250" stroke="${C.deep}" stroke-width="3"/><rect x="40" y="246" width="370" height="60" rx="30" fill="${C.white}"/><text x="225" y="288" text-anchor="middle" fill="${C.deep}">${L.builder}</text></g>
             <g id="cmp-r-lapx"><text x="262" y="24" text-anchor="middle">${L.apex}</text></g>
             <g id="cmp-r-lcol"><path d="M380,150 L380,480" stroke="${C.cherry}" stroke-width="3" stroke-dasharray="6 8"/><text x="330" y="510" text-anchor="middle" fill="${C.cherry}">${L.color}</text></g>`}
      </g>
    </svg>`;
  return `<template>
  <style>
    ${FONT_FACES}
    #root { position: absolute; inset: 0; }
    #cmp-eyebrow { position: absolute; left: 60px; right: 60px; top: 280px; text-align: center; font-family: "Figtree"; font-weight: 800;
      font-size: 32px; letter-spacing: 0.18em; text-transform: uppercase; color: ${C.deep}; }
    #cmp-title { position: absolute; left: 80px; right: 80px; top: 324px; text-align: center; font-family: "Cherry Bomb One"; font-size: 84px; line-height: 0.95; color: ${C.cherry}; text-wrap: balance; }
    #cmp-cols { position: absolute; left: 50px; right: 50px; top: 556px; display: flex; justify-content: space-between; }
    .cmp-col { width: 470px; display: flex; flex-direction: column; align-items: center; padding: 34px 10px 10px; border-radius: 40px; background: rgba(255,255,255,0.55); }
    .cmp-head { font-family: "Cherry Bomb One"; font-size: 56px; color: ${C.ink}; margin-bottom: 4px; }
    .cmp-col svg { width: 450px; height: 620px; }
  </style>
  <div id="root" data-composition-id="cmp" data-width="1080" data-height="1920">
    <div id="cmp-eyebrow" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion>Nails with Lexus</div>
    <div id="cmp-title" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion data-layout-allow-overlap>${cfg.title}</div>
    <div id="cmp-cols" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-overflow data-layout-allow-occlusion>
      <div class="cmp-col"><div class="cmp-head">${cfg.left}</div>${cut('l')}</div>
      <div class="cmp-col"><div class="cmp-head">${cfg.right}</div>${cut('r')}</div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    const hidden = ["#cmp-l-lnat", "#cmp-r-lnat", "#cmp-l-lpol", "#cmp-r-lbld", "#cmp-r-lapx", "#cmp-r-apex", "#cmp-r-lcol"];
    tl.set(hidden, { opacity: 0 }, 0);
    tl.set("#cmp-r-builder", { clipPath: "inset(0% 100% 0% 0%)" }, 0);
    // 1. both natural nails labeled
    tl.fromTo(["#cmp-l-lnat", "#cmp-r-lnat"], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, 0.9);
    // 2. thin gel polish on the left
    tl.to("#cmp-l-polish", { strokeDashoffset: 0, duration: 0.8, ease: "power1.inOut" }, 2.2);
    tl.fromTo("#cmp-l-lpol", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, 2.6);
    // 3. thicker builder layer on the right
    tl.fromTo("#cmp-r-builder", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.0, ease: "power1.inOut" }, 4.0);
    tl.fromTo("#cmp-r-lbld", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, 4.5);
    // 4. the apex
    tl.fromTo(["#cmp-r-apex", "#cmp-r-lapx"], { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.3, ease: "back.out(2)" }, 6.0);
    // 5. color on top of the builder layer
    tl.to("#cmp-r-color", { strokeDashoffset: 0, duration: 0.8, ease: "power1.inOut" }, 7.4);
    tl.fromTo("#cmp-r-lcol", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, 7.8);
    tl.fromTo("#cmp-title", { opacity: 1 }, { opacity: 1, duration: ${dur} }, 0);
    window.__timelines["cmp"] = tl;
  </script>
</template>
`;
}

// The real photo, clearly captioned, after the cartoon.
function photoScene(photo) {
  return `<template>
  <style>
    ${FONT_FACES}
    #root { position: absolute; inset: 0; }
    #ph-card { position: absolute; inset: 0; background: radial-gradient(110% 70% at 50% 45%, ${C.blush} 0%, ${C.pink} 65%); }
    #ph-cap { position: absolute; left: 60px; right: 60px; top: 300px; text-align: center; font-family: "Cherry Bomb One"; font-size: 96px; line-height: 0.95; color: ${C.cherry}; }
    #ph-frame { position: absolute; left: 156px; top: 470px; width: 768px; height: 960px; border-radius: 384px 384px 44px 44px; overflow: hidden;
      box-shadow: 0 0 0 12px ${C.white}, 0 50px 90px -40px rgba(59,13,20,0.55); background: ${C.blush}; }
    #ph-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  </style>
  <div id="root" data-composition-id="ph" data-width="1080" data-height="1920">
    <div id="ph-card" class="clip" data-start="0" data-duration="${PHOTO_DUR}">
      <div id="ph-cap">The real result</div>
      <div id="ph-frame"><img id="ph-img" src="assets/photos/${photo}" alt="" /></div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#ph-card", { opacity: 0 }, { opacity: 1, duration: ${XFADE}, ease: "power1.out" }, 0);
    tl.fromTo("#ph-cap", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power3.out" }, 0.1);
    tl.fromTo("#ph-img", { scale: 1.0 }, { scale: 1.07, duration: ${PHOTO_DUR}, ease: "none" }, 0);
    window.__timelines["ph"] = tl;
  </script>
</template>
`;
}

// Same end card as the photo reels: text settled by 0.4 s, then holds.
function endScene() {
  return `<template>
  <style>
    ${FONT_FACES}
    #root { position: absolute; inset: 0; }
    #end-card { position: absolute; inset: 0; background: radial-gradient(120% 80% at 50% 40%, ${C.blush} 0%, ${C.pink} 70%); }
    #end-stack { position: absolute; left: 60px; right: 60px; top: 300px; display: flex; flex-direction: column; align-items: center; text-align: center; }
    #end-heart { width: 150px; color: ${C.cherry}; }
    #end-heart svg, .end-deco svg { display: block; width: 100%; height: auto; }
    #end-name { margin-top: 26px; font-family: "Cherry Bomb One"; color: ${C.cherry}; font-size: 210px; line-height: 0.86; }
    #end-name span { display: block; font-size: 0.62em; }
    #end-what { margin-top: 56px; font-family: "Figtree"; font-weight: 800; font-size: 68px; color: ${C.ink}; }
    #end-where { margin-top: 18px; font-family: "Figtree"; font-weight: 700; font-size: 44px; letter-spacing: 0.16em; text-transform: uppercase; color: ${C.muted}; }
    #end-book { margin-top: 70px; padding: 34px 56px; border-radius: 999px; background: ${C.cherry}; color: ${C.white};
      font-family: "Figtree"; font-weight: 800; font-size: 44px; box-shadow: 0 18px 40px -16px rgba(156, 11, 35, 0.7); }
    .end-deco { position: absolute; color: ${C.white}; filter: drop-shadow(0 10px 18px rgba(200,16,46,.22)); }
  </style>
  <div id="root" data-composition-id="end" data-width="1080" data-height="1920">
    <div id="end-card" class="clip" data-start="0" data-duration="${END}">
      <div id="end-bow" class="end-deco" style="left:780px;top:230px;width:190px" data-layout-ignore>${BOW}</div>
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
    tl.fromTo(["#end-h1", "#end-b2", "#end-h2", "#end-h3"], { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.6)", stagger: 0.05 }, 0.1);
    tl.fromTo("#end-heart", { scale: 1 }, { scale: 1.08, duration: 0.5, ease: "sine.inOut" }, 0.7);
    window.__timelines["end"] = tl;
  </script>
</template>
`;
}

function writeProject(name, scenes, photo) {
  if (FORBIDDEN.includes(photo) || !fs.existsSync(path.join(PHOTOS, photo))) throw new Error(`${name}: photo not allowed or missing: ${photo}`);
  const dir = path.join(OUT, name);
  fs.rmSync(dir, { recursive: true, force: true });
  for (const sub of ['compositions', 'assets/photos', 'assets/fonts']) fs.mkdirSync(path.join(dir, sub), { recursive: true });
  for (const f of fs.readdirSync(path.join(HERE, 'shared/fonts'))) fs.copyFileSync(path.join(HERE, 'shared/fonts', f), path.join(dir, 'assets/fonts', f));
  fs.copyFileSync(path.join(PHOTOS, photo), path.join(dir, 'assets/photos', photo));
  for (const s of scenes) fs.writeFileSync(path.join(dir, 'compositions', `${s.id}.html`), s.html);
  const total = +Math.max(...scenes.map((s) => s.start + s.dur)).toFixed(2);
  const hosts = scenes.map((s) => `      <div id="${s.id}" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.start}" data-duration="${s.dur}" data-track-index="${s.lane}" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:${s.z}"></div>`).join('\n');
  fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html>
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
${hosts}
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: `process-${name}`, private: true, type: 'module' }, null, 2));
  fs.writeFileSync(path.join(dir, 'hyperframes.json'), JSON.stringify({
    $schema: 'https://hyperframes.heygen.com/schema/hyperframes.json',
    registry: 'https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry',
    paths: { blocks: 'compositions', components: 'compositions/components', assets: 'assets' },
    media: { autoProxy: true },
    authoringSkill: 'hyperframes',
  }, null, 2));
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ id: `process-${name}`, name: `process-${name}` }, null, 2));
  return total;
}

function closing(after) {
  const phStart = +(after - XFADE).toFixed(2);
  const endStart = +(phStart + PHOTO_DUR - XFADE).toFixed(2);
  return { phStart, endStart };
}

function buildSteps(name, cfg) {
  for (const s of cfg.steps) {
    if (!ANIMS.includes(s.anim)) throw new Error(`${name}: unknown anim "${s.anim}"`);
    if (s.label.split(/\s+/).length > 5) throw new Error(`${name}: label over 5 words: "${s.label}"`);
  }
  const scenes = [];
  const state = new Set();
  const starts = [];
  let t = 0;
  cfg.steps.forEach((step, i) => {
    const id = `st${i + 1}`;
    const dur = stepDuration(step.label);
    starts.push(+t.toFixed(2));
    scenes.push({ id, start: +t.toFixed(2), dur, lane: 1, z: 10 + i, html: stepScene(id, name, step, i, cfg.steps.length, state, dur) });
    if (LEAVES[step.anim]) state.add(LEAVES[step.anim]);
    if (step.anim === 'press') state.delete('etched');
    t += dur;
  });
  const stepsEnd = +t.toFixed(2);
  scenes.push({ id: 'ttl', start: 0, dur: stepsEnd, lane: 2, z: 50, html: titleScene(cfg, starts, stepsEnd) });
  const { phStart, endStart } = closing(stepsEnd);
  scenes.push({ id: 'ph', start: phStart, dur: PHOTO_DUR, lane: 3, z: 70, html: photoScene(cfg.photo) });
  scenes.push({ id: 'end', start: endStart, dur: END, lane: 2, z: 80, html: endScene() });
  return writeProject(name, scenes, cfg.photo);
}

function buildCompare(name, cfg) {
  const dur = 9.6;
  const { phStart, endStart } = closing(dur);
  return writeProject(name, [
    { id: 'cmp', start: 0, dur, lane: 1, z: 10, html: compareScene(cfg, dur) },
    { id: 'ph', start: phStart, dur: PHOTO_DUR, lane: 2, z: 70, html: photoScene(cfg.photo) },
    { id: 'end', start: endStart, dur: END, lane: 1, z: 80, html: endScene() },
  ], cfg.photo);
}

for (const name of ['builder-gel', 'gel-x']) console.log(`${name}: ${buildSteps(name, CONFIG[name])}s`);
console.log(`comparison: ${buildCompare('comparison', CONFIG.comparison)}s`);
