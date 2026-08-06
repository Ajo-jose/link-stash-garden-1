// textures.js — procedurally baked canvas textures for the Gallery Wall.
// Everything the scene renders (artwork, wall, light bloom, contact shadow) is
// drawn here at runtime, so the experience ships with zero image assets.

import { PALETTES } from './case-studies.js';

/** Small, fast, deterministic PRNG — same seed always paints the same canvas. */
export function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return h;
}

/**
 * An abstract, landscape-ish canvas keyed off the client name, so each frame on
 * the wall is unique but stable between reloads.
 */
export function makeArtworkTexture(seedStr, w, h, paletteIdx) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const pal = PALETTES[paletteIdx % PALETTES.length];
  const rnd = mulberry32(hashStr(seedStr));

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, w, h);

  // paper tooth
  for (let i = 0; i < 2200; i++) {
    ctx.fillStyle = `rgba(0,0,0,${rnd() * 0.025})`;
    ctx.fillRect(rnd() * w, rnd() * h, 1, 1);
  }

  // layered horizon bands
  const nBands = 2 + Math.floor(rnd() * 2);
  for (let i = 0; i < nBands; i++) {
    const colors = [pal.a, pal.b, pal.c];
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = 0.55 + rnd() * 0.3;
    ctx.beginPath();
    const baseY = h * (0.25 + i * 0.28 + rnd() * 0.1);
    ctx.moveTo(0, baseY);
    let x = 0;
    while (x < w) {
      const dx = w * (0.12 + rnd() * 0.14);
      const dy = (rnd() - 0.5) * h * 0.14;
      ctx.quadraticCurveTo(x + dx / 2, baseY + dy, x + dx, baseY + dy * 0.4);
      x += dx;
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
  }

  // drifting hairlines
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = pal.a;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(rnd() * w, 0);
    ctx.bezierCurveTo(rnd() * w, h * 0.3, rnd() * w, h * 0.7, rnd() * w, h);
    ctx.stroke();
  }

  // inner frame edge
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, w - 6, h - 6);
  return c;
}

/**
 * A real project photograph, cover-fitted to the frame's aspect so it fills the
 * canvas without distortion, finished with the same inner edge as the painted
 * artwork so photographed and generated frames hang together on the wall.
 *
 * `focus` is where the crop should hold on to, in 0–1 image coordinates: 0.5 is
 * centred, 1 keeps the right (or bottom) edge. Case-study covers tend to place
 * the building or the mockup off to one side, and a portrait frame keeps less
 * than half the width of a widescreen source — enough to lose the subject
 * entirely without it.
 */
export function makePhotoTexture(img, w, h, focus = [0.5, 0.5]) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  const clamp01 = (n) => Math.min(1, Math.max(0, n));
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.drawImage(img, (w - dw) * clamp01(focus[0]), (h - dh) * clamp01(focus[1]), dw, dh);

  // Warm the photograph slightly so it sits in the room's tungsten light.
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = 'rgba(232,201,154,0.08)';
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, w - 6, h - 6);
  return c;
}

/**
 * The gallery wall itself: a long warm-grey gradient with a pool of light baked
 * in behind every artwork position.
 *
 * `originX` is the world-space x of the plane's left edge, so each pool lands
 * directly behind its frame.
 */
export function makeWallTexture(lenUnits, hUnits, positions, originX) {
  const pxPerUnit = 90;
  const w = Math.round(lenUnits * pxPerUnit);
  const h = Math.round(hUnits * pxPerUnit);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#232019');
  grad.addColorStop(0.55, '#2b2825');
  grad.addColorStop(1, '#1a1917');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const rnd = mulberry32(7);
  for (let i = 0; i < w * h * 0.02; i++) {
    ctx.fillStyle = `rgba(255,255,255,${rnd() * 0.02})`;
    ctx.fillRect(rnd() * w, rnd() * h, 1, 1);
  }

  positions.forEach((pos) => {
    const px = (pos.x - originX) * pxPerUnit;
    const py = h * 0.32;
    const rg = ctx.createRadialGradient(px, py, 10, px, py, 260);
    rg.addColorStop(0, 'rgba(232,201,154,0.34)');
    rg.addColorStop(0.5, 'rgba(200,160,110,0.14)');
    rg.addColorStop(1, 'rgba(200,160,110,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(px, py, 260, 340, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  return c;
}

/** Soft radial falloff used additively as the picture-light bloom. */
export function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const rg = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  rg.addColorStop(0, 'rgba(255,255,255,0.9)');
  rg.addColorStop(0.4, 'rgba(255,255,255,0.35)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 256, 256);
  return c;
}

/** Offset radial falloff — reads as the frame's contact shadow on the wall. */
export function makeShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const rg = ctx.createRadialGradient(128, 150, 0, 128, 150, 140);
  rg.addColorStop(0, 'rgba(0,0,0,0.55)');
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 256, 256);
  return c;
}
