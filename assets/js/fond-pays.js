/* FOND NUIT À PETITES LUMIÈRES BLEUES SUR TOUT LE SITE (24/11/2026), d'après kingdom-read.online : dégradé quasi noir (212deg, #000 -> #000c1b -> #000) + particules bleues qui dérivent lentement et scintillent (style tsParticles), fixes derrière la page.
   Les blocs CLAIRS de la page deviennent des cartes bleu nuit translucides et les textes sombres sont éclaircis (mesure des couleurs calculées, contenu ajouté après coup suivi par un MutationObserver) ;
   les couleurs de marque (rouge, jaune, vert) sont conservées. Bouton rond en bas à gauche : fond clair / fond nuit (mémorisé). Désactivé à l'impression. Respecte prefers-reduced-motion et le mode économie de données. */
(function () {
  if (window.__rmNuit) return; window.__rmNuit = 1;
  var KEY = 'rmNuit', actif = true, saved = new Map(), C = null, X = null, P = [], rafId = 0, fixe = false;
  try { if (localStorage.getItem(KEY) === '0') actif = false; } catch (e) {}
  var sd = navigator.connection && navigator.connection.saveData, rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- PALETTE DU CLUB (couleurs des écussons) : le fond et les bulles prennent les couleurs du club du joueur / de la page ---------- */
  var PAL = {
    bfa: {"pri": [239, 43, 45], "sec": [252, 209, 22], "blanc": [255, 246, 226], "tint": "#140707", "zone": ["#6b1212", "#0b3b22", "#070b08"], "card": "22,10,10", "txt": "#fde9e2"},
    gui: {"pri": [206, 17, 38], "sec": [252, 209, 22], "blanc": [255, 248, 224], "tint": "#160606", "zone": ["#6e0e17", "#4a3c07", "#04140c"], "card": "24,10,8", "txt": "#fff0dc"},
    civ: {"pri": [247, 127, 0], "sec": [0, 158, 96], "blanc": [255, 244, 230], "tint": "#170c02", "zone": ["#7a3e02", "#0b3f28", "#07100b"], "card": "26,14,4", "txt": "#ffecd6"},
    mli: {"pri": [20, 181, 58], "sec": [252, 209, 22], "blanc": [240, 255, 236], "tint": "#04140a", "zone": ["#0b5a22", "#4f4207", "#1c0508"], "card": "6,24,12", "txt": "#e2fbe6"},
    defaut: { pri: [38, 150, 255], sec: [215, 236, 255], blanc: [235, 245, 255], tint: '#000c1b', zone: ['#0c2c6e', '#071235', '#030818'], card: '6,15,40', txt: '#d3deff' },
    real:   { pri: [46, 170, 92],  sec: [236, 196, 48],  blanc: [255, 250, 232], tint: '#021a0d', zone: ['#0f5a2c', '#07301a', '#02120a'], card: '4,24,13', txt: '#dff3e4' },
    cffeb:  { pri: [214, 34, 40],  sec: [255, 120, 110], blanc: [255, 238, 236], tint: '#1c0407', zone: ['#6e0d14', '#33070b', '#120204'], card: '26,6,9', txt: '#ffe3e1' },
    usfa:   { pri: [70, 96, 235],  sec: [228, 52, 78],   blanc: [232, 236, 255], tint: '#070a26', zone: ['#1c2c8a', '#0c1241', '#04051a'], card: '8,11,40', txt: '#dde3ff' }
  };
  function clubPage() {
    var m = document.querySelector('meta[name="rm-club"]'); if (m && PAL[m.content]) return m.content;
    var f = (location.pathname.split('/').pop() || '').toLowerCase(); if (/^(hebdo-|faso-foot|un-joueur|matchs-bfa|matchs-internationaux)/.test(f)) return 'defaut';
    var r = /^(?:matchs|club)-(real|cffeb|usfa)/.exec(f); if (r) return r[1];
    var h = document.querySelector('.hero'), tx = h ? (h.textContent || '').replace(/\s+/g, ' ').slice(0, 260) : '', best = null, bi = 1e9;
    [['real', /r[ée]al du faso/i], ['cffeb', /cffeb/i], ['usfa', /usfa/i]].forEach(function (p) { var m = p[1].exec(tx); if (m && m.index < bi) { bi = m.index; best = p[0]; } });
    if (best) return best;
    var imgs = document.querySelectorAll('.hero img[src*="crests/"], header img[src*="crests/"], img[src*="crests/"]'), i, s;
    for (i = 0; i < Math.min(imgs.length, 12); i++) { s = imgs[i].getAttribute('src') || ''; if (/crests\/real-du-faso/.test(s)) return 'real'; if (/crests\/cffeb/.test(s)) return 'cffeb'; if (/crests\/usfa/.test(s)) return 'usfa'; }
    return 'defaut';
  }
  var CLUB = 'defaut', PL = PAL.defaut;
  function rgbs(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function h2r(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function bgz() { return 'radial-gradient(900px 380px at 78% -20%, ' + rgbs(h2r(PL.zone[0]), .62) + ' 0%, ' + rgbs(h2r(PL.zone[1]), .40) + ' 48%, ' + rgbs(h2r(PL.zone[2]), .22) + ' 100%)'; }
  function choisirPalette() { CLUB = clubPage(); PL = PAL[CLUB] || PAL.defaut; document.documentElement.setAttribute('data-rm-club', CLUB); }

  function rgba(c) { var m = (c || '').match(/[\d.]+/g); if (!m || m.length < 3) return [255, 255, 255, 0]; return [+m[0], +m[1], +m[2], m.length > 3 ? +m[3] : 1]; }
  function lum(a) { return .3 * a[0] + .59 * a[1] + .11 * a[2]; }
  function sat(a) { return Math.max(a[0], a[1], a[2]) - Math.min(a[0], a[1], a[2]); }
  function mem(el) { if (!saved.has(el)) saved.set(el, el.getAttribute('style')); }

  /* ---------- styles globaux ---------- */
  var st = document.createElement('style'); st.id = 'rm-nuit-css';
  st.textContent = 'html.rm-nuit{background:linear-gradient(212deg,#000 0%,var(--rm-tint,#000c1b) 20%,#000 100%) fixed !important;color-scheme:dark}' +
    'html.rm-nuit body{background:transparent !important}' +
    'html.rm-conv *,html.rm-conv *::before,html.rm-conv *::after{transition:none !important}' +
    /* 08/12 : boutons de journée (J1…J12) jamais repeints en ligne (l'état « on » restait figé sur le dernier match) : sombres, le choisi en blanc */
    'html.rm-nuit .rm-pill{background:rgba(4,24,13,.8) !important;color:#dff3e4 !important;border-color:rgba(130,170,255,.25) !important}' +
    'html.rm-nuit .rm-pill:hover{border-color:#fcd116 !important}' +
    'html.rm-nuit .rm-pill.on{background:#fff !important;color:#14171c !important;border-color:#fff !important;font-weight:800;box-shadow:0 0 12px rgba(255,255,255,.35)}' +
    '#rm-nuit-btn{position:fixed;left:14px;bottom:64px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(120,170,255,.45);background:rgba(8,20,52,.82);color:#cfe3ff;font:18px/1 system-ui;cursor:pointer;z-index:99998;box-shadow:0 4px 18px rgba(0,60,200,.35);display:flex;align-items:center;justify-content:center}' +
    '#rm-nuit-btn:hover{background:rgba(20,50,120,.95)}' +
    '#rm-fond{position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none;display:block}';
  document.head.appendChild(st);

  /* ---------- particules (calque fixe) ---------- */
  function creerCalque() {
    if (C) return; C = document.createElement('canvas'); C.id = 'rm-fond'; C.setAttribute('aria-hidden', 'true'); document.body.insertBefore(C, document.body.firstChild); X = C.getContext('2d');
    dim(); var n = Math.round(Math.min(110, Math.max(45, innerWidth * innerHeight / 14000)));
    for (var i = 0; i < n; i++) P.push({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + .7, vx: (Math.random() - .5) * .00006, vy: (Math.random() - .5) * .00006, a: Math.random() * 6.28, s: Math.random() * .016 + .004, k: (function () { var q = Math.random(); return q < .56 ? 0 : q < .82 ? 1 : 2; })() });
    addEventListener('resize', dim);
  }
  function dim() { if (!C) return; var d = Math.min(devicePixelRatio || 1, 2); C.width = innerWidth * d; C.height = innerHeight * d; X.setTransform(d, 0, 0, d, 0, 0); if (fixe) peindre(0); }
  function peindre(av) {
    var w = innerWidth, h = innerHeight; X.clearRect(0, 0, w, h);
    P.forEach(function (p) {
      if (av) { p.x = (p.x + p.vx * av * 16 + 1) % 1; p.y = (p.y + p.vy * av * 16 + 1) % 1; p.a += p.s * av; }
      var o = .3 + .65 * (.5 + .5 * Math.sin(p.a)), x = p.x * w, y = p.y * h, R = p.r * 5.5, cc = p.k === 0 ? PL.pri : p.k === 1 ? PL.sec : PL.blanc, col = cc[0] + ',' + cc[1] + ',' + cc[2];
      var g = X.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(' + col + ',' + (o * .75) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
      X.fillStyle = g; X.beginPath(); X.arc(x, y, R, 0, 6.283); X.fill();
      X.fillStyle = 'rgba(' + col + ',' + Math.min(1, o + .15) + ')'; X.beginPath(); X.arc(x, y, p.r * .8, 0, 6.283); X.fill();
    });
  }
  var t0 = 0;
  function boucle(t) { if (!actif) { rafId = 0; return; } if (!t0) t0 = t; var av = Math.min(3, (t - t0) / 16.7); t0 = t; if (!document.hidden) peindre(av); rafId = requestAnimationFrame(boucle); }
  function demarrer() { creerCalque(); C.style.display = 'block'; fixe = rm; if (fixe) peindre(0); else if (!rafId) { t0 = 0; rafId = requestAnimationFrame(boucle); } }

  /* ---------- conversion des blocs clairs ---------- */
  function effBg(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var a = rgba(getComputedStyle(e).backgroundColor); if (a[3] > .5) return lum(a); }
    return 0;   // fond de page nuit
  }
  var NC = 0;
  function convertir(root) {
    var L = root.nodeType === 1 ? [root].concat([].slice.call(root.querySelectorAll('*'))) : [];
    var i = 0;
    /* 25/12 : transitions coupées pendant la conversion, sinon la couleur lue est intermédiaire (texte noir laissé sur fond noir) */
    NC++; document.documentElement.classList.add('rm-conv');
    (function tranche() {
      var fin = Math.min(i + 500, L.length);
      for (; i < fin; i++) { var e = L[i]; if (!e.isConnected || e.id === 'rm-fond' || e.id === 'rm-nuit-btn' || e.classList && (e.classList.contains('rm-lum') || e.classList.contains('rm-pill') || e.classList.contains('teamtab-btn'))) continue; passeBg(e); }
      if (i < L.length) setTimeout(tranche, 0); else { var j = 0; (function t2() { var f2 = Math.min(j + 500, L.length); for (; j < f2; j++) { var e2 = L[j]; if (e2.isConnected && !(e2.classList && (e2.classList.contains('rm-pill') || e2.classList.contains('teamtab-btn')))) passeTexte(e2); } if (j < L.length) setTimeout(t2, 0); else setTimeout(function () { if (--NC <= 0) { NC = 0; document.documentElement.classList.remove('rm-conv'); } }, 60); })(); }
    })();
  }
  function passeBg(e) {
    if (e.classList && e.classList.contains('cmx-mk')) { mem(e); e.style.setProperty('background-color', '#f6c63c', 'important'); e.style.setProperty('border-color', '#fff4c2', 'important'); e.style.setProperty('box-shadow', '0 0 9px rgba(246,198,60,.95)', 'important'); e.style.setProperty('width', '5px', 'important'); return; }
    var tag = e.tagName; if (tag === 'IMG' || tag === 'VIDEO' || tag === 'CANVAS' || tag === 'IFRAME' || tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'PATH') return;
    var cs = getComputedStyle(e), a = rgba(cs.backgroundColor);
    if (a[3] > .35 && lum(a) > 185 && sat(a) < 70) { mem(e); e.style.setProperty('background-color', 'rgba(' + PL.card + ',' + (a[3] > .9 ? '.80' : '.55') + ')', 'important'); }
    var bi = cs.backgroundImage;
    if (bi && /gradient/.test(bi) && !/url\(/.test(bi) && !(e.classList && e.classList.contains('chev'))) { var cols = bi.match(/rgba?\([^)]*\)/g) || []; if (cols.length && cols.every(function (c) { var q = rgba(c); return q[3] < .35 || lum(q) > 170; })) { mem(e); e.style.setProperty('background-image', 'none', 'important'); e.style.setProperty('background-color', 'rgba(' + PL.card + ',.70)', 'important'); } }
    var bc = rgba(cs.borderTopColor); if (parseFloat(cs.borderTopWidth) > 0 && bc[3] > .3 && lum(bc) > 205) { mem(e); e.style.setProperty('border-color', 'rgba(130,170,255,.20)', 'important'); }
  }
  function passeTexte(e) {
    var tag = e.tagName; if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IMG' || tag === 'CANVAS' || tag === 'VIDEO') return;
    var cs = getComputedStyle(e);
    if (e instanceof SVGElement) { if (tag === 'text' || tag === 'tspan') { var f = rgba(cs.fill); if (f[3] > .3 && lum(f) < 110 && effBg(e.parentElement) < 120) { mem(e); e.style.setProperty('fill', '#d7e2ff', 'important'); } } return; }
    var aText = false; for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) { aText = true; break; }
    if (!aText && tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA' && tag !== 'BUTTON') return;
    var c = rgba(cs.color); if (lum(c) >= 125) return;
    var bg = effBg(e); if (bg >= 120) return;
    mem(e);
    if (sat(c) < 60) e.style.setProperty('color', lum(c) < 70 ? PL.txt : '#b9c3dc', 'important');
    else e.style.setProperty('color', 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(c[k] + (255 - c[k]) * .6); }).join(',') + ')', 'important');
  }

  /* ---------- zones sombres (en-tête, bandeaux, pied, héros) : fond bleu nuit translucide ---------- */
  function zones() { ['header', 'nav', 'footer', '#rmSoc', '.hero', '.clubbanner', '.pagehead', '.sa-head'].forEach(function (s) { try { document.querySelectorAll(s).forEach(function (el) { var r = el.getBoundingClientRect(); if (r.width < innerWidth * .55 || r.height < 36 || r.height > 1300 || el.__rmz) return; var cs = getComputedStyle(el), a = rgba(cs.backgroundColor), bi = cs.backgroundImage; if (lum(a) > 95 && !/gradient/.test(bi) && a[3] > .5) return; el.__rmz = 1; mem(el); el.style.setProperty('background-image', bgz() + (/url\(/.test(bi) ? ',' + bi : ''), 'important'); el.style.setProperty('background-color', 'rgba(' + PL.card + ',.30)', 'important'); }); } catch (x) {} }); }


  /* ---------- GRAPHIQUES Chart.js recréés aux couleurs du club : axes et légendes clairs, barres en dégradé arrondi, courbes lumineuses, radars translucides ---------- */
  function mixer(c, k, a) { return [Math.round(c[0] + (k[0] - c[0]) * a), Math.round(c[1] + (k[1] - c[1]) * a), Math.round(c[2] + (k[2] - c[2]) * a)]; }
  function graphiques() {
    var n = 0;
    (function essai() { if (!actif) return; if (window.Chart && window.Chart.defaults) { appliquerCharts(); return; } if (++n < 80) setTimeout(essai, 250); })();
  }
  var SERIES = {
    defaut: [[70, 170, 255], [255, 196, 64], [235, 245, 255], [120, 230, 200], [255, 120, 150], [170, 140, 255]],
    real:   [[70, 205, 118], [255, 208, 60], [255, 250, 232], [110, 200, 255], [255, 130, 110], [190, 150, 255]],
    cffeb:  [[255, 92, 88], [255, 204, 64], [255, 240, 238], [120, 190, 255], [120, 225, 160], [200, 150, 255]],
    usfa:   [[112, 142, 255], [255, 92, 112], [255, 222, 92], [235, 238, 255], [110, 225, 175], [255, 160, 90]]
  };
  function couleursSerie() { return SERIES[CLUB] || SERIES.defaut; }
  function restyler(ch) {
    if (!actif || !ch || !ch.config) return;
    var tx = PL.txt, gr = rgbs(PL.blanc, .13), o = (ch.config.options = ch.config.options || {}), cols = couleursSerie(), type = ch.config.type;
    o.scales = o.scales || {};
    ['x', 'y', 'r', 'y1'].forEach(function (k) {
      var s = o.scales[k]; if (!s) return;
      s.ticks = s.ticks || {}; s.ticks.color = tx; s.grid = s.grid || {}; s.grid.color = gr;
      if (s.title) s.title.color = tx; if (k === 'r') { s.angleLines = s.angleLines || {}; s.angleLines.color = rgbs(PL.blanc, .22); s.grid.color = rgbs(PL.blanc, .22); s.pointLabels = s.pointLabels || {}; s.pointLabels.color = '#ffffff'; if (s.pointLabels.font === undefined) s.pointLabels.font = { size: 12, weight: '600' }; } else if (s.angleLines) s.angleLines.color = gr; if (s.ticks && type === 'radar') s.ticks.backdropColor = 'transparent';
    });
    o.plugins = o.plugins || {}; o.plugins.legend = o.plugins.legend || {}; o.plugins.legend.labels = o.plugins.legend.labels || {}; o.plugins.legend.labels.color = tx;
    if (o.plugins.title) o.plugins.title.color = tx;
    (ch.config.data.datasets || []).forEach(function (ds, i) {
      var t = ds.type || type, c = cols[i % cols.length], horizontal = o.indexAxis === 'y';
      if (t === 'bar') {
        if (Array.isArray(ds.backgroundColor)) return;
        ds.backgroundColor = function (cx) { var a = cx.chart.chartArea; if (!a) return rgbs(c, .9); var g = cx.chart.ctx.createLinearGradient(horizontal ? a.left : 0, horizontal ? 0 : a.bottom, horizontal ? a.right : 0, horizontal ? 0 : a.top); g.addColorStop(0, rgbs(c, .18)); g.addColorStop(1, rgbs(c, .95)); return g; };
        ds.borderColor = rgbs(c, 1); ds.borderWidth = 1; ds.borderRadius = 8; ds.borderSkipped = false;
      } else if (t === 'line') {
        ds.borderColor = rgbs(c, 1); ds.borderWidth = 3; ds.pointBackgroundColor = '#ffffff'; ds.pointBorderColor = rgbs(c, 1); ds.pointRadius = 4; ds.pointHoverRadius = 6; ds.tension = Math.max(ds.tension || 0, .35);
        ds.fill = ds.fill === false ? false : true;
        ds.backgroundColor = function (cx) { var a = cx.chart.chartArea; if (!a) return rgbs(c, .2); var g = cx.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom); g.addColorStop(0, rgbs(c, .38)); g.addColorStop(1, rgbs(c, 0)); return g; };
      } else if (t === 'radar') {
        ds.backgroundColor = rgbs(c, i ? .16 : .30); ds.borderColor = rgbs(c, 1); ds.borderWidth = 2.5; ds.borderDash = i ? [6, 4] : []; ds.pointBackgroundColor = '#ffffff'; ds.pointBorderColor = rgbs(c, 1); ds.pointRadius = 3;
      } else if (t === 'doughnut' || t === 'pie' || t === 'polarArea') {
        ds.backgroundColor = cols.map(function (q) { return rgbs(q, .9); }); ds.borderColor = 'rgba(0,0,0,.45)'; ds.borderWidth = 2;
      }
    });
  }
  function appliquerCharts() {
    var C = window.Chart, tx = PL.txt;
    C.defaults.color = tx; C.defaults.borderColor = rgbs(PL.blanc, .13);
    if (C.defaults.plugins && C.defaults.plugins.legend && C.defaults.plugins.legend.labels) C.defaults.plugins.legend.labels.color = tx;
    if (C.defaults.plugins && C.defaults.plugins.title) C.defaults.plugins.title.color = tx;
    if (!C.__rmPlug && C.register) {
      C.__rmPlug = 1;
      C.register({ id: 'rmNuit', beforeUpdate: function (ch) { restyler(ch); },
        beforeDatasetDraw: function (ch) { var t = ch.config.type; if (actif && (t === 'line' || t === 'radar')) { ch.ctx.save(); ch.ctx.shadowColor = rgbs(PL.pri, .75); ch.ctx.shadowBlur = 14; ch.__rmS = 1; } },
        afterDatasetDraw: function (ch) { if (ch.__rmS) { ch.ctx.restore(); ch.__rmS = 0; } } });
    }
    Object.keys(C.instances || {}).forEach(function (id) { try { restyler(C.instances[id]); C.instances[id].update('none'); } catch (e) { window.__rmErr = String(e); } });
  }

  /* ---------- activation / désactivation ---------- */
  var obs = null, file = [], tmr = 0;
  function appliquer() {
    choisirPalette(); document.documentElement.style.setProperty('--rm-tint', PL.tint); document.documentElement.classList.add('rm-nuit'); demarrer(); graphiques(); zones(); if (document.body) convertir(document.body);
    if (!obs) { obs = new MutationObserver(function (ml) { ml.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.id !== 'rm-fond') file.push(n); }); }); if (!tmr && file.length) tmr = setTimeout(function () { tmr = 0; var f = file; file = []; if (actif) f.forEach(function (n) { if (n.isConnected) convertir(n); }); }, 180); }); obs.observe(document.body, { childList: true, subtree: true }); }
  }
  function retirer() {
    document.documentElement.classList.remove('rm-nuit'); if (C) C.style.display = 'none'; cancelAnimationFrame(rafId); rafId = 0;
    saved.forEach(function (v, el) { if (v == null) el.removeAttribute('style'); else el.setAttribute('style', v); }); saved.clear(); [].forEach.call(document.querySelectorAll('*'), function (e) { if (e.__rmz) e.__rmz = 0; });
  }
  function bouton() {
    var b = document.createElement('button'); b.id = 'rm-nuit-btn'; b.type = 'button'; b.title = 'Fond nuit / fond clair'; b.setAttribute('aria-label', 'Fond nuit / fond clair'); b.textContent = actif ? '☀' : '🌙';
    b.onclick = function () { actif = !actif; try { localStorage.setItem(KEY, actif ? '1' : '0'); } catch (e) {} b.textContent = actif ? '☀' : '🌙'; location.reload(); };
    document.body.appendChild(b);
  }
  function init() {
    bouton(); if (actif) { appliquer(); [1800, 5000].forEach(function (ms) { setTimeout(function () { if (!actif) return; if (clubPage() !== CLUB) { retirer(); appliquer(); } else { zones(); convertir(document.body); } }, ms); }); }          /* le bandeau du héros est rempli par le script de la page : on revérifie le club après coup */
    addEventListener('beforeprint', function () { if (actif) retirer(); }); addEventListener('afterprint', function () { if (actif) appliquer(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
