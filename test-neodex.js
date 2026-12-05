// lancé par le test « local » de NeoDex : la vérification interne (dont la grille), le titre en direct, puis la radio allumée :
// la chanson de la grille, prise là où elle en est (si YouTube répond), et éteinte (avec NEO_SHOTS : garde des images)
module.exports = async ({ pj, sleep }) => {
  const fs = require('fs'), dir = process.env.NEO_SHOTS;
  const shot = async n => { if (!dir) return; const u = await pj(`document.getElementById('adCv').toDataURL('image/png')`); fs.writeFileSync(require('path').join(dir, 'radioado-' + n + '.png'), Buffer.from(u.split(',')[1], 'base64')); };
  await pj(`window.__e = []; addEventListener('error', e => __e.push(e.message)); addEventListener('unhandledrejection', e => __e.push(String(e.reason))); 0`);
  for (let i = 0; i < 30 && !await pj(`!!document.getElementById('adCv')?.__state`); i++) await sleep(300);
  const sc = await pj(`document.querySelector('[data-selfcheck]')?.dataset.selfcheck`);
  if (sc !== 'ok') throw new Error('vérification interne : ' + sc);
  const s0 = await pj(`document.getElementById('adCv').__state()`);
  if (!(s0.n > 100) || !s0.grille) throw new Error('liste ou grille : ' + JSON.stringify(s0));
  // radio éteinte : on voit déjà ce qui passe, et quatre chansons à suivre
  const vue = await pj(`[document.getElementById('adTitle').textContent, document.querySelectorAll('#adNext div').length, document.getElementById('adPlay').textContent]`);
  if (vue[0] === '—' || vue[1] !== 4 || !/ALLUMER|TURN ON/.test(vue[2])) throw new Error('écran éteint : ' + vue);
  await shot('0-eteinte');
  await pj(`document.getElementById('adPlay').click(), 0`);
  let s; for (let i = 0; i < 90; i++) { await sleep(500); s = await pj(`document.getElementById('adCv').__state()`); if (!s.loading && s.cur && (s.t > 1 || s.err || s.trou)) break; }
  if (!s.allume || !s.cur) throw new Error("la radio ne s'allume pas : " + JSON.stringify(s));
  if (s.cur !== s.grille) throw new Error('pas la chanson de la grille : ' + s.cur + ' / ' + s.grille);
  let son = 'pas de son (réseau ?) : ' + (s.err ? s.err + ' (' + s.cause + ')' : 'délai');
  if (!s.err && s.t > 1) {
    // prise en route : la position du lecteur suit l'heure, pas le début de la chanson
    const p = await pj(`(() => { const a = document.getElementById('adPos').textContent.split(':'); return +a[0] * 60 + +a[1]; })()`);
    if (Math.abs(p - s.t) > 6) throw new Error('pas pris en direct : lecteur ' + s.t.toFixed(1) + ' s, grille ' + p + ' s');
    await sleep(2500); await shot('1-allumee');
    son = 'son ok, pris à ' + Math.round(s.t) + ' s';
  }
  await pj(`document.getElementById('adPlay').click(), 0`); await sleep(300);
  if ((await pj(`document.getElementById('adCv').__state()`)).allume) throw new Error("la radio ne s'éteint pas");
  const errs = await pj(`__e`); if (errs.length) throw new Error(errs.join(' | '));
  return s0.n + ' chansons, ' + son + ', éteinte ok';
};
