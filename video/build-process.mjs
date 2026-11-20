// Writes one HyperFrames project per "process" explainer reel, from exports/process/process-steps.json.
// Flat cartoon illustration only (SVG + GSAP); the one real photo is the closing "The real result" shot.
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

// ---------- Nail shapes (viewBox 0 0 800 700) ----------
const NAIL = {
  almond: 'M318,400 L318,235 Q318,150 400,140 Q482,150 482,235 L482,400 Q400,420 318,400 Z',
  natural: 'M318,400 L318,252 Q318,214 400,211 Q482,214 482,252 L482,400 Q400,420 318,400 Z',
  long: 'M318,400 L318,200 Q318,62 400,22 Q482,62 482,200 L482,400 Q400,420 318,400 Z',
};
const TIP = 'M318,300 L318,200 Q318,62 400,22 Q482,62 482,200 L482,300 Q400,312 318,300 Z';

// Which nail state each step leaves behind (cumulative).
const LEAVES = { push: 'pushed', base: 'base', apex: 'builder', refine: 'refined', color: 'color', oil: 'oil', etch: 'etched', press: 'tip', shape: 'refined' };

function stepDuration(label) {
  const words = label.split(/\s+/).length;
  return Math.max(1.15, +(0.45 + 0.25 * words).toFixed(2));
}

// ---------- The hand ----------
function handSvg(id, reel, state) {
  const has = (k) => state.has(k);
  const tip = has('tip');
  const nailPath = reel === 'gel-x' ? (tip ? NAIL.long : NAIL.natural) : NAIL.almond;
  const op = (on) => (on ? 1 : 0);
  return `
  <svg id="${id}-hand" viewBox="0 0 800 700" width="800" height="700" overflow="visible">
    <defs><clipPath id="${id}-nailclip"><path d="${nailPath}"/></clipPath>
      <clipPath id="${id}-longclip"><path d="${NAIL.long}"/></clipPath>
      <radialGradient id="${id}-glowgrad" cx="50%" cy="60%" r="60%"><stop offset="0%" stop-color="#f3e9ff"/><stop offset="100%" stop-color="#c9b6ff" stop-opacity="0"/></radialGradient></defs>
    <circle cx="400" cy="380" r="300" fill="${C.white}" opacity="0.55"/>
    <path d="M40,1560 L40,880 Q40,720 180,700 L620,700 Q760,720 760,880 L760,1560 Z" fill="${C.skinSide}"/>
    <path d="M95,900 L95,392 Q95,300 185,300 Q275,300 275,392 L275,900 Z" fill="${C.skinSide}"/>
    <path d="M137,420 L137,382 Q137,338 185,333 Q233,338 233,382 L233,420 Q185,431 137,420 Z" fill="${C.nail}"/>
    <path d="M525,900 L525,342 Q525,250 615,250 Q705,250 705,342 L705,900 Z" fill="${C.skinSide}"/>
    <path d="M182,560 Q185,575 188,560 M612,520 Q615,535 618,520" stroke="${C.crease}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.6"/>
    <path d="M567,370 L567,332 Q567,288 615,283 Q663,288 663,332 L663,370 Q615,381 567,370 Z" fill="${C.nail}"/>
    <path d="M265,980 L265,252 Q265,120 400,115 Q535,120 535,252 L535,980 Q400,1010 265,980 Z" fill="${C.skin}"/>
    <path d="M500,980 L500,262 Q500,172 468,138 Q535,160 535,252 L535,980 Z" fill="${C.skinShade}" opacity="0.7"/>
    <path d="M200,1120 Q400,1160 600,1120" stroke="${C.crease}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.5"/>
    <path d="M348,560 Q400,578 452,560 M362,592 Q400,604 438,592" stroke="${C.crease}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g id="${id}-nail">
      <path d="${nailPath}" fill="${C.nail}" stroke="${C.nailRim}" stroke-width="4"/>
      <g clip-path="url(#${id}-nailclip)">
        <g id="${id}-etched" opacity="${op(has('etched') && !tip)}">
          ${[260, 290, 320, 350, 380].map((y) => `<path d="M330,${y} L470,${y - 6}" stroke="#d6a49b" stroke-width="3" stroke-linecap="round"/>`).join('')}
        </g>
        <path id="${id}-base" d="${nailPath}" fill="#f2aebb" opacity="${has('base') ? 0.5 : 0}"/>
        <g id="${id}-builder" opacity="${op(has('builder') || tip)}">
          <path d="${nailPath}" fill="#f7cdd5"/>
          <ellipse id="${id}-apexglow" cx="400" cy="${reel === 'gel-x' ? 210 : 262}" rx="56" ry="88" fill="${C.white}" opacity="0.5"/>
        </g>
        <path id="${id}-color" d="${nailPath}" fill="${C.cherry}" opacity="${op(has('color'))}"/>
        <path id="${id}-shine" d="M352,${reel === 'gel-x' && tip ? 120 : 196} Q346,285 354,372" stroke="${C.white}" stroke-width="14" stroke-linecap="round" fill="none" opacity="${has('refined') || has('color') ? 0.75 : 0}"/>
      </g>
    </g>
    <g id="${id}-cuticle">
      <path d="M308,394 Q400,368 492,394 L492,426 Q400,442 308,426 Z" fill="${C.skin}" ${has('pushed') ? 'transform="translate(0 12)"' : ''}/>
      <path id="${id}-cutline" d="M310,${has('pushed') ? 409 : 397} Q400,${has('pushed') ? 384 : 372} 490,${has('pushed') ? 409 : 397}" stroke="#e08c7a" stroke-width="6" fill="none" stroke-linecap="round" opacity="${has('pushed') ? 0.45 : 1}"/>
      <path id="${id}-oil" d="M310,409 Q400,384 490,409" stroke="#ffd98a" stroke-width="7" fill="none" stroke-linecap="round" opacity="${op(has('oil'))}"/>
    </g>
  </svg>`;
}

// ---------- Tools (flat, cartoon) ----------
const TOOLS = {
  pusher: (id) => `<g id="${id}-tool"><rect x="0" y="-7" width="300" height="14" rx="7" fill="#bdb6c9"/><path d="M-26,-14 Q-40,0 -26,14 L4,8 L4,-8 Z" fill="#a39cb2"/><rect x="190" y="-11" width="110" height="22" rx="11" fill="${C.cherry}"/></g>`,
  file: (id) => `<g id="${id}-tool"><rect x="-170" y="-24" width="340" height="48" rx="24" fill="#f3dccb" stroke="#e4c1aa" stroke-width="4"/><rect x="-60" y="-24" width="120" height="48" fill="${C.cherry}" opacity="0.85"/>${[-140, -110, -80, 90, 120, 145].map((x) => `<circle cx="${x}" cy="0" r="3" fill="#d9b49b"/>`).join('')}</g>`,
  buffer: (id) => `<g id="${id}-buffer"><rect x="-95" y="-38" width="190" height="76" rx="22" fill="${C.white}" stroke="#ead2d6" stroke-width="4"/><rect x="-95" y="-10" width="190" height="20" fill="${C.pink}"/></g>`,
  brush: (id, bristle) => `<g id="${id}-tool"><rect x="-15" y="-250" width="30" height="170" rx="15" fill="${C.cherry}"/><rect x="-18" y="-86" width="36" height="42" rx="6" fill="#d3ccdc"/><path d="M-16,-46 Q-18,-10 0,6 Q18,-10 16,-46 Z" fill="${bristle}"/></g>`,
  dropper: (id) => `<g id="${id}-tool"><ellipse cx="0" cy="-250" rx="34" ry="44" fill="${C.cherry}"/><rect x="-24" y="-214" width="48" height="26" rx="8" fill="${C.deep}"/><path d="M-12,-190 L-12,-30 Q0,0 12,-30 L12,-190 Z" fill="#eef4ff" stroke="#c9d6ea" stroke-width="3"/><path d="M-6,-120 L-6,-36 Q0,-20 6,-36 L6,-120 Z" fill="#ffd98a"/></g>`,
  lamp: (id) => `<g id="${id}-lamp"><path d="M130,560 L130,290 Q130,40 400,40 Q670,40 670,290 L670,560 Z" fill="${C.white}" stroke="#ead2d6" stroke-width="6"/><path d="M175,560 L175,300 Q175,95 400,95 Q625,95 625,300 L625,560 Z" fill="#2a1430" opacity="0.08"/><ellipse id="${id}-glow" cx="400" cy="330" rx="230" ry="250" fill="url(#${id}-glowref)"/>${[260, 330, 400, 470, 540].map((x, i) => `<circle class="${id}-led" cx="${x}" cy="${118 + Math.abs(2 - i) * 14}" r="9" fill="#b9a2ff"/>`).join('')}<rect x="110" y="548" width="580" height="40" rx="20" fill="${C.cherry}"/></g>`,
};

const dust = (id, cx, cy) => [0, 1, 2, 3, 4, 5].map((i) => `<circle class="${id}-dust" cx="${cx + (i - 2.5) * 22}" cy="${cy}" r="${5 + (i % 3) * 2}" fill="#f1d3c6"/>`).join('');

// ---------- Per-step animation: SVG extras + GSAP lines ----------
function stepAnim(id, anim, d, reel) {
  const T = (x) => (x * d).toFixed(2);
  const longTop = reel === 'gel-x';
  switch (anim) {
    case 'push':
      return { svg: `<g transform="translate(470 360) rotate(-24)">${TOOLS.pusher(id)}</g>`, js: `
        tl.fromTo("#${id}-tool", { x: 360, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.22)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { y: -90, duration: ${T(0.18)}, ease: "sine.inOut", yoyo: true, repeat: 3 }, ${T(0.27)});
        tl.to("#${id}-cutline", { attr: { d: "M310,409 Q400,384 490,409" }, opacity: 0.45, duration: ${T(0.5)}, ease: "power1.inOut" }, ${T(0.27)});
        tl.to("#${id}-tool", { x: 360, opacity: 0, duration: ${T(0.16)}, ease: "power2.in" }, ${T(0.82)});` };
    case 'file':
    case 'refine':
    case 'shape': {
      const y = anim === 'shape' ? 70 : anim === 'refine' ? 230 : 150;
      return { svg: `<g transform="translate(400 ${y})">${TOOLS.file(id)}</g>${anim === 'file' ? `<g transform="translate(400 300)">${TOOLS.buffer(id)}</g>` : ''}${dust(id, 400, y + 20)}`, js: `
        tl.fromTo("#${id}-tool", { x: 420, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.15)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { x: 46, duration: ${T(0.07)}, ease: "sine.inOut", yoyo: true, repeat: 3 }, ${T(0.2)});
        tl.fromTo(".${id}-dust", { y: 0, opacity: 0 }, { y: 120, duration: ${T(0.4)}, ease: "power1.in", stagger: ${T(0.05)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.22)});
        tl.to("#${id}-tool", { x: -420, opacity: 0, duration: ${T(0.12)}, ease: "power2.in" }, ${T(anim === 'file' ? 0.5 : 0.8)});
        ${anim === 'file' ? `tl.fromTo("#${id}-buffer", { x: 420, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.12)}, ease: "power3.out" }, ${T(0.63)});
        tl.to("#${id}-buffer", { y: -60, duration: ${T(0.06)}, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${T(0.76)});
        tl.to("#${id}-buffer", { x: -420, opacity: 0, duration: ${T(0.08)}, ease: "power2.in" }, ${T(0.91)});` : `tl.to("#${id}-shine", { opacity: 0.75, duration: ${T(0.2)} }, ${T(0.7)});`}` };
    }
    case 'dehydrate':
      return { svg: `<g transform="translate(400 260)">${TOOLS.brush(id, '#e9eef7')}</g>${[0, 1, 2, 3, 4].map((i) => `<circle class="${id}-drop" cx="${340 + i * 30}" cy="${250 + (i % 2) * 40}" r="${9 + (i % 3) * 3}" fill="#dfeaff" stroke="#b7c9ea" stroke-width="3"/>`).join('')}`, js: `
        tl.fromTo("#${id}-tool", { y: -300, opacity: 0 }, { y: 0, opacity: 1, duration: ${T(0.18)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { y: 110, duration: ${T(0.12)}, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${T(0.22)});
        tl.to("#${id}-tool", { y: -320, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.72)});
        tl.fromTo(".${id}-drop", { y: 0, scale: 0.4, opacity: 0, transformOrigin: "50% 50%" }, { y: -140, scale: 1, duration: ${T(0.55)}, ease: "power1.out", stagger: ${T(0.06)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.3)});` };
    case 'base':
    case 'apex':
    case 'color': {
      const layer = anim === 'base' ? 'base' : anim === 'apex' ? 'builder' : 'color';
      const bristle = anim === 'color' ? C.cherry : '#f2aebb';
      const top = longTop && anim === 'color' ? 30 : 140;
      const final = anim === 'base' ? 0.5 : 1;
      const inset = `<g id="${id}-inset" transform="translate(560 20)"><rect width="220" height="150" rx="24" fill="${C.white}" stroke="#ead2d6" stroke-width="4"/><path d="M24,112 Q110,100 196,118" stroke="${C.nail}" stroke-width="14" fill="none" stroke-linecap="round"/><path id="${id}-apexline" d="M24,104 C64,58 120,54 150,70 C172,82 186,96 196,108" stroke="${C.cherry}" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="260" stroke-dashoffset="260"/><circle id="${id}-apexdot" cx="104" cy="60" r="11" fill="${C.cherry}" opacity="0"/></g>`;
      return { svg: `<g transform="translate(400 300)">${TOOLS.brush(id, bristle)}</g>${anim === 'apex' ? inset : ''}`, js: `
        tl.set("#${id}-${layer}", { opacity: ${final} }, 0);
        tl.fromTo("#${id}-${layer}", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: ${T(0.55)}, ease: "power1.inOut" }, ${T(0.2)});
        tl.fromTo("#${id}-tool", { y: -420, opacity: 0 }, { y: 80, opacity: 1, duration: ${T(0.18)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { y: ${top - 300}, duration: ${T(0.55)}, ease: "power1.inOut" }, ${T(0.2)});
        tl.to("#${id}-tool", { y: -460, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.8)});
        ${anim === 'apex' ? `tl.fromTo("#${id}-apexglow", { scale: 0.3, transformOrigin: "50% 50%" }, { scale: 1, duration: ${T(0.35)}, ease: "back.out(1.6)" }, ${T(0.5)});
        tl.fromTo("#${id}-inset", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: ${T(0.15)} }, ${T(0.15)});
        tl.to("#${id}-apexline", { strokeDashoffset: 0, duration: ${T(0.45)}, ease: "power1.inOut" }, ${T(0.3)});
        tl.to("#${id}-apexdot", { opacity: 1, duration: ${T(0.1)} }, ${T(0.72)});` : ''}
        ${anim === 'color' ? `tl.fromTo("#${id}-shine", { opacity: 0 }, { opacity: 0.75, duration: ${T(0.2)} }, ${T(0.78)});` : ''}` };
    }
    case 'cure':
      return { svg: TOOLS.lamp(id).replace(`url(#${id}-glowref)`, `url(#${id}-glowgrad)`), js: `
        tl.fromTo("#${id}-lamp", { y: -760 }, { y: 0, duration: ${T(0.22)}, ease: "power3.out" }, 0);
        tl.fromTo("#${id}-glow", { opacity: 0.2 }, { opacity: 1, duration: ${T(0.12)}, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${T(0.3)});
        tl.fromTo(".${id}-led", { opacity: 0.3 }, { opacity: 1, duration: ${T(0.08)}, yoyo: true, repeat: 5, stagger: ${T(0.02)} }, ${T(0.28)});
        tl.to("#${id}-lamp", { y: -760, duration: ${T(0.16)}, ease: "power2.in" }, ${T(0.82)});` };
    case 'oil':
      return { svg: `<g transform="translate(470 330)">${TOOLS.dropper(id)}</g><circle id="${id}-drip" cx="470" cy="336" r="12" fill="#ffd98a"/>${[0, 1, 2].map((i) => `<path class="${id}-h" d="${HEART_PATH}" transform="translate(${360 + i * 50} 380) scale(1.6)" fill="${C.cherry}"/>`).join('')}`, js: `
        tl.fromTo("#${id}-tool", { y: -360, opacity: 0 }, { y: 0, opacity: 1, duration: ${T(0.2)}, ease: "power3.out" }, 0);
        tl.fromTo("#${id}-drip", { y: -20, opacity: 0 }, { y: 58, duration: ${T(0.18)}, ease: "power2.in", keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.3)});
        tl.fromTo("#${id}-oil", { opacity: 0 }, { opacity: 1, duration: ${T(0.2)} }, ${T(0.46)});
        tl.to("#${id}-tool", { y: -380, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.55)});
        tl.fromTo(".${id}-h", { y: 0, opacity: 0 }, { y: -140, duration: ${T(0.4)}, ease: "power1.out", stagger: ${T(0.06)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.5)});` };
    case 'size':
      return { svg: [0, 1, 2, 3].map((i) => `<g class="${id}-tipg" transform="translate(${40 + i * 190} 0) scale(${0.36 + i * 0.03})"><g class="${id}-tipi" id="${id}-tip${i}"><path d="${TIP}" fill="${C.white}" opacity="0.92" stroke="${i === 2 ? C.cherry : '#ead2d6'}" stroke-width="${i === 2 ? 12 : 6}" transform="translate(-318 -10)"/></g></g>`).join(''), js: `
        tl.fromTo(".${id}-tipi", { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: ${T(0.2)}, ease: "back.out(1.6)", stagger: ${T(0.05)} }, 0.05);
        tl.to(["#${id}-tip0", "#${id}-tip1", "#${id}-tip3"], { opacity: 0.25, duration: ${T(0.15)} }, ${T(0.5)});
        tl.to("#${id}-tip2", { y: 40, duration: ${T(0.2)}, ease: "power2.out" }, ${T(0.5)});` };
    case 'etch':
      return { svg: `<g transform="translate(400 300) rotate(90)"><g transform="scale(0.6)">${TOOLS.file(id)}</g></g>${dust(id, 400, 330)}`, js: `
        tl.fromTo("#${id}-tool", { x: -300, opacity: 0 }, { x: 0, opacity: 1, duration: ${T(0.15)}, ease: "power3.out" }, 0);
        tl.to("#${id}-tool", { y: 40, duration: ${T(0.07)}, yoyo: true, repeat: 6, ease: "sine.inOut" }, ${T(0.2)});
        tl.fromTo("#${id}-etched", { opacity: 0 }, { opacity: 1, duration: ${T(0.4)} }, ${T(0.25)});
        tl.fromTo(".${id}-dust", { y: 0, opacity: 0 }, { y: 110, duration: ${T(0.4)}, stagger: ${T(0.05)}, keyframes: { opacity: [0, 1, 1, 0] } }, ${T(0.25)});
        tl.to("#${id}-tool", { x: -320, opacity: 0, duration: ${T(0.12)}, ease: "power2.in" }, ${T(0.8)});` };
    case 'tipgel':
      return { svg: `<g id="${id}-tipwrap" transform="translate(140 40) rotate(-12 400 160)"><path d="${TIP}" fill="${C.white}" opacity="0.95" stroke="#ead2d6" stroke-width="6"/><path id="${id}-tipfill" d="${TIP}" fill="#f2aebb" opacity="0.8"/></g><g transform="translate(600 300) rotate(28)">${TOOLS.brush(id, '#f2aebb')}</g>`, js: `
        tl.fromTo("#${id}-tipwrap", { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: ${T(0.18)}, ease: "power3.out" }, 0);
        tl.fromTo("#${id}-tool", { y: -300, opacity: 0 }, { y: 0, opacity: 1, duration: ${T(0.18)}, ease: "power3.out" }, ${T(0.15)});
        tl.to("#${id}-tool", { y: 50, duration: ${T(0.08)}, yoyo: true, repeat: 3 }, ${T(0.35)});
        tl.fromTo("#${id}-tipfill", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: ${T(0.45)}, ease: "power1.inOut" }, ${T(0.33)});
        tl.to("#${id}-tool", { y: -320, opacity: 0, duration: ${T(0.14)}, ease: "power2.in" }, ${T(0.8)});` };
    case 'press':
      return { svg: `<g id="${id}-tipwrap"><path d="${TIP}" fill="${C.white}" opacity="0.95" stroke="#ead2d6" stroke-width="6"/><path d="${TIP}" fill="#f2aebb" opacity="0.8"/></g>`, js: `
        tl.set("#${id}-builder", { opacity: 0 }, 0);
        tl.fromTo("#${id}-tipwrap", { x: 140, y: -230, rotation: -12, transformOrigin: "50% 100%" }, { x: 0, y: 0, rotation: 0, duration: ${T(0.4)}, ease: "power3.inOut" }, 0.1);
        tl.to("#${id}-tipwrap", { scale: 0.97, transformOrigin: "50% 100%", duration: ${T(0.06)}, yoyo: true, repeat: 1 }, ${T(0.5)});
        tl.to("#${id}-tipwrap", { opacity: 0, duration: ${T(0.15)} }, ${T(0.66)});
        tl.to("#${id}-builder", { opacity: 1, duration: ${T(0.15)} }, ${T(0.6)});` };
    default:
      throw new Error(`Unknown anim: ${anim}`);
  }
}

// Each step scene: the hand in its state before this step, the step's tool on top, and the step label.
function stepScene(id, reel, step, index, total, state, dur) {
  const before = new Set(state);
  // Pressing on swaps in the long nail during the scene, so its "before" hand already shows the tip shape.
  const handState = step.anim === 'press' ? new Set([...before, 'tip']) : before;
  const anim = stepAnim(id, step.anim, dur, reel);
  return `<template>
  <style>
    ${FONT_FACES}
    #root { position: absolute; inset: 0; }
    #${id}-art { position: absolute; left: 160px; top: 470px; width: 760px; height: 665px; }
    #${id}-art svg { width: 760px; height: 665px; }
    #${id}-label { position: absolute; left: 70px; right: 70px; top: 1142px; display: flex; justify-content: center; }
    #${id}-pill { display: inline-flex; align-items: center; gap: 22px; padding: 18px 40px 18px 18px; border-radius: 999px; background: ${C.white};
      box-shadow: 0 14px 30px -16px rgba(59,13,20,0.45); font-family: "Figtree"; font-weight: 800; font-size: 50px; color: ${C.ink}; white-space: nowrap; }
    #${id}-num { width: 76px; height: 76px; border-radius: 50%; background: ${C.cherry}; color: ${C.white}; display: grid; place-items: center;
      font-family: "Cherry Bomb One"; font-size: 44px; font-weight: 400; }
  </style>
  <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
    <div id="${id}-art" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-overflow>
      ${handSvg(id, reel, handState).replace('</svg>', `<g id="${id}-tools">${anim.svg}</g></svg>`)}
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

// Title, eyebrow and progress dots over the step section. On screen from frame 0 (the hook).
function titleScene(reel, starts, dur) {
  const gap = 34;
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
  </style>
  <div id="root" data-composition-id="ttl" data-width="1080" data-height="1920">
    <div id="ttl-eyebrow" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion>Nails with Lexus</div>
    <div id="ttl-title" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion data-layout-allow-overlap>${reel.title}</div>
    <div id="ttl-dots" class="clip" data-start="0" data-duration="${dur}" data-layout-allow-occlusion>${starts.map((_, i) => `<span class="ttl-dot" id="ttl-d${i}"></span>`).join('')}</div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${starts.map((t, i) => `tl.fromTo("#ttl-d${i}", { backgroundColor: "${C.white}", scale: 1 }, { backgroundColor: "${C.cherry}", scale: 1.25, duration: 0.18, ease: "back.out(2)" }, ${t});`).join('\n    ')}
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
