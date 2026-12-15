import type { Chapter } from "./chapters";

/** Each shape is a flat array of x, y, z, tone. Tone 0 = structure colour, 1 = highlight colour. */
type Point = [number, number, number, number];
const R = Math.random;
const spread = (n: number) => (R() - 0.5) * n;
const snap = (v: number, step: number) => Math.round(v / step) * step;
const sign = () => (R() < 0.5 ? 1 : -1);

/** A point on the edges of a box. */
function boxEdge(hx: number, hy: number, hz: number): [number, number, number] {
  const h = [hx, hy, hz];
  let pick = R() * (hx + hy + hz), axis = 0;
  while (axis < 2 && pick > h[axis]) pick -= h[axis++];
  return h.map((v, i) => (i === axis ? spread(2 * v) : sign() * v)) as [number, number, number];
}

function fill(count: number, make: (i: number) => Point) {
  const out = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) out.set(make(i), i * 4);
  return out;
}

function ridge(x: number, z: number) {
  return (
    Math.sin(x * 0.9 + z * 0.35) * 0.45 +
    Math.sin(x * 2.1 - z * 0.8) * 0.22 +
    Math.sin(x * 0.5 + z * 1.7) * 0.28 +
    Math.sin(x * 4.3 + z * 3.1) * 0.08
  );
}

/** The Aburrá valley: two ranges, with the city lit along the river and climbing the slopes. */
function valley(count: number) {
  // Sampled along grid lines, so the ranges read as a survey mesh. The city is snapped to blocks.
  const height = (x: number, z: number) => {
    const d = Math.abs(x - Math.sin(z * 0.35) * 0.9);
    return Math.min(Math.pow(Math.max(d - 1.1, 0), 1.25) * 0.42, 3.6) + ridge(x, z) * Math.min(d * 0.28, 1);
  };
  return fill(count, () => {
    if (R() < 0.2) {
      const z = snap(-9 + R() * 14, 0.14);
      const x = snap(Math.sin(z * 0.35) * 0.9 + spread(2) * (1 + R() * 1.9), 0.14);
      return [x, height(x, z) + R() * R() * 0.42, z, 1];
    }
    const along = R() < 0.5;
    const x = along ? spread(24) : snap(spread(24), 0.4);
    const z = along ? snap(-9 + R() * 14, 0.4) : -9 + R() * 14;
    return [x, height(x, z), z, 0];
  });
}

/** Editable layers: a stack of artboards pulled apart. */
function layers(count: number) {
  return fill(count, () => {
    const k = Math.floor(R() * 5);
    const z = (k - 2) * 0.85;
    const w = 2.5, h = 3.1;
    if (R() < 0.45) {
      const t = R() * 2 * (w + h);
      const [x, y] = t < w ? [t, 0] : t < w + h ? [w, t - w] : t < 2 * w + h ? [t - w - h, h] : [0, t - 2 * w - h];
      return [x - w / 2, y - h / 2, z, 1];
    }
    // Every layer holds one different piece of the design.
    let x = 0, y = 0;
    if (k === 0) { x = Math.round(spread(2.3) * 9) / 9; y = Math.round(spread(2.9) * 9) / 9; }
    if (k === 1) { const a = R() * 6.283, r = 0.85 - Math.floor(R() * 4) * 0.2; x = Math.cos(a) * r; y = 0.35 + Math.sin(a) * r; }
    if (k === 2) { x = spread(2); y = -0.75 + snap(spread(0.42), 0.07); }
    if (k === 3) { x = -0.35 + spread(1.3); y = -1.15 + snap(spread(0.14), 0.07); }
    if (k === 4) { x = 0.8 + snap(spread(0.5), 0.05); y = 1.15 + snap(spread(0.35), 0.05); }
    return [x, y, z, k === 1 || k === 4 ? 1 : 0];
  });
}

/** A phone in the middle, wired to 11 restaurant locations. */
function locations(count: number) {
  const pins = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2;
    return [Math.cos(a) * 2.5, Math.sin(a) * 2.05, Math.sin(a * 3) * 0.6];
  });
  return fill(count, () => {
    const roll = R();
    if (roll < 0.2) return [...boxEdge(0.68, 1.35, 0.08), 0];
    if (roll < 0.4) {
      const row = Math.floor(R() * 6);
      const b = boxEdge(0.52, 0.12, 0);
      return [b[0], -0.95 + row * 0.38 + b[1], 0.08, row === 5 ? 1 : 0];
    }
    const p = pins[Math.floor(R() * 11)];
    if (roll < 0.72) {
      const k = R() < 0.65 ? 0.2 : 0.09;
      const b = boxEdge(k, k, k);
      return [p[0] + b[0], p[1] + b[1], p[2] + b[2], 1];
    }
    // Right-angled traces, like a board layout.
    const t = R(), mid = 0.55;
    const sx = Math.sign(p[0]) * 0.68, sy = Math.max(-1.2, Math.min(1.2, p[1] * 0.5));
    if (t < 0.4) return [sx + (p[0] * mid - sx) * (t / 0.4) , sy, 0, 0];
    if (t < 0.7) return [p[0] * mid, sy + (p[1] - sy) * ((t - 0.4) / 0.3), p[2] * ((t - 0.4) / 0.3), 0];
    return [p[0] * (mid + (0.92 - mid) * ((t - 0.7) / 0.3)), p[1], p[2], 0];
  });
}

/** A 24-hour ring feeding a neat stack of invoices. */
function ledger(count: number) {
  return fill(count, () => {
    const roll = R();
    if (roll < 0.5) {
      // One segment per hour; the lit one is when the job runs.
      const hour = Math.floor(R() * 24);
      const b = boxEdge(0.4, 0.12, 0.12);
      const a = ((hour + 0.5 + b[0]) / 24) * 6.283, r = 2.35 + b[1];
      return [Math.cos(a) * r, Math.sin(a) * r, b[2], hour === 5 ? 1 : 0];
    }
    const sheet = Math.floor(R() * 7), y = -0.9 + sheet * 0.3;
    if (R() < 0.6) { const b = boxEdge(0.95, 0.02, 0.65); return [b[0], y + b[1], b[2], sheet === 6 ? 1 : 0]; }
    return [spread(1.5), y, snap(spread(1), 0.2), sheet === 6 ? 1 : 0];
  });
}

/** Four stations joined by a belt: link, design card, approval, Shopify draft. */
function conveyor(count: number) {
  return fill(count, () => {
    if (R() < 0.22) return R() < 0.5 ? [spread(6.2), -0.74, sign() * 0.6, 0] : [snap(spread(6.2), 0.2), -0.74, spread(1.2), 0];
    const k = Math.floor(R() * 4), s = 0.34 + k * 0.11, cx = -2.35 + k * 1.5;
    const inner = R() < 0.35 ? 0.5 : 1;
    const b = boxEdge(s * inner, s * inner, s * inner);
    return [cx + b[0], -0.7 + s + b[1], b[2], k === 3 || inner < 1 ? 1 : 0];
  });
}

/** Old URLs on the left, right destinations on the right, one clean hop each. */
function redirects(count: number) {
  const n = 22;
  const map = Array.from({ length: n }, (_, i) => (i * 7) % n);
  const row = (i: number) => (i / (n - 1) - 0.5) * 4.4;
  return fill(count, () => {
    const i = Math.floor(R() * n);
    const roll = R();
    if (roll < 0.17) return [-2.1 - R() * 0.75, row(i) + sign() * 0.035, 0, 0];
    if (roll < 0.36) return [2.1 + R() * 0.75, row(i) + sign() * 0.035, 0, 1];
    const t = R(), e = t * t * (3 - 2 * t);
    return [-2.05 + t * 4.1, row(i) + (row(map[i]) - row(i)) * e, Math.sin(t * 3.14) * ((i % 5) - 2) * 0.35, t > 0.5 ? 1 : 0];
  });
}

/** A terminal prompt: >_ */
function prompt(count: number) {
  const q = 0.11;
  return fill(count, () => {
    const roll = R();
    if (roll < 0.86) {
      const t = R();
      let x = 1.15 + spread(1.8), y = -1.4 + spread(0.36);
      if (roll < 0.68) { x = -1.9 + t * 1.65 + spread(0.42); y = (roll < 0.34 ? 1 : -1) * 1.35 * (1 - t) + spread(0.36); }
      return [snap(x, q) + spread(0.02), snap(y, q) + spread(0.02), snap(spread(0.7), q), 1];
    }
    const a = snap(R() * 6.283, 6.283 / 96), r = 2.5 + R() * 0.3;
    return [Math.cos(a) * r, 0, Math.sin(a) * r, 0];
  });
}

/** A brilliant-cut stone, drawn by its facet edges. */
function gem(count: number) {
  const ring = (n: number, r: number, y: number, turn = 0) =>
    Array.from({ length: n }, (_, i) => {
      const a = ((i + turn) / n) * Math.PI * 2;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
  const table = ring(8, 1.15, 1.25), crown = ring(8, 1.75, 0.95, 0.5), girdle = ring(16, 2.2, 0.5), tip = [0, -1.9, 0];
  const edges: [number[], number[], number][] = [];
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    edges.push([table[i], table[j], 1], [table[i], crown[i], 1], [table[j], crown[i], 1]);
    edges.push([crown[i], girdle[i * 2], 0], [crown[i], girdle[i * 2 + 1], 0], [crown[i], girdle[(i * 2 + 2) % 16], 0]);
    edges.push([girdle[i * 2], tip, 0]);
  }
  for (let i = 0; i < 16; i++) edges.push([girdle[i], girdle[(i + 1) % 16], 1]);
  const size = edges.map(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]));
  const total = size.reduce((x, y) => x + y, 0);
  return fill(count, () => {
    let pick = R() * total, e = 0;
    while (e < edges.length - 1 && pick > size[e]) pick -= size[e++];
    const [a, b, tone] = edges[e], t = R();
    return [a[0] + (b[0] - a[0]) * t + spread(0.012), a[1] + (b[1] - a[1]) * t + spread(0.012), a[2] + (b[2] - a[2]) * t + spread(0.012), tone];
  });
}

/** Loose dots at the edges while the page is all text. */
function drift(count: number) {
  return fill(count, () => [(R() < 0.5 ? -1 : 1) * (5.4 + R() * 5), snap(spread(9), 0.3), spread(5) - 1, R() < 0.1 ? 1 : 0]);
}

export function word(text: string, count: number, width: number) {
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 300;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-display") || "sans-serif";
  let size = 220;
  const font = () => `800 ${size}px ${family}`;
  ctx.font = font();
  size = Math.min(size, (size * 1140) / Math.max(ctx.measureText(text).width, 1));
  ctx.font = font();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 600, 155);
  const data = ctx.getImageData(0, 0, 1200, 300).data;
  const hits: number[] = [];
  for (let y = 0; y < 300; y += 2) for (let x = 0; x < 1200; x += 2) if (data[(y * 1200 + x) * 4 + 3] > 128) hits.push(x, y);
  if (!hits.length) return drift(count);
  const k = width / 1200, q = width / 130;
  return fill(count, () => {
    const i = Math.floor(R() * (hits.length / 2)) * 2;
    return [snap((hits[i] - 600) * k, q), snap((150 - hits[i + 1]) * k, q), snap(spread(0.4), 0.2), 1];
  });
}

export function build(shape: Chapter["shape"], count: number, width: number) {
  switch (shape) {
    case "valley": return valley(count);
    case "layers": return layers(count);
    case "locations": return locations(count);
    case "ledger": return ledger(count);
    case "conveyor": return conveyor(count);
    case "redirects": return redirects(count);
    case "prompt": return prompt(count);
    case "gem": return gem(count);
    case "drift": return drift(count);
    case "word": return word("HOLA", count, width);
  }
}
