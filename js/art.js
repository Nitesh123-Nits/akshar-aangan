// Colouring pictures (tap a shape to fill it) and a free-drawing board. Nothing is uploaded; pictures can be saved as PNG.
import { confetti, pickOne } from './ui-kit.js';
import { addStar } from './progress.js';

const PALETTE = ['#ef5350', '#ff9800', '#fdd835', '#9ccc65', '#26a69a', '#42a5f5', '#5c6bc0', '#ab47bc', '#ec407a', '#8d6e63', '#212121', '#ffffff'];
const OUT = 'stroke="#2b2350" stroke-width="3" stroke-linejoin="round"';
const R = (shape) => shape.replace('/>', ` class="r" fill="#ffffff" ${OUT}/>`);

// Every picture is a list of shapes drawn back-to-front; each shape is one tappable region.
const PICTURES = [
  { id: 'house', en: 'House', hi: 'घर', art: '🏠', shapes: [
    '<rect x="0" y="230" width="300" height="70"/>', '<circle cx="250" cy="55" r="30"/>', '<rect x="60" y="130" width="180" height="120"/>',
    '<polygon points="45,135 150,50 255,135"/>', '<rect x="130" y="185" width="40" height="65"/>', '<rect x="80" y="160" width="35" height="35"/>',
    '<rect x="185" y="160" width="35" height="35"/>', '<rect x="195" y="60" width="22" height="45"/>'] },
  { id: 'flower', en: 'Flower', hi: 'फूल', art: '🌸', shapes: [
    '<rect x="140" y="150" width="20" height="140"/>', '<ellipse cx="108" cy="225" rx="38" ry="16"/>', '<ellipse cx="195" cy="200" rx="38" ry="16"/>',
    '<circle cx="150" cy="60" r="32"/>', '<circle cx="200" cy="100" r="32"/>', '<circle cx="182" cy="152" r="32"/>', '<circle cx="118" cy="152" r="32"/>',
    '<circle cx="100" cy="100" r="32"/>', '<circle cx="150" cy="108" r="30"/>'] },
  { id: 'fish', en: 'Fish', hi: 'मछली', art: '🐠', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<polygon points="215,150 285,95 285,205"/>', '<ellipse cx="140" cy="150" rx="105" ry="68"/>',
    '<polygon points="110,88 150,40 175,92"/>', '<circle cx="85" cy="135" r="13"/>', '<circle cx="45" cy="250" r="14"/>', '<circle cx="85" cy="270" r="9"/>'] },
  { id: 'butterfly', en: 'Butterfly', hi: 'तितली', art: '🦋', shapes: [
    '<ellipse cx="90" cy="110" rx="75" ry="60"/>', '<ellipse cx="210" cy="110" rx="75" ry="60"/>', '<ellipse cx="100" cy="195" rx="55" ry="45"/>',
    '<ellipse cx="200" cy="195" rx="55" ry="45"/>', '<rect x="138" y="70" width="24" height="170" rx="12"/>', '<circle cx="150" cy="60" r="20"/>',
    '<circle cx="85" cy="105" r="22"/>', '<circle cx="215" cy="105" r="22"/>'] },
  { id: 'rocket', en: 'Rocket', hi: 'रॉकेट', art: '🚀', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<polygon points="120,210 150,285 180,210"/>', '<polygon points="105,170 55,235 105,225"/>',
    '<polygon points="195,170 245,235 195,225"/>', '<path d="M150 20 C205 60 205 150 195 215 L105 215 C95 150 95 60 150 20 Z"/>', '<circle cx="150" cy="110" r="28"/>',
    '<rect x="105" y="195" width="90" height="22"/>', '<circle cx="45" cy="45" r="10"/>', '<circle cx="255" cy="70" r="8"/>'] },
  { id: 'tree', en: 'Tree', hi: 'पेड़', art: '🌳', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="0" y="240" width="300" height="60"/>', '<circle cx="245" cy="50" r="28"/>',
    '<rect x="130" y="150" width="40" height="110"/>', '<circle cx="150" cy="95" r="62"/>', '<circle cx="95" cy="140" r="44"/>', '<circle cx="205" cy="140" r="44"/>',
    '<circle cx="130" cy="85" r="9"/>', '<circle cx="175" cy="115" r="9"/>', '<circle cx="100" cy="145" r="9"/>'] },
  { id: 'icecream', en: 'Ice cream', hi: 'आइसक्रीम', art: '🍦', shapes: [
    '<polygon points="90,150 210,150 150,285"/>', '<circle cx="150" cy="115" r="55"/>', '<circle cx="108" cy="135" r="38"/>', '<circle cx="192" cy="135" r="38"/>',
    '<circle cx="150" cy="55" r="18"/>', '<circle cx="130" cy="105" r="7"/>', '<circle cx="172" cy="120" r="7"/>'] },
];
const svgOf = (pic) => `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" class="cpic" role="img" aria-label="${pic.en} to colour">
  <rect width="300" height="300" fill="#fffdf6"/>${pic.shapes.map(R).join('')}</svg>`;

function download(canvas, name) {
  const a = document.createElement('a');
  a.download = `${name}.png`; a.href = canvas.toDataURL('image/png');
  document.body.append(a); a.click(); a.remove();
}

export function artViews({ app, backBtn, $, renderStars }) {
  const swatches = (cur) => PALETTE.map((c) => `<button class="sw${c === cur ? ' on' : ''}" data-c="${c}" style="--c:${c}" aria-label="Colour ${c}"></button>`).join('');

  /* ---------- Colouring ---------- */
  function colour(id = 'house') {
    backBtn.hidden = false;
    const pic = PICTURES.find((p) => p.id === id) || PICTURES[0];
    let cur = PALETTE[0]; const undo = []; let rewarded = false;
    const sec = $(`<section class="artpg">
      <h2 class="title">रंग भरो <span>Colouring</span></h2>
      <div class="chips">${PICTURES.map((p) => `<a class="chip${p.id === pic.id ? ' on' : ''}" href="#/colour/${p.id}">${p.art} ${p.en}</a>`).join('')}</div>
      <div class="canvaswrap">${svgOf(pic)}</div>
      <div class="swatches big">${swatches(cur)}</div>
      <div class="tools">
        <button data-a="undo">↩️ Undo</button><button data-a="magic">🎲 Surprise colours</button>
        <button data-a="clear">🧽 Clear</button><button data-a="save">💾 Save</button>
      </div></section>`);
    app.replaceChildren(sec);
    const svg = sec.querySelector('svg'); const regions = [...svg.querySelectorAll('.r')];
    const praise = () => { if (!rewarded && regions.every((r) => r.getAttribute('fill') !== '#ffffff')) { rewarded = true; addStar(); renderStars(); confetti(); } };
    svg.addEventListener('click', (e) => {
      const r = e.target.closest('.r'); if (!r) return;
      undo.push([r, r.getAttribute('fill')]); r.setAttribute('fill', cur); praise();
    });
    sec.querySelector('.swatches').addEventListener('click', (e) => {
      const b = e.target.closest('.sw'); if (!b) return;
      cur = b.dataset.c; sec.querySelectorAll('.swatches .sw').forEach((x) => x.classList.toggle('on', x === b));
    });
    sec.querySelector('.tools').addEventListener('click', (e) => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'undo') { const u = undo.pop(); if (u) u[0].setAttribute('fill', u[1]); }
      if (a === 'clear') { undo.length = 0; regions.forEach((r) => r.setAttribute('fill', '#ffffff')); }
      if (a === 'magic') { regions.forEach((r) => { undo.push([r, r.getAttribute('fill')]); r.setAttribute('fill', pickOne(PALETTE.slice(0, 10))); }); praise(); }
      if (a === 'save') {
        const img = new Image();
        const xml = new XMLSerializer().serializeToString(svg);
        img.onload = () => {
          const c = document.createElement('canvas'); c.width = c.height = 900;
          c.getContext('2d').drawImage(img, 0, 0, 900, 900); download(c, `akshar-aangan-${pic.id}`);
        };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
      }
    });
  }

  /* ---------- Free drawing ---------- */
  function draw() {
    backBtn.hidden = false;
    const W = 900, H = 600;
    const STAMPS = ['⭐', '❤️', '🌈', '🦋', '🌸', '🐶', '🐱', '🚀', '☀️', '🎈'];
    const st = { tool: 'pen', color: PALETTE[5], size: 10, stamp: STAMPS[0] };
    const sec = $(`<section class="artpg">
      <h2 class="title">चित्र बनाओ <span>Draw</span></h2>
      <div class="canvaswrap"><canvas width="${W}" height="${H}" aria-label="Drawing board"></canvas></div>
      <div class="swatches big">${swatches(st.color)}</div>
      <div class="tools" data-g="tool">
        <button class="on" data-t="pen">✏️ Pen</button><button data-t="rainbow">🌈 Rainbow</button>
        <button data-t="eraser">🧽 Eraser</button><button data-t="stamp">⭐ Stamp</button>
      </div>
      <div class="tools" data-g="size">
        <button data-s="5">• Thin</button><button class="on" data-s="10">● Medium</button><button data-s="22">⬤ Thick</button>
      </div>
      <div class="stamps" hidden>${STAMPS.map((e, i) => `<button class="${i === 0 ? 'on' : ''}" data-e="${e}">${e}</button>`).join('')}</div>
      <div class="tools"><button data-a="undo">↩️ Undo</button><button data-a="clear">🗑️ Clear</button><button data-a="save">💾 Save</button></div>
    </section>`);
    app.replaceChildren(sec);
    const cv = sec.querySelector('canvas'); const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); ctx.lineCap = ctx.lineJoin = 'round';
    const hist = []; const snap = () => { hist.push(ctx.getImageData(0, 0, W, H)); if (hist.length > 25) hist.shift(); };
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    let down = false, last = null, hue = 0;
    cv.style.touchAction = 'none';
    cv.addEventListener('pointerdown', (e) => {
      e.preventDefault(); cv.setPointerCapture(e.pointerId); snap();
      const [x, y] = pos(e);
      if (st.tool === 'stamp') { ctx.font = `${st.size * 5 + 20}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(st.stamp, x, y); return; }
      down = true; last = [x, y]; line(x, y, x, y);
    });
    function line(x0, y0, x1, y1) {
      ctx.lineWidth = st.tool === 'eraser' ? st.size * 2 : st.size;
      ctx.strokeStyle = st.tool === 'eraser' ? '#ffffff' : st.tool === 'rainbow' ? `hsl(${(hue = (hue + 6) % 360)} 90% 55%)` : st.color;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 + 0.01, y1); ctx.stroke();
    }
    cv.addEventListener('pointermove', (e) => { if (!down) return; const [x, y] = pos(e); line(last[0], last[1], x, y); last = [x, y]; });
    const end = () => { down = false; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    const group = (sel, attr, fn) => sec.querySelector(sel).addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; fn(b.dataset[attr]);
      sec.querySelectorAll(`${sel} button`).forEach((x) => x.classList.toggle('on', x === b));
    });
    group('[data-g="tool"]', 't', (t) => { st.tool = t; sec.querySelector('.stamps').hidden = t !== 'stamp'; });
    group('[data-g="size"]', 's', (v) => { st.size = Number(v); });
    group('.stamps', 'e', (v) => { st.stamp = v; });
    sec.querySelector('.swatches').addEventListener('click', (e) => {
      const b = e.target.closest('.sw'); if (!b) return; st.color = b.dataset.c;
      if (st.tool === 'eraser' || st.tool === 'stamp') { st.tool = 'pen'; sec.querySelectorAll('[data-g="tool"] button').forEach((x) => x.classList.toggle('on', x.dataset.t === 'pen')); sec.querySelector('.stamps').hidden = true; }
      sec.querySelectorAll('.swatches .sw').forEach((x) => x.classList.toggle('on', x === b));
    });
    sec.addEventListener('click', (e) => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'undo') { const h = hist.pop(); if (h) ctx.putImageData(h, 0, 0); }
      if (a === 'clear') { snap(); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); }
      if (a === 'save') download(cv, 'akshar-aangan-drawing');
    });
  }
  return { colour, draw };
}
