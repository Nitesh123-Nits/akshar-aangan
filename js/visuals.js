// HTML/SVG picture builders for lessons. Each returns markup that sits inside a flex ".vis" container.

const grp = (n, pic, gone = 0) =>
  `<span class="grp">${Array.from({ length: n }, (_, i) => `<i class="${i >= n - gone ? 'gone' : ''}">${pic}</i>`).join('')}</span>`;

export const dots = (n, pic = '🍎') => grp(n, pic);
export const addPic = (a, b, pic) => `${grp(a, pic)}<b>+</b>${grp(b, pic)}`;
/** Subtraction: the last `b` pictures are greyed out ("taken away"). */
export const subPic = (a, b, pic) => grp(a, pic, b);
export const big = (text) => `<span class="bigtxt">${text}</span>`;

/** Two labelled groups, A and B, to compare. */
export const cmp = (a, b, pic = '🍎') =>
  `<div class="cmp"><div><small>A</small>${grp(a, pic)}</div><div><small>B</small>${grp(b, pic)}</div></div>`;

/** Number strip. Use '?' for a missing number; `mark` highlights one. */
export const seq = (list, mark) =>
  list.map((x) => `<span class="nchip${x === mark || x === '?' ? ' hi' : ''}">${x}</span>`).join('');

export const chips = (list) => list.map((x) => `<span class="nchip">${x}</span>`).join('');

/** n pictures arranged in pairs; an odd one out stays alone. */
export const pairs = (n, pic) => {
  const p = Array.from({ length: Math.floor(n / 2) }, () => `<span class="pair"><i>${pic}</i><i>${pic}</i></span>`);
  if (n % 2) p.push(`<span class="pair odd"><i>${pic}</i></span>`);
  return p.join('');
};

/** Place-value blocks: hundreds (squares), tens (rods), ones (cubes). */
export const blocks = (h, t, o) =>
  `<div class="blk">${'<span class="hund"></span>'.repeat(h)}${'<span class="ten"></span>'.repeat(t)}<span class="ones">${'<span class="one"></span>'.repeat(o)}</span></div>`;

/** Groups of equal size, e.g. 3 groups of 4. */
export const groups = (g, per, pic) =>
  Array.from({ length: g }, () => `<span class="gbox">${grp(per, pic)}</span>`).join('');

export const array = (rows, cols, pic) =>
  `<div class="arr" style="grid-template-columns:repeat(${cols},1fr)">${Array.from({ length: rows * cols }, () => `<i>${pic}</i>`).join('')}</div>`;

/** `plates` plates each holding total/plates items (for sharing / division). */
export const plates = (total, count, pic) =>
  Array.from({ length: count }, () => `<span class="plate">${grp(total / count, pic)}</span>`).join('');

export const coins = (values) => values.map((v) => `<span class="coin c${v}">₹${v}</span>`).join('');

/** Pie with `parts` equal slices, `shaded` of them coloured. */
export const frac = (parts, shaded) => {
  const pct = (shaded / parts) * 100;
  const cut = 360 / parts;
  return `<span class="pie" role="img" aria-label="${shaded} of ${parts} parts shaded" style="background:repeating-conic-gradient(#2b2350 0 1.2deg, transparent 1.2deg ${cut}deg), conic-gradient(#ff7a59 0 ${pct}%, #fff ${pct}% 100%)"></span>`;
};

const polar = (cx, cy, r, deg) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];

/** Analogue clock showing h:m. */
export function clock(h, m) {
  const nums = Array.from({ length: 12 }, (_, i) => {
    const [x, y] = polar(60, 60, 43, (i + 1) * 30);
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700">${i + 1}</text>`;
  }).join('');
  const hand = (deg, len, w, color) => {
    const [x, y] = polar(60, 60, len, deg);
    return `<line x1="60" y1="60" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  };
  return `<svg class="svgv" viewBox="0 0 120 120" width="190" height="190" role="img" aria-label="Clock showing ${h}:${String(m).padStart(2, '0')}">
    <circle cx="60" cy="60" r="56" fill="#fff" stroke="#7c5cff" stroke-width="4"/>${nums}
    ${hand(((h % 12) * 30) + m * 0.5, 26, 5, '#2b2350')}${hand(m * 6, 40, 3, '#ff7a59')}
    <circle cx="60" cy="60" r="3.5" fill="#2b2350"/></svg>`;
}

const FILL = { circle: '#ff7a59', square: '#4da3ff', triangle: '#2ecc71', rect: '#f2c94c' };
export function shape(kind, size = 100) {
  const f = FILL[kind];
  const body = {
    circle: `<circle cx="50" cy="50" r="40" fill="${f}"/>`,
    square: `<rect x="14" y="14" width="72" height="72" fill="${f}"/>`,
    triangle: `<polygon points="50,10 92,86 8,86" fill="${f}"/>`,
    rect: `<rect x="4" y="26" width="92" height="48" fill="${f}"/>`,
  }[kind];
  return `<svg class="svgv" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${kind}">${body}</svg>`;
}

/** Rectangle with side lengths labelled (for perimeter). */
export function rectSides(w, h) {
  const u = 22;
  const W = w * u;
  const H = h * u;
  return `<svg class="svgv" viewBox="0 0 ${W + 50} ${H + 50}" width="${W + 50}" height="${H + 50}" role="img" aria-label="Rectangle ${w} by ${h}">
    <rect x="25" y="25" width="${W}" height="${H}" fill="#e7f0ff" stroke="#4da3ff" stroke-width="4"/>
    <text x="${25 + W / 2}" y="16" text-anchor="middle" font-weight="800" font-size="16">${w}</text>
    <text x="${25 + W / 2}" y="${H + 44}" text-anchor="middle" font-weight="800" font-size="16">${w}</text>
    <text x="10" y="${25 + H / 2}" text-anchor="middle" dominant-baseline="central" font-weight="800" font-size="16">${h}</text>
    <text x="${W + 40}" y="${25 + H / 2}" text-anchor="middle" dominant-baseline="central" font-weight="800" font-size="16">${h}</text></svg>`;
}

/** 3-4-5 right triangle with sides labelled. */
export const triangle345 = () =>
  `<svg class="svgv" viewBox="0 0 170 125" width="200" height="147" role="img" aria-label="Triangle with sides 3, 4 and 5">
    <polygon points="25,105 145,105 25,15" fill="#e8ffe9" stroke="#2ecc71" stroke-width="4"/>
    <text x="85" y="122" text-anchor="middle" font-weight="800" font-size="16">4</text>
    <text x="10" y="62" text-anchor="middle" font-weight="800" font-size="16">3</text>
    <text x="92" y="52" text-anchor="middle" font-weight="800" font-size="16">5</text></svg>`;
