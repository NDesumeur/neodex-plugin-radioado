// Le widget de Radio Ado sur l'accueil de NeoDex : le poste de l'appli Radio, habillé en bleu nuit. Le haut-parleur avec la rose bleue,
// l'écran avec la chanson qui passe (le texte est en HTML pour garder les titres japonais nets), le cadran dont l'aiguille avance avec la chanson,
// et le bouton MARCHE qui allume ou éteint la radio sans ouvrir son onglet. Un clic ailleurs ouvre Radio Ado.
const W = 200, H = 100;
const C = { frame: '#03020e', wood: '#1e3aa8', woodHi: '#3a5ad8', woodLo: '#14248a', stripe: '#1a32a0', spkB: '#0a0832', cloth: '#8ab0ff', dot: '#5a7ae8', dotOn: '#2a4ac8',
  scrOn: '#0c1450', scrOff: '#0a0e36', dial: '#c8d8ff', tick: '#2a3a8a', knobB: '#0a0832', knobHi: '#2a3aa0', knobDot: '#dfe8ff', label: '#9ab8ff' };
const ROSE = ['......kkkk......', '....kkbBBbkk....', '...kbBbddbBbk...', '..kbBdbBBbdBbk..', '..kBdbBddBbdBk..', '..kbdBdbbdBdbk..', '..kBbdBBBBdbBk..', '...kbBddddBbk...',
  '....kkbbbbkk....', '......kddk......', '.......kk.......', '.kkk...kk.......', 'kGGgk..kk..kkk..', '.kGgkk.kk.kgGGk.', '..kkk.kgk..kkk..', '.......kk.......'];
const ROSE_P = { k: '#06051a', b: '#2a5aff', B: '#8ab0ff', d: '#14248a', g: '#1a6a44', G: '#3ac87a' };
// les lettres des étiquettes du poste, 3 × 5 pixels
const MINI = { M: '#.# ### ### #.# #.#', A: '.#. #.# ### #.# #.#', R: '##. #.# ##. #.# #.#', C: '.## #.. #.. #.. .##', H: '#.# #.# ### #.# #.#', E: '### #.. ##. #.. ###',
  D: '##. #.# #.# #.# ##.', O: '.#. #.# #.# #.# .#.' };
// l'écran et le bouton MARCHE, placés en % du poste (le poste garde ses proportions, 2 pour 1)
const CSS = `html,body{height:100%;margin:0;overflow:hidden;background:transparent}
body{display:grid;place-items:center}
.box{position:relative;width:min(100vw,200vh);aspect-ratio:2/1;container-type:size;cursor:pointer}
.box canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
.scr{position:absolute;left:49%;top:10%;width:46%;height:26%;display:flex;flex-direction:column;justify-content:center;gap:3cqh;padding:0 3cqh;box-sizing:border-box;overflow:hidden;
  font-family:'MS Gothic','Yu Gothic UI',Consolas,monospace;line-height:1;white-space:nowrap}
.t{font-size:8.5cqh;color:#dfe8ff;overflow:hidden} .t span{display:inline-block} .t.roll span{animation:roll var(--d) linear infinite}
.s{font-size:6cqh;color:#9ab8ff;overflow:hidden;text-overflow:ellipsis} .off .t{color:#5a6aa8} .off .s{color:#4a5a9a}
@keyframes roll{0%,12%{transform:translateX(0)}88%,100%{transform:translateX(var(--x))}}
.pw{all:unset;position:absolute;left:53%;top:66%;width:11%;height:22%;cursor:pointer;border-radius:2cqh} .pw:hover{box-shadow:0 0 0 .8cqh #9ab8ff} .pw:focus-visible{box-shadow:0 0 0 .8cqh #ff8ad0}`;
const fmt = s => { s = Math.max(0, Math.floor(+s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

export default function (ctx) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const box = document.createElement('div'); box.className = 'box';
  box.innerHTML = `<canvas width="${W}" height="${H}" role="img"></canvas><div class="scr off"><div class="t"><span></span></div><div class="s"></div></div><button class="pw"></button>`;
  document.body.append(box);
  const t = s => ctx.t ? ctx.t(s) : s, cv = box.querySelector('canvas'), g = cv.getContext('2d'), scr = box.querySelector('.scr'), ti = box.querySelector('.t'), pw = box.querySelector('.pw');
  pw.title = t('Allumer ou éteindre'); pw.setAttribute('aria-label', pw.title);
  pw.onclick = e => { e.stopPropagation(); ctx.widget.command('play'); };
  box.onclick = () => ctx.widget.open();
  const P = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const mini = (s, cx, y, c) => { let x = Math.round(cx - (s.length * 4 - 1) / 2); for (const ch of s) { MINI[ch].split(' ').forEach((r, j) => [...r].forEach((p, i) => p === '#' && P(c, x + i, y + j, 1, 1))); x += 4; } };
  let d = null, tick = 0, shown = '';
  const prog = () => { const dur = d?.fin ? (d.fin - d.debut) / 1000 : 0; return [dur ? Math.min(dur, (Date.now() - d.debut) / 1000) : 0, dur]; };
  function draw() {
    tick++; const on = !!d?.on && !d.loading, [p, dur] = prog();
    P(C.frame, 0, 0, W, H); P(C.wood, 2, 2, W - 4, H - 4); P(C.woodHi, 2, 2, W - 4, 3); P(C.woodLo, 2, H - 6, W - 4, 4);
    for (let y = 8; y < H - 6; y += 6) P(C.stripe, 4, y, W - 8, 1);
    // le haut-parleur : la toile bat quand la radio joue, la rose se balance
    P(C.spkB, 8, 8, 80, 84); P(C.cloth, 10, 10, 76, 80);
    for (let y = 12; y < 88; y += 4) for (let x = 12; x < 84; x += 4) P(on && Math.sin(Math.hypot(x - 48, y - 50) / 5 - tick / 3) > .6 ? C.dotOn : C.dot, x, y, 2, 2);
    const sw = on ? Math.round(Math.sin(tick / 20) * 1.5) : 0;
    ROSE.forEach((r, j) => [...r].forEach((c, i) => c !== '.' && P(ROSE_P[c], 32 + sw + i * 2, 34 + j * 2, 2, 2)));
    // l'écran (le texte est par-dessus, en HTML) et le voyant « en direct »
    P(C.frame, 96, 8, 96, 30); P(on ? C.scrOn : C.scrOff, 98, 10, 92, 26);
    if (d?.on && tick % 12 < 6) P('#ff3a6a', 185, 12, 3, 3);
    // le cadran : l'aiguille avance avec la chanson
    P(C.frame, 96, 44, 96, 20); P(C.dial, 98, 46, 92, 16);
    for (let i = 0; i <= 22; i++) P(C.tick, 100 + i * 4, i % 4 ? 57 : 53, 1, i % 4 ? 4 : 8);
    const nx = 100 + Math.round((dur ? p / dur : 0) * 88); P('#c8302a', nx, 47, 1, 14); P('#ff3a6a', nx - 1, 47, 3, 2);
    // les boutons : MARCHE (sa marque tourne quand on allume) et ADO (elle tourne doucement pendant la musique)
    for (const [cx, a] of [[116, d?.on ? 1.2 : -1.2], [172, on ? tick / 15 : 0]]) {
      P(C.frame, cx - 9, 68, 18, 18); P(C.knobB, cx - 8, 69, 16, 16); P(C.knobHi, cx - 7, 70, 14, 3);
      P(C.knobDot, Math.round(cx + Math.sin(a) * 5) - 1, Math.round(77 - Math.cos(a) * 5) - 1, 2, 2);
    }
    mini('MARCHE', 116, 89, C.label); mini('ADO', 172, 89, C.label);
  }
  function text() {
    const [p, dur] = prog(), tt = d?.t || t('Radio Ado');
    scr.classList.toggle('off', !d?.on);
    box.querySelector('.s').textContent = !d?.t ? '' : d.loading ? t('Chargement…') : d.on ? t('En direct') + (dur ? ' · ' + fmt(p) + ' / ' + fmt(dur) : '') : t('Éteinte · passe en ce moment');
    if (tt !== shown) {  // un titre trop long défile d'un bout à l'autre
      shown = tt; const sp = ti.firstChild; sp.textContent = tt; ti.classList.remove('roll');
      requestAnimationFrame(() => { const over = sp.offsetWidth - ti.clientWidth; if (over > 2) { ti.style.setProperty('--x', -over + 'px'); ti.style.setProperty('--d', Math.max(6, over / 18) + 's'); ti.classList.add('roll'); } });
    }
    cv.setAttribute('aria-label', 'Radio Ado : ' + (d?.on ? t('En direct') : t('Éteinte')) + (d?.t ? ', ' + d.t : ''));
  }
  ctx.widget.onData(x => { d = x; text(); draw(); });
  // 12 images par seconde quand la radio joue, une par seconde éteinte (juste l'aiguille)
  const loop = () => { if (!document.hidden) { draw(); if (tick % 12 === 0 || !(d?.on)) text(); } setTimeout(loop, d?.on ? 83 : 1000); };
  addEventListener('resize', () => { shown = ''; text(); });
  text(); loop();
}
