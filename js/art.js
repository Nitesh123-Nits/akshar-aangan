// Colouring pictures (tap a shape to fill it) and a free-drawing board. Nothing is uploaded; pictures can be saved as PNG.
import { confetti, pickOne } from './ui-kit.js';
import { addStar } from './progress.js';

const PALETTE = ['#ef5350', '#ff7043', '#ff9800', '#fdd835', '#c0ca33', '#9ccc65', '#43a047', '#26a69a', '#26c6da', '#42a5f5', '#1e88e5', '#5c6bc0',
  '#ab47bc', '#ec407a', '#f48fb1', '#ffcc80', '#a1887f', '#8d6e63', '#6d4c41', '#bdbdbd', '#757575', '#212121', '#e1f5fe', '#ffffff'];
const OUT = 'stroke="#2b2350" stroke-width="3" stroke-linejoin="round"';
const R = (shape) => (shape[0] === '!' ? shape.slice(1).replace('/>', ` fill="none" ${OUT} stroke-linecap="round"/>`) : shape.replace('/>', ` class="r" fill="#ffffff" ${OUT}/>`));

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
  { id: 'car', en: 'Car', hi: 'कार', art: '🚗', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="0" y="245" width="300" height="55"/>', '<polygon points="75,150 112,98 192,98 228,150"/>',
    '<rect x="25" y="148" width="250" height="68" rx="16"/>', '<polygon points="95,148 120,110 148,110 148,148"/>', '<polygon points="158,110 184,110 212,148 158,148"/>',
    '<circle cx="85" cy="218" r="30"/>', '<circle cx="215" cy="218" r="30"/>', '<circle cx="85" cy="218" r="11"/>', '<circle cx="215" cy="218" r="11"/>', '<circle cx="262" cy="172" r="9"/>'] },
  { id: 'bus', en: 'Bus', hi: 'बस', art: '🚌', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="0" y="250" width="300" height="50"/>', '<rect x="20" y="70" width="260" height="150" rx="18"/>',
    '<rect x="35" y="88" width="45" height="48"/>', '<rect x="90" y="88" width="45" height="48"/>', '<rect x="145" y="88" width="45" height="48"/>', '<rect x="200" y="88" width="65" height="130"/>',
    '<rect x="20" y="160" width="175" height="16"/>', '<circle cx="80" cy="225" r="27"/>', '<circle cx="220" cy="225" r="27"/>'] },
  { id: 'boat', en: 'Boat', hi: 'नाव', art: '⛵', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<circle cx="250" cy="50" r="28"/>', '<rect x="0" y="205" width="300" height="95"/>', '<polygon points="148,30 148,170 68,170"/>',
    '<polygon points="158,60 158,170 232,170"/>', '<polygon points="40,178 260,178 226,238 74,238"/>', '<rect x="145" y="25" width="8" height="160"/>'] },
  { id: 'apple', en: 'Apple', hi: 'सेब', art: '🍎', shapes: [
    '<rect x="143" y="45" width="14" height="55"/>', '<path d="M150 92 C65 55 18 150 60 220 C85 268 125 268 150 250 C175 268 215 268 240 220 C282 150 235 55 150 92 Z"/>',
    '<path d="M158 82 C170 30 220 28 232 45 C222 85 185 95 158 82 Z"/>', '<circle cx="96" cy="140" r="13"/>'] },
  { id: 'strawberry', en: 'Strawberry', hi: 'स्ट्रॉबेरी', art: '🍓', shapes: [
    '<path d="M150 275 C55 225 45 130 70 100 C100 70 200 70 230 100 C255 130 245 225 150 275 Z"/>', '<path d="M150 92 L108 52 L135 95 L98 88 L140 108 L150 98 L160 108 L202 88 L165 95 L192 52 Z"/>',
    '<ellipse cx="112" cy="145" rx="7" ry="10"/>', '<ellipse cx="188" cy="145" rx="7" ry="10"/>', '<ellipse cx="150" cy="180" rx="7" ry="10"/>', '<ellipse cx="118" cy="205" rx="7" ry="10"/>', '<ellipse cx="182" cy="205" rx="7" ry="10"/>'] },
  { id: 'snowman', en: 'Snowman', hi: 'हिममानव', art: '⛄', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="0" y="245" width="300" height="55"/>', '<circle cx="150" cy="195" r="56"/>', '<circle cx="150" cy="108" r="40"/>',
    '<rect x="122" y="45" width="56" height="38"/>', '<rect x="105" y="80" width="90" height="10"/>', '<polygon points="150,108 190,116 150,124"/>', '<rect x="112" y="142" width="76" height="15"/>',
    '<circle cx="150" cy="185" r="6"/>', '<circle cx="150" cy="212" r="6"/>', '<circle cx="135" cy="98" r="5"/>', '<circle cx="165" cy="98" r="5"/>'] },
  { id: 'castle', en: 'Castle', hi: 'किला', art: '🏰', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="0" y="250" width="300" height="50"/>', '<rect x="55" y="130" width="190" height="120"/>', '<rect x="28" y="95" width="52" height="155"/>',
    '<rect x="220" y="95" width="52" height="155"/>', '<polygon points="18,95 54,40 90,95"/>', '<polygon points="210,95 246,40 282,95"/>', '<rect x="122" y="180" width="56" height="70" rx="26"/>', '<circle cx="150" cy="150" r="14"/>'] },
  { id: 'sun', en: 'Sunny day', hi: 'धूप', art: '☀️', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<circle cx="150" cy="105" r="52"/>', '<ellipse cx="58" cy="62" rx="42" ry="20"/>', '<ellipse cx="248" cy="78" rx="44" ry="22"/>',
    '<path d="M0 300 L0 215 Q90 150 190 225 L300 205 L300 300 Z"/>', '<path d="M0 300 L0 260 Q120 215 300 265 L300 300 Z"/>'] },
  { id: 'kite', en: 'Kite', hi: 'पतंग', art: '🪁', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<polygon points="150,25 232,115 150,115"/>', '<polygon points="232,115 150,225 150,115"/>', '<polygon points="150,225 68,115 150,115"/>', '<polygon points="68,115 150,25 150,115"/>',
    '<ellipse cx="160" cy="248" rx="16" ry="9"/>', '<ellipse cx="145" cy="270" rx="16" ry="9"/>', '<ellipse cx="160" cy="291" rx="16" ry="9"/>'] },
  { id: 'cupcake', en: 'Cupcake', hi: 'कपकेक', art: '🧁', shapes: [
    '<ellipse cx="150" cy="278" rx="110" ry="16"/>', '<polygon points="78,172 222,172 196,272 104,272"/>', '<path d="M68 178 C58 130 98 112 108 92 C118 50 182 50 192 92 C202 112 242 130 232 178 Z"/>', '<circle cx="150" cy="52" r="17"/>',
    '<rect x="100" y="135" width="16" height="8"/>', '<rect x="150" y="120" width="16" height="8"/>', '<rect x="188" y="145" width="16" height="8"/>'] },
  { id: 'umbrella', en: 'Umbrella', hi: 'छाता', art: '☂️', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="144" y="150" width="12" height="105" rx="6"/>', '<path d="M150 150 L30 150 A120 120 0 0 1 65 65 Z"/>', '<path d="M150 150 L65 65 A120 120 0 0 1 150 30 Z"/>',
    '<path d="M150 150 L150 30 A120 120 0 0 1 235 65 Z"/>', '<path d="M150 150 L235 65 A120 120 0 0 1 270 150 Z"/>', '<circle cx="150" cy="28" r="7"/>', '<ellipse cx="60" cy="230" rx="6" ry="12"/>', '<ellipse cx="240" cy="215" rx="6" ry="12"/>'] },
  { id: 'robot', en: 'Robot', hi: 'रोबोट', art: '🤖', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="145" y="22" width="10" height="32"/>', '<circle cx="150" cy="20" r="11"/>', '<rect x="40" y="158" width="36" height="84" rx="12"/>', '<rect x="224" y="158" width="36" height="84" rx="12"/>',
    '<rect x="82" y="152" width="136" height="104" rx="12"/>', '<rect x="100" y="258" width="38" height="34"/>', '<rect x="162" y="258" width="38" height="34"/>', '<rect x="90" y="52" width="120" height="92" rx="16"/>',
    '<circle cx="124" cy="90" r="15"/>', '<circle cx="176" cy="90" r="15"/>', '<rect x="122" y="116" width="56" height="12" rx="6"/>', '<circle cx="150" cy="205" r="22"/>'] },
  { id: 'owl', en: 'Owl', hi: 'उल्लू', art: '🦉', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="0" y="262" width="300" height="38"/>', '<ellipse cx="62" cy="185" rx="24" ry="55"/>', '<ellipse cx="238" cy="185" rx="24" ry="55"/>', '<ellipse cx="150" cy="170" rx="92" ry="105"/>',
    '<ellipse cx="150" cy="200" rx="58" ry="68"/>', '<polygon points="70,55 118,92 78,108"/>', '<polygon points="230,55 182,92 222,108"/>', '<circle cx="113" cy="125" r="29"/>', '<circle cx="187" cy="125" r="29"/>',
    '<circle cx="113" cy="125" r="11"/>', '<circle cx="187" cy="125" r="11"/>', '<polygon points="150,135 134,162 166,162"/>', '<rect x="112" y="268" width="28" height="12"/>', '<rect x="160" y="268" width="28" height="12"/>'] },
  { id: 'cat', en: 'Cat', hi: 'बिल्ली', art: '🐱', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<polygon points="62,100 72,22 132,74"/>', '<polygon points="238,100 228,22 168,74"/>', '<circle cx="150" cy="165" r="100"/>',
    '<ellipse cx="150" cy="208" rx="40" ry="28"/>', '<circle cx="110" cy="150" r="17"/>', '<circle cx="190" cy="150" r="17"/>', '<polygon points="138,180 162,180 150,196"/>',
    '!<path d="M150 196 L150 212 M150 212 Q135 228 120 218 M150 212 Q165 228 180 218"/>', '!<path d="M30 175 L100 190 M30 210 L100 205 M270 175 L200 190 M270 210 L200 205"/>'] },
  { id: 'rainbow', en: 'Rainbow', hi: 'इंद्रधनुष', art: '🌈', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<path d="M20 235 A130 130 0 0 1 280 235 L255 235 A105 105 0 0 0 45 235 Z"/>', '<path d="M45 235 A105 105 0 0 1 255 235 L230 235 A80 80 0 0 0 70 235 Z"/>',
    '<path d="M70 235 A80 80 0 0 1 230 235 L205 235 A55 55 0 0 0 95 235 Z"/>', '<path d="M95 235 A55 55 0 0 1 205 235 L180 235 A30 30 0 0 0 120 235 Z"/>', '<path d="M120 235 A30 30 0 0 1 180 235 Z"/>',
    '<ellipse cx="42" cy="250" rx="42" ry="24"/>', '<ellipse cx="258" cy="250" rx="42" ry="24"/>'] },
  { id: 'ladybug', en: 'Ladybug', hi: 'लेडीबग', art: '🐞', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<path d="M150 80 A100 100 0 0 0 150 280 Z"/>', '<path d="M150 80 A100 100 0 0 1 150 280 Z"/>', '<circle cx="150" cy="75" r="40"/>',
    '<circle cx="105" cy="165" r="16"/>', '<circle cx="195" cy="165" r="16"/>', '<circle cx="118" cy="225" r="13"/>', '<circle cx="182" cy="225" r="13"/>', '!<path d="M135 40 Q125 15 105 12 M165 40 Q175 15 195 12"/>'] },
  { id: 'mushroom', en: 'Mushroom', hi: 'मशरूम', art: '🍄', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="0" y="255" width="300" height="45"/>', '<rect x="112" y="150" width="76" height="110" rx="22"/>', '<path d="M28 165 C28 52 272 52 272 165 Z"/>',
    '<circle cx="98" cy="125" r="17"/>', '<circle cx="160" cy="100" r="19"/>', '<circle cx="218" cy="132" r="14"/>'] },
  { id: 'pineapple', en: 'Pineapple', hi: 'अनानास', art: '🍍', shapes: [
    '<polygon points="105,115 98,45 140,80"/>', '<polygon points="135,112 150,15 165,112"/>', '<polygon points="195,115 202,45 160,80"/>', '<ellipse cx="150" cy="198" rx="68" ry="90"/>',
    '!<path d="M100 150 L200 250 M200 150 L100 250 M85 200 L215 200"/>'] },
  { id: 'elephant', en: 'Elephant', hi: 'हाथी', art: '🐘', shapes: [
    '<rect x="0" y="0" width="300" height="300"/>', '<rect x="0" y="255" width="300" height="45"/>', '<circle cx="85" cy="125" r="55"/>', '<ellipse cx="175" cy="180" rx="95" ry="68"/>', '<circle cx="85" cy="135" r="45"/>',
    '<rect x="105" y="215" width="35" height="55" rx="10"/>', '<rect x="195" y="215" width="35" height="55" rx="10"/>', '<path d="M60 165 C45 205 40 240 62 255 L82 252 C72 235 78 205 92 175 Z"/>', '<circle cx="98" cy="125" r="7"/>'] },
];
const svgOf = (pic) => `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" class="cpic" role="img" aria-label="${pic.en} to colour">
  <rect width="300" height="300" fill="#fffdf6"/>${pic.shapes.map(R).join('')}</svg>`;

function download(canvas, name) {
  const a = document.createElement('a');
  a.download = `${name}.png`; a.href = canvas.toDataURL('image/png');
  document.body.append(a); a.click(); a.remove();
}

const STAMPS = {
  '🐶 Animals': ['🐶', '🐱', '🐰', '🦁', '🐯', '🐼', '🐘', '🦒', '🐒', '🐸', '🐢', '🐠', '🐙', '🦋', '🐝', '🦜'],
  '🌸 Nature': ['🌸', '🌻', '🌹', '🌳', '🌴', '🍄', '🌈', '☀️', '🌙', '⭐', '☁️', '⛰️', '🔥', '❄️', '💧', '🍀'],
  '🍎 Food': ['🍎', '🍌', '🍇', '🍓', '🍉', '🍍', '🥕', '🌽', '🍕', '🍔', '🍦', '🧁', '🍪', '🍩', '🥛', '🍫'],
  '🚗 Things': ['🚗', '🚌', '🚂', '✈️', '🚀', '🚢', '🚲', '🏠', '🏰', '🎈', '🎁', '⚽', '🪁', '🎸', '👑', '🔔'],
  '😀 Faces': ['😀', '😍', '😎', '🥳', '😴', '🤖', '👻', '🦄', '❤️', '💙', '💛', '💚', '✨', '🎉', '👍', '🙏'],
};
const TOOLS = [
  ['pen', '✏️', 'Pen'], ['spray', '🖌️', 'Spray'], ['rainbow', '🌈', 'Rainbow'], ['eraser', '🧽', 'Eraser'], ['fill', '🪣', 'Fill'],
  ['line', '📏', 'Line'], ['rect', '⬛', 'Square'], ['circle', '⚪', 'Circle'], ['tri', '🔺', 'Triangle'], ['star', '⭐', 'Star'], ['heart', '❤️', 'Heart'], ['stamp', '🙂', 'Stamp'],
];

export function artViews({ app, backBtn, $, renderStars }) {
  const swatches = (cur) => PALETTE.map((c) => `<button class="sw${c === cur ? ' on' : ''}" data-c="${c}" style="--c:${c}" aria-label="Colour ${c}"></button>`).join('')
    + `<label class="sw pick" title="Make your own colour" aria-label="Pick any colour">🎨<input type="color" value="#7c5cff"></label>`;
  // One colour palette handler for both pages: swatches or the colour wheel call back with the chosen colour.
  const wirePalette = (root, onPick) => {
    const bar = root.querySelector('.swatches');
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('button.sw'); if (!b) return;
      bar.querySelectorAll('.sw').forEach((x) => x.classList.toggle('on', x === b)); onPick(b.dataset.c);
    });
    bar.querySelector('input[type=color]').addEventListener('input', (e) => {
      bar.querySelectorAll('.sw').forEach((x) => x.classList.remove('on')); bar.querySelector('.pick').classList.add('on'); onPick(e.target.value);
    });
  };

  /* ---------- Colouring ---------- */
  function colour(id = 'house') {
    backBtn.hidden = false;
    const pic = PICTURES.find((p) => p.id === id) || PICTURES[0];
    let cur = PALETTE[0]; const undo = []; let rewarded = false;
    const sec = $(`<section class="artpg">
      <h2 class="title">रंग भरो <span>Colouring · ${PICTURES.length} pictures</span></h2>
      <div class="picks" role="list">${PICTURES.map((p) => `<a role="listitem" class="pk${p.id === pic.id ? ' on' : ''}" href="#/colour/${p.id}" aria-label="${p.en}"><span>${p.art}</span><small>${p.en}</small></a>`).join('')}</div>
      <div class="canvaswrap">${svgOf(pic)}</div>
      <div class="swatches big">${swatches(cur)}</div>
      <div class="tools">
        <button data-a="undo">↩️ Undo</button><button data-a="magic">🎲 Surprise colours</button>
        <button data-a="clear">🧽 Clear</button><button data-a="save">💾 Save</button>
      </div></section>`);
    app.replaceChildren(sec);
    sec.querySelector('.pk.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    const svg = sec.querySelector('svg'); const regions = [...svg.querySelectorAll('.r')];
    const praise = () => { if (!rewarded && regions.every((r) => r.getAttribute('fill') !== '#ffffff')) { rewarded = true; addStar(); renderStars(); confetti(); } };
    svg.addEventListener('click', (e) => {
      const r = e.target.closest('.r'); if (!r) return;
      undo.push([r, r.getAttribute('fill')]); r.setAttribute('fill', cur); praise();
    });
    wirePalette(sec, (c) => { cur = c; });
    sec.querySelector('.tools').addEventListener('click', (e) => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'undo') { const u = undo.pop(); if (u) u[0].setAttribute('fill', u[1]); }
      if (a === 'clear') { undo.length = 0; regions.forEach((r) => r.setAttribute('fill', '#ffffff')); }
      if (a === 'magic') { regions.forEach((r) => { undo.push([r, r.getAttribute('fill')]); r.setAttribute('fill', pickOne(PALETTE.slice(0, 20))); }); praise(); }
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
    const groups = Object.keys(STAMPS);
    const st = { tool: 'pen', color: '#1e88e5', size: 10, filled: true, group: groups[0], stamp: STAMPS[groups[0]][0] };
    const sec = $(`<section class="artpg">
      <h2 class="title">चित्र बनाओ <span>Draw</span></h2>
      <div class="canvaswrap"><canvas width="${W}" height="${H}" aria-label="Drawing board"></canvas></div>
      <div class="swatches big">${swatches(st.color)}</div>
      <div class="tools tl" data-g="tool">${TOOLS.map(([t, ic, n]) => `<button class="${t === 'pen' ? 'on' : ''}" data-t="${t}" title="${n}"><span>${ic}</span><small>${n}</small></button>`).join('')}</div>
      <div class="tools" data-g="size">
        <button data-s="4">• Thin</button><button class="on" data-s="10">● Medium</button><button data-s="22">⬤ Thick</button>
        <button data-a="fillmode" class="on">▣ Solid shapes</button>
      </div>
      <div class="stamppane" hidden>
        <div class="tools" data-g="grp">${groups.map((g, i) => `<button class="${i === 0 ? 'on' : ''}" data-k="${g}">${g}</button>`).join('')}</div>
        <div class="stamps" data-g="stamp"></div>
      </div>
      <div class="tools"><button data-a="undo">↩️ Undo</button><button data-a="clear">🗑️ Clear</button><button data-a="save">💾 Save</button></div>
    </section>`);
    app.replaceChildren(sec);
    const cv = sec.querySelector('canvas'); const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); ctx.lineCap = ctx.lineJoin = 'round';
    const hist = []; const snap = () => { hist.push(ctx.getImageData(0, 0, W, H)); if (hist.length > 25) hist.shift(); };
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    const SHAPES = new Set(['line', 'rect', 'circle', 'tri', 'star', 'heart']);
    let down = false, last = null, start = null, base = null, hue = 0;
    cv.style.touchAction = 'none';

    const paintStamps = () => {
      sec.querySelector('[data-g="stamp"]').innerHTML = STAMPS[st.group].map((e) => `<button class="${e === st.stamp ? 'on' : ''}" data-e="${e}">${e}</button>`).join('');
    };
    paintStamps();

    // Flood fill: paints the area under the finger with the chosen colour (small gaps in outlines are tolerated).
    function flood(x, y) {
      const img = ctx.getImageData(0, 0, W, H); const d = img.data;
      const px = Math.floor(x), py = Math.floor(y); const at = (px + py * W) * 4;
      const t = [d[at], d[at + 1], d[at + 2]];
      const tmp = document.createElement('canvas').getContext('2d'); tmp.fillStyle = st.color; tmp.fillRect(0, 0, 1, 1);
      const [r, g, b] = tmp.getImageData(0, 0, 1, 1).data;
      if (Math.abs(t[0] - r) + Math.abs(t[1] - g) + Math.abs(t[2] - b) < 6) return;
      const near = (i) => Math.abs(d[i] - t[0]) + Math.abs(d[i + 1] - t[1]) + Math.abs(d[i + 2] - t[2]) < 48;
      const stack = [[px, py]];
      while (stack.length) {
        let [cx, cy] = stack.pop();
        let i = (cx + cy * W) * 4;
        while (cy >= 0 && near((cx + cy * W) * 4)) cy--;
        cy++; let l = false, rr = false;
        while (cy < H && near((cx + cy * W) * 4)) {
          i = (cx + cy * W) * 4; d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
          if (cx > 0) { const n = near((cx - 1 + cy * W) * 4); if (n && !l) { stack.push([cx - 1, cy]); l = true; } else if (!n) l = false; }
          if (cx < W - 1) { const n = near((cx + 1 + cy * W) * 4); if (n && !rr) { stack.push([cx + 1, cy]); rr = true; } else if (!n) rr = false; }
          cy++;
        }
      }
      ctx.putImageData(img, 0, 0);
    }

    function shape(kind, x0, y0, x1, y1) {
      ctx.lineWidth = Math.max(3, st.size / 2); ctx.strokeStyle = ctx.fillStyle = st.color; ctx.beginPath();
      const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (kind === 'line') { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); return; }
      if (kind === 'rect') ctx.rect(x0, y0, w, h);
      else if (kind === 'circle') ctx.ellipse(cx, cy, Math.abs(w / 2), Math.abs(h / 2), 0, 0, Math.PI * 2);
      else if (kind === 'tri') { ctx.moveTo(cx, y0); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); }
      else if (kind === 'star') {
        const R = Math.max(Math.abs(w), Math.abs(h)) / 2, r = R * 0.45;
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r : R; ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); }
        ctx.closePath();
      } else if (kind === 'heart') {
        const s = Math.max(Math.abs(w), Math.abs(h)) / 2;
        ctx.moveTo(cx, cy + s * 0.9);
        ctx.bezierCurveTo(cx - s * 1.5, cy - s * 0.1, cx - s * 0.7, cy - s * 1.1, cx, cy - s * 0.35);
        ctx.bezierCurveTo(cx + s * 0.7, cy - s * 1.1, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.9);
        ctx.closePath();
      }
      if (st.filled) ctx.fill(); else ctx.stroke();
    }
    function stroke(x0, y0, x1, y1) {
      if (st.tool === 'spray') {
        ctx.fillStyle = st.color; const rad = st.size * 2.2;
        for (let i = 0; i < 14; i++) { const a = Math.random() * 6.283, r = Math.random() * rad; ctx.fillRect(x1 + Math.cos(a) * r, y1 + Math.sin(a) * r, 2.4, 2.4); }
        return;
      }
      ctx.lineWidth = st.tool === 'eraser' ? st.size * 2 : st.size;
      ctx.strokeStyle = st.tool === 'eraser' ? '#ffffff' : st.tool === 'rainbow' ? `hsl(${(hue = (hue + 6) % 360)} 90% 55%)` : st.color;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 + 0.01, y1); ctx.stroke();
    }

    cv.addEventListener('pointerdown', (e) => {
      e.preventDefault(); cv.setPointerCapture(e.pointerId); snap();
      const [x, y] = pos(e);
      if (st.tool === 'stamp') { ctx.font = `${st.size * 5 + 30}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(st.stamp, x, y); return; }
      if (st.tool === 'fill') { flood(x, y); return; }
      down = true; last = start = [x, y];
      if (SHAPES.has(st.tool)) base = ctx.getImageData(0, 0, W, H); else stroke(x, y, x, y);
    });
    cv.addEventListener('pointermove', (e) => {
      if (!down) return; const [x, y] = pos(e);
      if (base) { ctx.putImageData(base, 0, 0); shape(st.tool, start[0], start[1], x, y); return; }
      stroke(last[0], last[1], x, y); last = [x, y];
    });
    const end = () => { down = false; base = null; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);

    const group = (sel, attr, fn) => sec.querySelector(sel).addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || !(attr in b.dataset)) return; fn(b.dataset[attr]);
      sec.querySelectorAll(`${sel} button`).forEach((x) => { if (attr in x.dataset) x.classList.toggle('on', x === b); });
    });
    group('[data-g="tool"]', 't', (t) => { st.tool = t; sec.querySelector('.stamppane').hidden = t !== 'stamp'; });
    group('[data-g="size"]', 's', (v) => { st.size = Number(v); });
    group('[data-g="grp"]', 'k', (k) => { st.group = k; st.stamp = STAMPS[k][0]; paintStamps(); });
    group('[data-g="stamp"]', 'e', (v) => { st.stamp = v; });
    wirePalette(sec, (c) => {
      st.color = c;
      if (st.tool === 'eraser' || st.tool === 'stamp') {
        st.tool = 'pen'; sec.querySelectorAll('[data-g="tool"] button').forEach((x) => x.classList.toggle('on', x.dataset.t === 'pen')); sec.querySelector('.stamppane').hidden = true;
      }
    });
    sec.addEventListener('click', (e) => {
      const btn = e.target.closest('button'); const a = btn?.dataset.a; if (!a) return;
      if (a === 'undo') { const h = hist.pop(); if (h) ctx.putImageData(h, 0, 0); }
      if (a === 'clear') { snap(); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); }
      if (a === 'save') download(cv, 'akshar-aangan-drawing');
      if (a === 'fillmode') { st.filled = !st.filled; btn.classList.toggle('on', st.filled); btn.textContent = st.filled ? '▣ Solid shapes' : '▢ Outline shapes'; }
    });
  }
  return { colour, draw };
}
