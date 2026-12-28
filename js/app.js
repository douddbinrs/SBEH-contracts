(() => {
'use strict';
/* ================= أدوات عامة ================= */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const mk = (n, a, p) => { const e = document.createElementNS(NS, n); if (a) for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const f1 = v => v.toFixed(1);
const RM = matchMedia('(prefers-reduced-motion: reduce)'), MOB = matchMedia('(max-width: 899px)'), DARK = matchMedia('(prefers-color-scheme: dark)');
const short = n => n.split(/\s+/).slice(0, 2).join(' ');

const IC = {
 map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
 users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.6.8 2.7 2.5 3 5.2"/>',
 file: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>',
 sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
 move: '<path d="M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>',
 link: '<circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="5.5" r="2.5"/><path d="M7.5 16.5c1-4.5 4-8 9-9"/>',
 plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
 fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 back: '<path d="M9 6l6 6-6 6"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>',
 trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 swap: '<path d="M4 8h15l-3-3M20 16H5l3 3"/>',
 save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7M8 21v-7h8v7"/>',
 down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
 folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',
 refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
 grid: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
 search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
 copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
 auto: '<path d="M12 3.5l1.9 4.6 4.6 1.9-4.6 1.9L12 16.5l-1.9-4.6L5.5 10l4.6-1.9z"/><path d="M18.5 15.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
const sample = t => t === 'free'
 ? '<svg class="ls" viewBox="0 0 30 12" aria-hidden="true"><path d="M2 6H24" style="stroke:var(--mute);stroke-width:1.7"/><path d="M22 2.6 29 6 22 9.4z" style="fill:var(--mute)"/></svg>'
 : t === 'data'
 ? '<svg class="ls" viewBox="0 0 30 12" aria-hidden="true"><path d="M2 6H23" style="stroke:var(--d);stroke-opacity:.4;stroke-width:2"/><path d="M3 6H21" style="stroke:var(--d);stroke-width:3.6;stroke-linecap:round;stroke-dasharray:.1 6;fill:none"/><path d="M20 1.5 29 6 20 10.5 22.4 6z" style="fill:var(--d)"/></svg>'
 : t === 'ctrl'
 ? '<svg class="ls" viewBox="0 0 30 12" aria-hidden="true"><path d="M6 6H26" style="stroke:var(--c);stroke-width:2.2"/><path d="M5.5 2 9.5 6 5.5 10 1.5 6z" style="fill:var(--c)"/><path d="M18 2.2 22 6 18 9.8M22.5 2.2 26.5 6 22.5 9.8" style="fill:none;stroke:var(--c);stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/></svg>'
 : '<svg class="ls" viewBox="0 0 30 12" aria-hidden="true"><path d="M3 6H21" style="stroke:var(--p);stroke-width:7;stroke-linecap:round"/><path d="M3 6H21" style="stroke:var(--card);stroke-width:2.4;stroke-dasharray:4 3"/><circle cx="25" cy="6" r="3.8" style="fill:var(--card);stroke:var(--p);stroke-width:2.2"/><circle cx="25" cy="6" r="1.3" style="fill:var(--p)"/></svg>';
const fillIcons = (root = document) => $$('[data-ic]', root).forEach(e => { if (!e.firstChild) e.innerHTML = ic(e.dataset.ic); });

/* ================= الهندسة ================= */
const R = 400, CX = 660, CY = 440, HH = R * Math.sqrt(3) / 2;
const Z = {
 SWC: { x: CX, y: CY, v: '--swc', en: 'Software Control', ar: 'التحكم البرمجي' },
 MDF: { x: CX - R / 2, y: CY + HH, v: '--mdf', en: 'Mechanical Design & Fabrication', ar: 'التصميم الميكانيكي والتصنيع' },
 HWA: { x: CX + R / 2, y: CY + HH, v: '--hwa', en: 'Hardware Architecture', ar: 'معمارية العتاد' },
};
const TR = ['SWC', 'MDF', 'HWA'];
const G = [CX, CY + R / Math.sqrt(3)];
const fromG = (k, f) => { const z = Z[k], dx = G[0] - z.x, dy = G[1] - z.y, d = Math.hypot(dx, dy); return [G[0] + dx / d * f, G[1] + dy / d * f]; };
const outer = (k, f) => { const z = Z[k], dx = z.x - G[0], dy = z.y - G[1], d = Math.hypot(dx, dy); return [z.x + dx / d * f, z.y + dy / d * f]; };
const CONTENT = { x: 20, y: -44, w: 1290, h: 1300 };
const BOUND = { x0: 30, x1: 1300, y0: -20, y1: 1240 };

/* الإعدادات من js/config.js */
const CFG = window.MAP_CONFIG || {};
const IF = (CFG.contracts || []).map(c => {
 const main = c.between.length >= 3, other = TR.find(k => !c.between.includes(k));
 return { id: c.id, main, at: main ? G : fromG(other, (c.dist || .7) * R), t: c.title, s: c.sub, doc: c.doc, f: c.flows || [], n: c.note || '' };
});
const IFby = Object.fromEntries(IF.map(f => [f.id, f]));
const TY = CFG.linkTypes;
/* «بدون نوع»: خط حر رفيع. علاقة لسه مش في العقد، أو جوه نفس التخصص. */
const FREE = { ar: 'بدون نوع', d: 'خط رفيع محايد: علاقة حرة لسه مش في العقد، أو جوه نفس التخصص.' };
const TYX = t => TY[t] || FREE;
const okType = t => !!TY[t] || t === 'free';
const tyVar = t => t === 'data' ? '--d' : t === 'ctrl' ? '--c' : t === 'phys' ? '--p' : '--mute';
const defList = () => (CFG.fallbackMembers || []).map(([name, track, group]) => ({ name, raw: name, track, group: String(group), subtrack: '', task: '', notes: '' }));

/* ================= الحالة ================= */
let members = [], byName = {}, BASE = {}, TEAM_META = null;
let pos = {}, links = [], edits = {};
let mode = 'move', ty = 'auto', linkSrc = null, sel = null, hov = null;
let tab = 'members', detail = null, sheet = false, q = '', fT = '';
let showNames = true, theme = '', boardDirty = false, busy = false;
const LS = 'mech27.v2', LP = 'mech27.prefs';
const bd = $('#bd'), pv = $('#pv'), panel = $('#panel');

/* ================= الألوان ================= */
let COL = {};
const hex = h => { h = (h || '#888').trim().replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const rgb = a => `rgb(${a.map(v => Math.round(v)).join(',')})`;
const mix = (a, b, t = .5) => a.map((v, i) => v + (b[i] - v) * t);
const isDark = () => theme === 'dark' || (theme !== 'light' && DARK.matches);
function readColors() { const cs = getComputedStyle(document.documentElement); TR.forEach(k => COL[k] = hex(cs.getPropertyValue(Z[k].v))); }
/* لون النقطة: لون تخصص العضو ممزوجًا بألوان الدوائر التي يقع داخلها */
function tint(p, track) {
 let s = 0; const w = {};
 for (const k of TR) { const d = Math.hypot(p[0] - Z[k].x, p[1] - Z[k].y); let v = clamp((R + 30 - d) / 170, 0, 1); if (k === track) v += 1.5; w[k] = v; s += v; }
 const c = [0, 0, 0]; for (const k of TR) for (let j = 0; j < 3; j++) c[j] += COL[k][j] * w[k] / s; return c;
}
function applyColors() {
 readColors();
 const others = { SWC: ['MDF', 'HWA'], MDF: ['SWC', 'HWA'], HWA: ['SWC', 'MDF'] };
 const a = isDark() ? [.30, .15, .22] : [.27, .13, .19];
 TR.forEach(k => {
  const st = $$(`#g${k} stop`), o = mix(COL[others[k][0]], COL[others[k][1]]);
  [[COL[k], a[0]], [COL[k], a[1]], [mix(COL[k], o, .7), a[2]]].forEach(([c, op], i) => { st[i].setAttribute('stop-color', rgb(c)); st[i].setAttribute('stop-opacity', op); });
 });
 colorSubs(); schedule();
}

/* ================= بناء المشهد ================= */
function buildZones() {
 const zg = $('#zones'), tt = $('#tt'), sp = $('#spk'); zg.innerHTML = tt.innerHTML = sp.innerHTML = '';
 TR.forEach(k => mk('circle', { cx: Z[k].x, cy: Z[k].y, r: R, class: 'zone', fill: `url(#g${k})`, style: `stroke:var(${Z[k].v})` }, zg));
 [['SWC', CX, -8], ['MDF', 290, 1218], ['HWA', 1030, 1218]].forEach(([k, x, y]) => {
  mk('text', { x, y, class: 'ttl', style: `fill:var(${Z[k].v})` }, tt).textContent = k;
  mk('text', { x, y: y + 22, class: 'tsb' }, tt).textContent = Z[k].en;
 });
 IF.slice(1).forEach(f => mk('line', { x1: G[0], y1: G[1], x2: f.at[0], y2: f.at[1], class: 'spoke' }, sp));
}
function buildCards() {
 const L = $('#cards'); L.innerHTML = '';
 IF.forEach(f => {
  const g = mk('g', { class: 'card' + (f.main ? ' main' : ''), transform: `translate(${f1(f.at[0])} ${f1(f.at[1])})`, tabindex: '0', role: 'button', 'aria-label': `فتح عقد ${f.t}` }, L);
  const ci = mk('g', { class: 'ci' }, g);
  mk('rect', { x: -98, y: -30, width: 196, height: 60, rx: 18 }, ci);
  mk('text', { class: 'ct', y: -3 }, ci).textContent = f.t;
  mk('text', { class: 'cs', y: 17 }, ci).textContent = f.s;
  f.dot = mk('circle', { class: 'cdot k-none', cx: 82, cy: -16, r: 5.5 }, ci);
  mk('title', null, g).textContent = 'اضغط لفتح ملف العقد';
  g.addEventListener('pointerdown', e => e.stopPropagation());
  g.addEventListener('click', () => openDoc(f.id));
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoc(f.id); } });
 });
}
function updateCards() {
 IF.forEach(f => { const d = DOCS[f.id]; f.dot.setAttribute('class', 'cdot ' + (d && d.ok ? 'k-' + stOf(d.meta.status)[1] : 'k-none')); });
 // العقود اتغيّرت: نعيد قراءة جداول الاتجاهات، وحالة كل سهم معاها
 RULES = IF.flatMap(f => (DOCS[f.id] && DOCS[f.id].ok && DOCS[f.id].rows) || []);
 ITEMS = IF.flatMap(f => (DOCS[f.id] && DOCS[f.id].ok && DOCS[f.id].items) || []);
 buildLinks();
}

/* ---------- الأعضاء ---------- */
let E = {};
function buildNodes() {
 const L = $('#nodes'); L.innerHTML = ''; E = {};
 members.forEach(m => {
  const g = mk('g', { class: 'node', tabindex: '0', role: 'button', 'aria-label': `${m.name} — ${m.track}` }, L); g.dataset.n = m.name;
  const ni = mk('g', { class: 'ni' }, g);
  const halo = mk('circle', { class: 'halo', r: 20 }, ni);
  const np = mk('rect', { class: 'np', x: -14, y: -15, width: 40, height: 30, rx: 15 }, ni);
  const tx = mk('text', { class: 'lb', x: 18, y: 5 }, ni); tx.textContent = short(m.name);
  const dg = mk('g', { class: 'dg' }, ni);
  const dot = mk('circle', { class: 'dt', r: 9 }, dg);
  mk('circle', { class: 'gl', r: 3, cx: -2.6, cy: -2.8 }, dg);
  mk('circle', { class: 'hit', r: 21 }, ni);
  const ti = mk('title', null, g);
  E[m.name] = { g, halo, np, tx, dot, ti, w: 70, flip: null };
  g.addEventListener('pointerdown', ev => nodeDown(ev, m.name));
  g.addEventListener('pointerenter', () => { if (!drag) { hov = { k: 'm', id: m.name }; applyFocus(); } });
  g.addEventListener('pointerleave', () => { if (hov && hov.id === m.name) { hov = null; applyFocus(); } });
  g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); mode === 'link' ? pickLink(m.name) : select({ k: 'm', id: m.name }); } });
 });
 retitle(); measure();
}
function retitle() { members.forEach(m => { const e = E[m.name]; if (e) e.ti.textContent = `${m.name} · ${m.track}${m.group ? ' · المجموعة ' + m.group : ''}${m.subtrack ? ' · ' + m.subtrack : ''}${m.task ? '\n' + m.task : ''}`; }); }
/* الاسم المخفي (الخريطة مصغّرة) طوله بيتقاس صفر، فبنعيد القياس أول ما الأسامي تظهر أو الخط يتحمّل. */
function remeasure() { requestAnimationFrame(() => { if (namesOn()) measure(); }); }
function measure() { for (const n in E) { const e = E[n]; try { e.w = Math.ceil(e.tx.getComputedTextLength()) || e.w; } catch (_) {} e.flip = null; } updateAll(); }
const namesOn = () => showNames && !far;
function chipBox(n) { const e = E[n], p = pos[n]; if (!namesOn()) return [p[0] - 14, p[0] + 14]; return e.flip ? [p[0] - e.w - 32, p[0] + 14] : [p[0] - 14, p[0] + e.w + 32]; }
function placeNode(n) {
 const e = E[n], p = pos[n], m = byName[n]; if (!e || !p || !m) return;
 e.g.setAttribute('transform', `translate(${f1(p[0])} ${f1(p[1])})`);
 const c = rgb(tint(p, m.track)); e.dot.style.fill = c; e.halo.style.fill = c; e.np.style.stroke = c;
 const flip = p[0] + e.w + 40 > BOUND.x1 - 4;
 if (flip !== e.flip) {
  e.flip = flip;
  if (flip) { e.tx.setAttribute('x', -18); e.tx.setAttribute('text-anchor', 'end'); e.np.setAttribute('x', -(e.w + 32)); }
  else { e.tx.setAttribute('x', 18); e.tx.setAttribute('text-anchor', 'start'); e.np.setAttribute('x', -14); }
  e.np.setAttribute('width', e.w + 46);
 }
}

/* ---------- الخطوط ---------- */
let LE = [];
/* ---------- العقد ← الخطوط ----------
   جداول «ما يتبادله الطرفان» في ملفات العقد (أعمدة: الاتجاه، والكمية أو الإشارة، والنوع)
   بتتحول لقواعد: {from, to, q, type, doc}. منها بنقترح نوع السهم وكمياته، ومنها حالته. */
let RULES = [];
const TYPE_AR = { 'حركة': 'phys', 'تحكم': 'ctrl', 'بيانات': 'data' };
const cell = s => String(s || '').replace(/\*\*|`/g, '').trim();
function mdTables(src) {
 const L = src.replace(/\r/g, '').split('\n'), out = [];
 const isRow = l => /^\s*\|.*\|\s*$/.test(l), row = s => s.trim().replace(/^\||\|$/g, '').split('|').map(cell);
 for (let i = 0; i < L.length; i++) {
  if (!(isRow(L[i]) && i + 1 < L.length && /^\s*\|?\s*:?-{2,}/.test(L[i + 1]))) continue;
  const H = row(L[i]), rows = []; i += 2;
  while (i < L.length && isRow(L[i])) rows.push(row(L[i++]));
  out.push({ H, rows }); i--;
 }
 return out;
}
function parseRules(id, body) {
 const out = [];
 for (const t of mdTables(body)) {
  const iD = t.H.indexOf('الاتجاه'), iQ = t.H.findIndex(h => h === 'الكمية' || h === 'الإشارة'), iT = t.H.indexOf('النوع');
  if (iD < 0 || iQ < 0) continue;
  for (const r of t.rows) {
   const m = (r[iD] || '').match(/\b(SWC|MDF|HWA)\s*(?:→|->|⟶)\s*(SWC|MDF|HWA)\b/i), q = r[iQ] || '';
   if (!m || !q || /^[—–-]+$/.test(q)) continue;
   const tv = iT >= 0 ? (r[iT] || '').trim() : '', type = TYPE_AR[tv] || (TY[tv] ? tv : null);
   out.push({ from: m[1].toUpperCase(), to: m[2].toUpperCase(), q, type, doc: id });
  }
 }
 return out;
}
/* التسليمات: أي جدول في عقد فيه «البند» و«الميعاد» بيتحول لقايمة: مين يسلّم إيه لمين وإمتى.
   منها صفحة كل عضو. «من» و«إلى» أسامي من team.csv (أكتر من اسم بينهم «،»). */
const names = s => String(s || '').split(/\s*[،,+]\s*/).map(x => x.trim()).filter(x => x && !/^[—–-]+$/.test(x));
function parseItems(id, body) {
 const out = [];
 for (const t of mdTables(body)) {
  const ix = (...h) => t.H.findIndex(x => h.includes(x)), iI = ix('البند'), iE = ix('الميعاد'), iQ = ix('الكمية', 'الإشارة', 'التسليم');
  if (iI < 0 || iE < 0 || iQ < 0) continue;
  const iF = ix('من'), iT = ix('إلى'), iW = ix('مستني'), iS = ix('الحالة'), iV = ix('القيمة'), iU = ix('الوحدة'), at = (r, i) => i < 0 ? '' : (r[i] || '').trim();
  for (const r of t.rows) if (/^[A-Z]+-\d+$/.test(at(r, iI))) out.push({ id: at(r, iI), q: at(r, iQ), who: names(at(r, iF)), whom: names(at(r, iT)), wait: names(at(r, iW)), due: at(r, iE), st: at(r, iS) || 'لسه', val: at(r, iV), unit: at(r, iU), doc: id });
 }
 return out;
}
let ITEMS = [];
const itemDone = x => /^(اتسلّ?م|اتأكد)$/.test(x.st);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const itemLate = x => !itemDone(x) && /^\d{4}-\d\d-\d\d$/.test(x.due) && x.due < today();
const dueTxt = d => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(d); return m ? `${+m[3]} ${['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'][m[2] - 1] || ''}` : d || '—'; };
/* ملخص العقد: من جداوله نفسها، عشان ميبقاش فيه نسخة تانية تتلخبط. flows في config.js احتياطي بس. */
function flowsOf(f) {
 const g = {}; ((DOCS[f.id] || {}).rows || []).forEach(r => { const k = `${r.from} → ${r.to}`, a = g[k] = g[k] || []; if (!a.includes(r.q)) a.push(r.q); });
 const out = Object.entries(g).map(([k, a]) => `${k}: ${a.slice(0, 5).join(' · ')}${a.length > 5 ? ` · +${a.length - 5}` : ''}`);
 return out.length ? out : f.f;
}
const flowsHTML = f => flowsOf(f).map(x => { const i = x.indexOf(': '); return i < 0 ? esc(x) : `<b class="fdir">${esc(x.slice(0, i))}</b> <bdi>${esc(x.slice(i + 2))}</bdi>`; });
const pairRows = (a, b) => RULES.filter(r => r.from === a && r.to === b && r.type);
const splitLabel = s => String(s || '').split(/\s*·\s*/).map(x => x.trim()).filter(Boolean);
const docTitle = id => (DOCS[id] && DOCS[id].ok && DOCS[id].meta.title) || (IFby[id] || {}).t || id;
/* حالة السهم: ok = في عقد معتمد (1.0) · draft = في عقد مسودة أو قيد المراجعة (0.72) · free = حر (0.42) */
function linkStatus(l) {
 const A = byName[l.a], B = byName[l.b];
 if (!A || !B) return { lv: 'free', why: '' };
 if (A.track === B.track) return { lv: 'free', why: 'داخل نفس التخصص' };
 if (l.t === 'free') return { lv: 'free', why: 'خط حر من غير نوع' };
 const rows = pairRows(A.track, B.track).filter(r => r.type === l.t);
 if (!rows.length) return { lv: 'free', why: 'لا يطابق أي صف في العقد', diff: true };
 const tk = splitLabel(l.label), hit = rows.filter(r => tk.includes(r.q)), use = hit.length ? hit : rows.slice(0, 1);
 const d = DOCS[use[0].doc], st = stOf(d && d.ok ? d.meta.status : 'draft');
 return { lv: st[1] === 'ok' ? 'ok' : 'draft', st: st[0], doc: use[0].doc, qs: use.map(r => r.q), guess: !hit.length };
}
function statusText(l, s = linkStatus(l)) {
 if (s.lv === 'free') return s.diff ? 'مختلف عن العقد: لا يطابق أي صف في العقد' : `خط حر${s.why ? ': ' + s.why : ''}`;
 return `${s.lv === 'ok' ? 'معتمد' : 'في العقد'}: «${docTitle(s.doc)}»${s.guess ? '' : ' · ' + s.qs.join(' · ')} (${s.st})`;
}
/* موضع الوسم على المنحنى: t على طول الخط، وd إزاحة عمودية بالبكسل */
const LPT = [.08, .92], LPD = 160;
const qPt = (g, t) => { const u = 1 - t; return [u * u * g.S[0] + 2 * u * t * g.C[0] + t * t * g.T[0], u * u * g.S[1] + 2 * u * t * g.C[1] + t * t * g.T[1]]; };
const qNorm = (g, t) => { const dx = 2 * (1 - t) * (g.C[0] - g.S[0]) + 2 * t * (g.T[0] - g.C[0]), dy = 2 * (1 - t) * (g.C[1] - g.S[1]) + 2 * t * (g.T[1] - g.C[1]), L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; };
function labelXY(l, g) { const lp = l.labelPos || { t: .5, d: 0 }, p = qPt(g, lp.t), n = qNorm(g, lp.t); return [p[0] + n[0] * lp.d, p[1] + n[1] * lp.d]; }
function cleanLP(lp) {
 if (!lp || typeof lp !== 'object' || !isFinite(lp.t) || !isFinite(lp.d)) return undefined;
 const t = clamp(+lp.t, LPT[0], LPT[1]), d = clamp(+lp.d, -LPD, LPD);
 return Math.abs(t - .5) < .005 && Math.abs(d) < .5 ? undefined : { t: Math.round(t * 1000) / 1000, d: Math.round(d) };
}
function buildLinks(newK) {
 const L = $('#lnk'); L.innerHTML = ''; LE = [];
 const ed = !viewOnly();
 links.forEach((l, k) => {
  const s = linkStatus(l);
  const g = mk('g', { class: `lkg ${l.t} lv-${s.lv}${k === newK ? ' new' : ''}` }, L), P = { g };
  if (l.t === 'data') { P.a = mk('path', { class: 'base', 'marker-end': 'url(#mD)' }, g); P.b = mk('path', { class: 'flow' }, g); }
  else if (l.t === 'ctrl') { P.a = mk('path', { class: 'main', 'marker-start': 'url(#mCs)', 'marker-end': 'url(#mCe)' }, g); }
  else if (l.t === 'phys') { P.a = mk('path', { class: 'rail', 'marker-end': 'url(#mP)' }, g); P.b = mk('path', { class: 'core' }, g); }
  else { P.a = mk('path', { class: 'thin', 'marker-end': 'url(#mF)' }, g); }
  const tip = `${TYX(l.t).ar}: من ${l.a} إلى ${l.b}${l.label ? ' — ' + l.label : ''}\n${statusText(l, s)}${ed ? '\nاضغط مرتين على الخط عشان تكتب عليه.' : ''}`;
  P.hit = mk('path', { class: 'lhit', tabindex: '0', role: 'button', 'aria-label': tip }, g);
  P.lab = mk('g', { class: 'll' }, g); P.lr = mk('rect', { y: -11, height: 22, rx: 11 }, P.lab); P.lt = mk('text', { y: 4.5 }, P.lab);
  if (l.label) { P.lt.textContent = l.label; const w = (P.lt.getComputedTextLength && P.lt.getComputedTextLength()) || l.label.length * 7; P.lr.setAttribute('x', -w / 2 - 10); P.lr.setAttribute('width', w + 20); }
  mk('title', null, g).textContent = tip;
  P.hit.addEventListener('pointerdown', ev => { ev.stopPropagation(); tapAt = { x: ev.clientX, y: ev.clientY, pt: ev.pointerType }; });
  P.hit.addEventListener('click', ev => { ev.stopPropagation(); if (ptrs.size || (tapAt && Math.hypot(ev.clientX - tapAt.x, ev.clientY - tapAt.y) > 12)) return; linkTap(k); });
  P.hit.addEventListener('keydown', ev => {
   if (ev.key === 'F2' || ((ev.key === 'Enter' || ev.key === ' ') && sel && sel.k === 'l' && sel.id === k)) { ev.preventDefault(); ev.stopPropagation(); if (ed) openLabelEditor(k); }
   else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); select({ k: 'l', id: k }); }
  });
  P.lab.addEventListener('pointerdown', ev => labDown(ev, k));
  [P.hit, P.lab].forEach(el => {
   el.addEventListener('pointerenter', () => { if (!drag) { hov = { k: 'l', id: k }; applyFocus(); } });
   el.addEventListener('pointerleave', () => { if (hov && hov.k === 'l') { hov = null; applyFocus(); } });
  });
  LE[k] = P;
 });
 updateLinks(); updSel(); applyFocus();
 if (CH) { if (!links[CH.k]) closeChooser(); else renderChooser(); }
}
/* ---------- نقرة ونقرتين على السهم ---------- */
let tapAt = null, lastTap = { k: -1, t: 0 }, tapT = 0;
function linkTap(k) {
 const now = performance.now(), dbl = lastTap.k === k && now - lastTap.t < 420;
 lastTap = dbl ? { k: -1, t: 0 } : { k, t: now }; clearTimeout(tapT);
 if (dbl && !viewOnly()) { openLabelEditor(k); return; }
 // على الموبايل بنستنى لحظة: لو جت نقرة تانية يبقى تعديل الوسم، مش فتح اللوح
 if (tapAt && tapAt.pt === 'touch' && MOB.matches && !viewOnly()) tapT = setTimeout(() => select({ k: 'l', id: k }), 300);
 else select({ k: 'l', id: k });
}
function labDown(ev, k) {
 if (viewOnly() || ev.button > 0 || ptrs.size) return; ev.stopPropagation(); ev.preventDefault();
 tapAt = { x: ev.clientX, y: ev.clientY, pt: ev.pointerType };
 drag = { kind: 'lab', k, id: ev.pointerId, cx: ev.clientX, cy: ev.clientY, start: toSvg(ev), moved: false };
 try { bd.setPointerCapture(ev.pointerId); } catch (_) {}
}
function dragLabel(k, q) {
 const l = links[k], P = LE[k]; if (!l || !P || !P.geo) return;
 let bt = .5, bd2 = Infinity;
 for (let i = 0; i <= 84; i++) { const t = LPT[0] + (LPT[1] - LPT[0]) * i / 84, p = qPt(P.geo, t), d2 = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (d2 < bd2) { bd2 = d2; bt = t; } }
 const p = qPt(P.geo, bt), n = qNorm(P.geo, bt);
 l.labelPos = cleanLP({ t: bt, d: (q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1] });
 if (!l.labelPos) delete l.labelPos;
 schedule();
}
/* ---------- طبقات HTML فوق الخريطة (اختيار الكميات، وتعديل الوسم، والدليل) ---------- */
const wrap = $('.boardWrap');
function toWrap(p) { const s = bd.createSVGPoint(); s.x = p[0]; s.y = p[1]; const c = s.matrixTransform(bd.getScreenCTM()), r = wrap.getBoundingClientRect(); return [c.x - r.left, c.y - r.top]; }
let CH = null, LED = null;
function closeChooser() { if (CH) { CH.el.remove(); CH = null; } }
function openChooser(k) {
 closeChooser(); const el = document.createElement('div'); el.className = 'qch'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'كميات من العقد');
 wrap.appendChild(el); CH = { k, el };
 el.addEventListener('pointerdown', ev => ev.stopPropagation());
 el.addEventListener('click', ev => {
  const b = ev.target.closest('[data-q],[data-x]'); if (!b || !CH) return;
  if (b.dataset.x != null) { closeChooser(); return; }
  pickQ(CH.k, b.dataset.q, b.dataset.qt);
 });
 renderChooser();
}
function qChips(l, rows) {
 const tk = splitLabel(l.label);
 return rows.map(r => `<button class="chip qc${r.type === l.t && tk.includes(r.q) ? ' on' : ''}${r.type !== l.t ? ' oth' : ''}" data-q="${esc(r.q)}" data-qt="${r.type}" dir="auto" title="${esc(TYX(r.type).ar)}"><i class="qd" style="background:var(${tyVar(r.type)})"></i>${esc(r.q)}</button>`).join('');
}
function renderChooser() {
 if (!CH) return; const l = links[CH.k], A = l && byName[l.a], B = l && byName[l.b];
 const rows = A && B ? pairRows(A.track, B.track) : [];
 if (!rows.length || viewOnly()) { closeChooser(); return; }
 CH.el.innerHTML = `<div class="qh"><span>من العقد <b>${A.track} → ${B.track}</b>: اختار اللي هيتبعت (اختياري)</span><button class="x" data-x aria-label="إغلاق">${ic('close')}</button></div><div class="chips">${qChips(l, rows)}</div>`;
 placeOverlays();
}
function pickQ(k, q, t) {
 const l = links[k]; if (!l || viewOnly() || !okType(t)) return;
 const A = byName[l.a], B = byName[l.b]; if (!A || !B) return;
 const rows = pairRows(A.track, B.track), all = new Set(rows.map(r => r.q));
 let tk = splitLabel(l.label);
 if (l.t !== t) { l.t = t; tk = [q]; } else tk = tk.includes(q) ? tk.filter(x => x !== q) : [...tk, q];
 l.label = [...rows.filter(r => r.type === t && tk.includes(r.q)).map(r => r.q), ...tk.filter(x => !all.has(x))].join(' · ').slice(0, 60);
 buildLinks(); touch();
 if (detail && detail.k === 'l' && detail.id === k) renderPanel('none');
}
function openLabelEditor(k) {
 const l = links[k], P = LE[k]; if (viewOnly() || !l || !P || !P.geo) return;
 clearTimeout(tapT); closeChooser(); closeLED(false);
 if (MOB.matches && sheet) closeSheet();
 const inp = document.createElement('input');
 inp.className = 'lbed'; inp.dir = 'auto'; inp.maxLength = 60; inp.value = l.label || ''; inp.enterKeyHint = 'done';
 inp.setAttribute('aria-label', 'الكلام اللي مكتوب على الخط'); inp.placeholder = 'اكتب على الخط';
 wrap.appendChild(inp); LED = { k, el: inp, l };
 placeOverlays(); inp.focus(); inp.select();
 inp.addEventListener('pointerdown', ev => ev.stopPropagation());
 inp.addEventListener('keydown', ev => {
  if (ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); closeLED(true); }
  else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); closeLED(false); }
  else if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') { ev.preventDefault(); ev.stopPropagation(); closeLED(true); save(); }
 });
 inp.addEventListener('blur', () => closeLED(true));
}
function closeLED(keep) {
 if (!LED) return; const { el, l, k } = LED; LED = null;
 if (keep && links[k] === l) {
  const v = el.value.trim().slice(0, 60);
  if (v !== (l.label || '')) { l.label = v; buildLinks(); touch(); if (detail && detail.k === 'l' && detail.id === k) renderPanel('none'); }
 }
 el.remove();
}
function placeOverlays() {
 if (LED) { const P = LE[LED.k]; if (!P || !P.geo) closeLED(false); else { const [x, y] = toWrap(labelXY(LED.l, P.geo)); LED.el.style.left = x + 'px'; LED.el.style.top = y + 'px'; } }
 if (CH) {
  const P = LE[CH.k], l = links[CH.k]; if (!P || !P.geo || !l) return;
  const [x, y] = toWrap(labelXY(l, P.geo)), W = wrap.clientWidth, H = wrap.clientHeight, w = CH.el.offsetWidth, h = CH.el.offsetHeight;
  const top = y + 22 + h > H - 10 ? y - 22 - h : y + 22;
  CH.el.style.left = clamp(x - w / 2, 8, Math.max(8, W - w - 8)) + 'px'; CH.el.style.top = clamp(top, 8, Math.max(8, H - h - 8)) + 'px';
 }
}
function updateLinks() {
 const pairs = {};
 links.forEach((l, k) => { const key = l.a < l.b ? l.a + '\u0001' + l.b : l.b + '\u0001' + l.a; (pairs[key] = pairs[key] || []).push(k); });
 links.forEach((l, k) => {
  const P = LE[k]; if (!P) return;
  const A = pos[l.a], B = pos[l.b];
  if (!A || !B || !byName[l.a] || !byName[l.b]) { P.g.style.display = 'none'; return; }
  P.g.style.display = '';
  const key = l.a < l.b ? l.a + '\u0001' + l.b : l.b + '\u0001' + l.a, arr = pairs[key], i = arr.indexOf(k), n = arr.length;
  const [p1, p2] = l.a < l.b ? [A, B] : [B, A];
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
  const off = n === 1 ? Math.min(26, d * .07) : (i - (n - 1) / 2) * 40;
  const C = [(A[0] + B[0]) / 2 + nx * off * 2, (A[1] + B[1]) / 2 + ny * off * 2];
  const u1x = C[0] - A[0], u1y = C[1] - A[1], l1 = Math.hypot(u1x, u1y) || 1;
  const u2x = B[0] - C[0], u2y = B[1] - C[1], l2 = Math.hypot(u2x, u2y) || 1;
  const ts = l.t === 'ctrl' ? 17 : 14, te = l.t === 'phys' ? 20 : l.t === 'free' ? 15 : 17;
  const S = [A[0] + u1x / l1 * ts, A[1] + u1y / l1 * ts], T = [B[0] - u2x / l2 * te, B[1] - u2y / l2 * te];
  const dstr = `M${f1(S[0])} ${f1(S[1])}Q${f1(C[0])} ${f1(C[1])} ${f1(T[0])} ${f1(T[1])}`;
  P.a.setAttribute('d', dstr); if (P.b) P.b.setAttribute('d', dstr); P.hit.setAttribute('d', dstr);
  P.geo = { S, C, T };
  if (l.label) { const p = labelXY(l, P.geo); P.lab.style.display = ''; P.lab.setAttribute('transform', `translate(${f1(p[0])} ${f1(p[1])})`); }
  else P.lab.style.display = 'none';
 });
 if (CH || LED) placeOverlays();
}

/* ---------- المسارات الفرعية ---------- */
let SE = {};
function subsMap() { const m = {}; members.forEach(x => { if (x.subtrack) (m[x.subtrack] = m[x.subtrack] || []).push(x.name); }); return m; }
function buildSubs() {
 const L = $('#subs'), LL = $('#slbl'); L.innerHTML = LL.innerHTML = ''; SE = {};
 const map = subsMap();
 Object.keys(map).sort((a, b) => a.localeCompare(b, 'ar')).forEach(s => {
  const g = mk('g', { class: 'sub' }, L); g.dataset.s = s;
  const goo = mk('g', { class: 'goo', filter: 'url(#goo)' }, g), rects = {};
  map[s].forEach((n, j) => { rects[n] = mk('rect', { rx: 28, style: `animation-delay:${(-j * .37).toFixed(2)}s` }, goo); });
  const lab = mk('g', { class: 'sl', tabindex: '0', role: 'button', 'aria-label': `المسار الفرعي ${s}` }, LL); lab.dataset.s = s;
  const lr = mk('rect', { class: 'slr', y: -13, height: 26, rx: 13 }, lab);
  const ld = mk('circle', { cx: 15, cy: 0, r: 5 }, lab);
  const lt = mk('text', { x: 27, y: 4.5 }, lab); lt.textContent = `${s} · ${map[s].length}`;
  let w = 80; try { w = lt.getComputedTextLength() || w; } catch (_) {}
  lr.setAttribute('x', 0); lr.setAttribute('width', w + 40);
  mk('title', null, lab).textContent = 'اسحب لتحريك المجموعة كلها، أو اضغط لعرض التفاصيل';
  const down = ev => subDown(ev, s);
  lab.addEventListener('pointerdown', down); g.addEventListener('pointerdown', down);
  [lab, g].forEach(el => {
   el.addEventListener('pointerenter', () => { if (!drag) { hov = { k: 's', id: s }; applyFocus(); } });
   el.addEventListener('pointerleave', () => { if (hov && hov.k === 's' && hov.id === s) { hov = null; applyFocus(); } });
  });
  lab.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); select({ k: 's', id: s }); } });
  SE[s] = { g, goo, rects, lab, lr, ld, members: map[s], lw: w + 40 };
 });
 colorSubs(); updateSubs(); updSel();
}
function colorSubs() {
 for (const s in SE) {
  const S = SE[s], c = S.members.reduce((a, n) => mix(a, COL[byName[n].track], 1 / (S.members.indexOf(n) + 1)), COL[byName[S.members[0]].track]);
  S.col = c; for (const n in S.rects) S.rects[n].style.fill = rgb(c); S.ld.style.fill = rgb(c); S.lr.style.stroke = rgb(c);
 }
}
function updateSubs() {
 for (const s in SE) {
  const S = SE[s]; let x0 = 1e9, x1 = -1e9, y0 = 1e9;
  for (const n of S.members) {
   const p = pos[n], r = S.rects[n]; if (!p || !E[n]) continue;
   const [a, b] = chipBox(n);
   r.setAttribute('x', f1(a - 13)); r.setAttribute('y', f1(p[1] - 28)); r.setAttribute('width', f1(b - a + 26)); r.setAttribute('height', 56);
   x0 = Math.min(x0, a); x1 = Math.max(x1, b); y0 = Math.min(y0, p[1]);
  }
  S.lab.setAttribute('transform', `translate(${f1((x0 + x1) / 2 - S.lw / 2)} ${f1(y0 - 38)})`);
 }
}

/* ---------- التحديث ---------- */
let raf = 0;
function updateAll() { for (const n in E) placeNode(n); updateLinks(); updateSubs(); }
const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; updateAll(); }); };

/* ================= التركيز والاختيار ================= */
function applyFocus() {
 const f = hov || (sel && sel.k !== 'd' ? sel : null) || (linkSrc ? { k: 'm', id: linkSrc } : null);
 $$('#bd .hl').forEach(e => e.classList.remove('hl'));
 bd.classList.toggle('focus', !!f);
 if (!f) return;
 const ns = new Set(), ls = new Set();
 if (f.k === 'm') { ns.add(f.id); links.forEach((l, k) => { if (l.a === f.id || l.b === f.id) { ls.add(k); ns.add(l.a); ns.add(l.b); } }); }
 else if (f.k === 'l') { const l = links[f.id]; if (l) { ls.add(f.id); ns.add(l.a); ns.add(l.b); } }
 else if (f.k === 's') { const S = SE[f.id]; if (S) { S.members.forEach(n => ns.add(n)); links.forEach((l, k) => { if (ns.has(l.a) && ns.has(l.b)) ls.add(k); }); } }
 ns.forEach(n => E[n] && E[n].g.classList.add('hl'));
 ls.forEach(k => LE[k] && LE[k].g.classList.add('hl'));
 for (const s in SE) if ((f.k === 's' && f.id === s) || SE[s].members.some(n => ns.has(n))) { SE[s].g.classList.add('hl'); SE[s].lab.classList.add('hl'); }
}
function updSel() {
 $$('#bd .sel').forEach(e => e.classList.remove('sel'));
 if (!sel) return;
 if (sel.k === 'm' && E[sel.id]) E[sel.id].g.classList.add('sel');
 if (sel.k === 'l' && LE[sel.id]) LE[sel.id].g.classList.add('sel');
 if (sel.k === 's' && SE[sel.id]) { SE[sel.id].g.classList.add('sel'); SE[sel.id].lab.classList.add('sel'); }
}
function select(s, dir = 'fw') {
 if (docEdit && (!s || s.k !== 'd' || s.id !== docEdit)) { if (lpDirty()) { lpDraftNow(); toast('تعديلاتك على العقد ماتحفظتش، بس اتخزنت كمسودة على الجهاز ده. ارجع لـ «تعديل» وهتلاقيها.'); } docEdit = null; LPS = null; }
 sel = s && s.k !== 'd' ? s : null; detail = s;
 updSel(); applyFocus();
 if (MOB.matches) s ? openSheet() : closeSheet();
 renderPanel(dir);
}
function openDoc(id) { select({ k: 'd', id }); }

/* ================= العرض: التكبير والتحريك ================= */
let vb = { ...CONTENT }, far = false, userZoomed = false;
function scale() { const r = bd.getBoundingClientRect(); return Math.min(r.width / vb.w, r.height / vb.h) || 1; }
function setVB() {
 bd.setAttribute('viewBox', `${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}`);
 const f = scale() < .45;
 if (f !== far) { far = f; bd.classList.toggle('far', far); for (const n in E) E[n].flip = null; schedule(); if (!far) remeasure(); }
 if (CH || LED) placeOverlays();
}
function zoomAt(p, k) { const nw = clamp(vb.w * k, 260, 4200); k = nw / vb.w; vb.x = p[0] - (p[0] - vb.x) * k; vb.y = p[1] - (p[1] - vb.y) * k; vb.w *= k; vb.h *= k; setVB(); }
function animVB(t, ms = 340) {
 cancelAnimationFrame(animVB.r); const s = { ...vb }, t0 = performance.now();
 const step = now => { let k = RM.matches ? 1 : Math.min(1, (now - t0) / ms); const e = 1 - Math.pow(1 - k, 3); for (const key of ['x', 'y', 'w', 'h']) vb[key] = s[key] + (t[key] - s[key]) * e; setVB(); if (k < 1) animVB.r = requestAnimationFrame(step); };
 animVB.r = requestAnimationFrame(step);
}
function fit(anim = true) { const pad = MOB.matches ? 30 : 50; const t = { x: CONTENT.x - pad, y: CONTENT.y - pad - 40, w: CONTENT.w + pad * 2, h: CONTENT.h + pad * 2 + 40 }; userZoomed = false; anim ? animVB(t) : (vb = t, setVB()); }
function centerOn(n) {
 const p = pos[n]; if (!p) return;
 const w = MOB.matches ? 560 : 760, r = bd.getBoundingClientRect(), h = w * (r.height / r.width || 1);
 const yShift = MOB.matches && sheet ? h * .22 : 0;
 userZoomed = true; animVB({ x: p[0] - w / 2 + 60, y: p[1] - h / 2 + yShift, w, h });
}
function zoomBtn(k) { userZoomed = true; animVB({ x: vb.x + vb.w * (1 - k) / 2, y: vb.y + vb.h * (1 - k) / 2, w: vb.w * k, h: vb.h * k }, 220); }
const toSvg = ev => { const p = bd.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; const q = p.matrixTransform(bd.getScreenCTM().inverse()); return [q.x, q.y]; };
const clampP = p => [clamp(p[0], BOUND.x0, BOUND.x1), clamp(p[1], BOUND.y0, BOUND.y1)];

/* ================= المؤشر: سحب، تحريك، ربط ================= */
const ptrs = new Map(); let drag = null, pinch = null;
function nodeDown(ev, n) {
 if (ev.button > 0 || ptrs.size) return; ev.stopPropagation(); ev.preventDefault();
 drag = { kind: mode === 'link' ? 'rub' : 'node', n, id: ev.pointerId, cx: ev.clientX, cy: ev.clientY, start: toSvg(ev), orig: [...pos[n]], moved: false };
 try { bd.setPointerCapture(ev.pointerId); } catch (_) {}
}
function subDown(ev, s) {
 if (ev.button > 0 || ptrs.size) return; ev.stopPropagation(); ev.preventDefault();
 const orig = {}; SE[s].members.forEach(n => { if (pos[n]) orig[n] = [...pos[n]]; });
 drag = { kind: 'sub', s, id: ev.pointerId, cx: ev.clientX, cy: ev.clientY, start: toSvg(ev), orig, moved: false };
 try { bd.setPointerCapture(ev.pointerId); } catch (_) {}
}
bd.addEventListener('pointerdown', ev => {
 if (ev.button > 0 || (drag && drag.kind !== 'pan')) return;
 ptrs.set(ev.pointerId, [ev.clientX, ev.clientY]);
 try { bd.setPointerCapture(ev.pointerId); } catch (_) {}
 if (ptrs.size === 1) drag = { kind: 'pan', id: ev.pointerId, cx: ev.clientX, cy: ev.clientY, vb: { ...vb }, moved: false };
 else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; drag = { kind: 'pinch' }; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; }
});
bd.addEventListener('pointermove', ev => {
 if (ptrs.has(ev.pointerId)) ptrs.set(ev.pointerId, [ev.clientX, ev.clientY]);
 if (!drag) { if (linkSrc && mode === 'link') rubber(pos[linkSrc], toSvg(ev)); return; }
 if (drag.kind === 'pinch') {
  if (ptrs.size < 2) return;
  const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  zoomAt(toSvg({ clientX: m[0], clientY: m[1] }), pinch.d / d);
  const s = scale(); vb.x -= (m[0] - pinch.m[0]) / s; vb.y -= (m[1] - pinch.m[1]) / s; setVB();
  pinch = { d, m }; userZoomed = true; return;
 }
 if (ev.pointerId !== drag.id) return;
 if (!drag.moved && Math.hypot(ev.clientX - drag.cx, ev.clientY - drag.cy) < 5) return;
 drag.moved = true;
 if (drag.kind === 'pan') { const s = scale(); vb.x = drag.vb.x - (ev.clientX - drag.cx) / s; vb.y = drag.vb.y - (ev.clientY - drag.cy) / s; setVB(); userZoomed = true; bd.classList.add('panning'); return; }
 const q = toSvg(ev), dx = q[0] - drag.start[0], dy = q[1] - drag.start[1];
 if (drag.kind === 'node') { E[drag.n].g.classList.add('drag'); pos[drag.n] = clampP([drag.orig[0] + dx, drag.orig[1] + dy]); schedule(); }
 else if (drag.kind === 'sub') { SE[drag.s] && SE[drag.s].g.classList.add('drag'); for (const n in drag.orig) pos[n] = clampP([drag.orig[n][0] + dx, drag.orig[n][1] + dy]); schedule(); }
 else if (drag.kind === 'rub') { rubber(pos[drag.n], q); markTarget(nodeAt(ev), drag.n); }
 else if (drag.kind === 'lab') { LE[drag.k] && LE[drag.k].g.classList.add('ldrag'); dragLabel(drag.k, q); }
});
function endPtr(ev) {
 ptrs.delete(ev.pointerId);
 if (!drag) return;
 if (drag.kind === 'pinch') {
  if (!ptrs.size) drag = null;
  else if (ptrs.size === 1) { const [id, c] = [...ptrs.entries()][0]; drag = { kind: 'pan', id, cx: c[0], cy: c[1], vb: { ...vb }, moved: true }; }
  return;
 }
 if (ev.pointerId !== drag.id) return;
 const d = drag; drag = null; ptrs.clear(); bd.classList.remove('panning');
 const cancel = ev.type === 'pointercancel';
 if (d.kind === 'pan') { if (!d.moved && !cancel) bgTap(); }
 else if (d.kind === 'node') { E[d.n] && E[d.n].g.classList.remove('drag'); if (d.moved) touch(); else if (!cancel) select({ k: 'm', id: d.n }); }
 else if (d.kind === 'sub') { SE[d.s] && SE[d.s].g.classList.remove('drag'); if (d.moved) touch(); else if (!cancel) select({ k: 's', id: d.s }); }
 else if (d.kind === 'rub') {
  const t = cancel ? null : nodeAt(ev); markTarget(null);
  if (d.moved) { if (t && t !== d.n) addLink(d.n, t); setSrc(null); }
  else if (!cancel) pickLink(d.n);
 }
 else if (d.kind === 'lab') { LE[d.k] && LE[d.k].g.classList.remove('ldrag'); if (d.moved) touch(); else if (!cancel) linkTap(d.k); }
 applyFocus();
}
bd.addEventListener('pointerup', endPtr);
bd.addEventListener('pointercancel', endPtr);
bd.addEventListener('wheel', ev => { ev.preventDefault(); const k = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? 400 : 1; zoomAt(toSvg(ev), Math.exp(clamp(ev.deltaY * k, -240, 240) * .0017)); userZoomed = true; }, { passive: false });
const nodeAt = ev => { const el = document.elementFromPoint(ev.clientX, ev.clientY), g = el && el.closest && el.closest('.node'); return g ? g.dataset.n : null; };
let tgt = null;
function markTarget(n, from) { if (n === from) n = null; if (tgt === n) return; if (tgt && E[tgt]) E[tgt].g.classList.remove('tgt'); tgt = n; if (n && E[n]) E[n].g.classList.add('tgt'); }
const rub = $('#rub');
const rubVar = () => ty === 'auto' ? '--ink' : tyVar(ty);
function rubber(a, b) { if (!a) return; rub.setAttribute('d', `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`); rub.style.stroke = `var(${rubVar()})`; rub.classList.add('on'); }
function setSrc(n) {
 if (linkSrc && E[linkSrc]) E[linkSrc].g.classList.remove('src');
 linkSrc = n;
 if (n && E[n]) E[n].g.classList.add('src'); else rub.classList.remove('on');
 applyFocus();
}
function pickLink(n) {
 if (!linkSrc) { setSrc(n); toast(`المصدر: ${n}. اختر الآن العضو المستقبِل.`); }
 else if (linkSrc === n) { setSrc(null); toast('أُلغي اختيار المصدر.'); }
 else { addLink(linkSrc, n); setSrc(null); }
}
/* «تلقائي»: النوع بيتحدد من جدول العقد حسب تخصص الطرفين (من اللي بيدّي لـ اللي بياخد).
   مفيش صف في العقد للاتجاه ده، أو الاتنين من نفس التخصص؟ خط حر. والنوع اللي بيتختار بإيدك من الشريط بيكسب. */
function addLink(a, b) {
 if (viewOnly()) return;
 const A = byName[a], B = byName[b];
 let t = ty, rows = [];
 if (t === 'auto') { rows = A && B && A.track !== B.track ? pairRows(A.track, B.track) : []; t = rows.length ? rows[0].type : 'free'; }
 if (links.some(l => l.a === a && l.b === b && l.t === t)) { toast('هذا الخط موجود بالفعل.'); return; }
 closeChooser();
 links.push({ a, b, t, label: '' }); const k = links.length - 1;
 buildLinks(k); touch();
 const why = ty !== 'auto' || t !== 'free' ? '' : A && B && A.track === B.track ? ' (نفس التخصص)' : ' (مش في العقد)';
 toast(`خط ${TYX(t).ar}${why}: من ${short(a)} إلى ${short(b)}`, 'ok');
 if (!MOB.matches) select({ k: 'l', id: k });
 if (rows.length) openChooser(k);
}
function bgTap() {
 if (CH || legOpen()) { closeChooser(); closeLegend(); return; }
 if (linkSrc) { setSrc(null); return; }
 if (sel || detail) select(null, 'bk');
 else if (MOB.matches && sheet) closeSheet();
}

/* ================= الترتيب التلقائي ================= */
function layoutFor(list, k) {
 const z = Z[k], an = outer(k, .55 * R); an[0] -= 70;
 const cards = IF.map(f => [f.at[0] - 114, f.at[1] - 46, f.at[0] + 114, f.at[1] + 46]);
 const inRect = (x, y) => cards.some(c => x > c[0] && x < c[2] && y > c[1] && y < c[3]);
 const ok = (x, y, w) => {
  const pts = [[x, y], [x + w / 2, y], [x + w, y]];
  if (x + w > BOUND.x1 || x < BOUND.x0 + 10) return false;
  if (Math.hypot(x - z.x, y - z.y) > R - 22 || Math.hypot(x + w - z.x, y - z.y) > R + 20) return false;
  for (const o of TR) if (o !== k) for (const p of pts) if (Math.hypot(p[0] - Z[o].x, p[1] - Z[o].y) < R + 14) return false;
  for (const p of pts) if (inRect(p[0], p[1])) return false;
  return true;
 };
 for (const [sx, sy] of [[190, 46], [180, 42], [170, 38], [160, 34], [150, 31], [140, 28]]) {
  const c = [];
  for (let j = -14; j <= 14; j++) for (let i = -6; i <= 6; i++) { const x = an[0] + i * sx, y = an[1] + j * sy; if (ok(x, y, 150)) c.push([x, y]); }
  if (c.length >= list.length) {
   c.sort((a, b) => Math.hypot(a[0] - an[0], (a[1] - an[1]) * 1.25) - Math.hypot(b[0] - an[0], (b[1] - an[1]) * 1.25));
   const pick = c.slice(0, list.length).sort((a, b) => a[1] - b[1] || b[0] - a[0]);
   const out = {}; list.forEach((m, i) => out[m.name] = pick[i]); return out;
  }
 }
 const out = {}; list.forEach((m, i) => out[m.name] = [an[0] + (i % 2) * 160, an[1] + (i >> 1) * 28]); return out;
}
function layout() {
 const res = {};
 TR.forEach(k => {
  const list = members.filter(m => m.track === k).sort((a, b) => (a.subtrack ? 0 : 1) - (b.subtrack ? 0 : 1) || a.subtrack.localeCompare(b.subtrack, 'ar') || a.name.localeCompare(b.name, 'ar'));
  Object.assign(res, layoutFor(list, k));
 });
 return res;
}
function tweenTo(target, ms = 560) {
 cancelAnimationFrame(tweenTo.r);
 const names = Object.keys(target), from = {}; names.forEach(n => from[n] = pos[n] ? [...pos[n]] : [...target[n]]);
 const t0 = performance.now();
 const step = now => {
  let done = true;
  names.forEach((n, i) => {
   const k = RM.matches ? 1 : clamp((now - t0 - i * 9) / ms, 0, 1); if (k < 1) done = false;
   const e = 1 - Math.pow(1 - k, 3); pos[n] = [from[n][0] + (target[n][0] - from[n][0]) * e, from[n][1] + (target[n][1] - from[n][1]) * e];
  });
  updateAll(); if (!done) tweenTo.r = requestAnimationFrame(step); else touch();
 };
 tweenTo.r = requestAnimationFrame(step);
}

/* ================= CSV ================= */
const COLS = { name: ['الاسم', 'name', 'الإسم'], track: ['التخصص', 'track', 'specialization'], group: ['المجموعة', 'group', 'الجروب'], subtrack: ['المسار الفرعي', 'subtrack', 'sub-track', 'المسار'], task: ['المهمة', 'task', 'يعمل على'], notes: ['ملاحظات', 'notes'] };
const STD_H = ['الاسم', 'التخصص', 'المجموعة', 'المسار الفرعي', 'المهمة', 'ملاحظات'];
function parseCSV(text) {
 text = text.replace(/^﻿/, '');
 const first = text.split(/\r?\n/, 1)[0];
 const dl = [',', ';', '\t'].map(c => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
 const rows = []; let row = [], f = '', qd = false;
 for (let i = 0; i < text.length; i++) {
  const c = text[i];
  if (qd) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else qd = false; } else f += c; }
  else if (c === '"' && f === '') qd = true;
  else if (c === dl) { row.push(f); f = ''; }
  else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
  else f += c;
 }
 if (f !== '' || row.length) { row.push(f); rows.push(row); }
 return rows.filter(r => r.some(c => c.trim() !== ''));
}
const normTrack = s => { s = String(s || '').trim().toUpperCase(); if (TR.includes(s)) return s; if (/SW|برمج/.test(s)) return 'SWC'; if (/MD|ميكان/.test(s)) return 'MDF'; if (/HW|عتاد|هارد/.test(s)) return 'HWA'; return ''; };
function parseTeam(text) {
 const rows = parseCSV(text); if (!rows.length) throw new Error('الملف فارغ');
 const H = rows[0].map(s => s.trim()), hl = H.map(s => s.toLowerCase()), ix = {};
 for (const k in COLS) ix[k] = hl.findIndex(x => COLS[k].some(a => a.toLowerCase() === x));
 if (ix.name < 0 || ix.track < 0) throw new Error('عمودا «الاسم» و«التخصص» مطلوبان في الصف الأول');
 const seen = new Set(), list = [], bad = [];
 rows.slice(1).forEach(r => {
  const g = k => ix[k] >= 0 ? (r[ix[k]] || '').trim() : '';
  const raw = g('name'); if (!raw) return;
  let name = raw, j = 2; while (seen.has(name)) name = `${raw} (${j++})`; seen.add(name);
  let track = normTrack(g('track')); if (!track) { bad.push(raw); track = 'SWC'; }
  list.push({ name, raw, track, group: g('group'), subtrack: g('subtrack'), task: g('task'), notes: g('notes'), _row: r });
 });
 return { list, meta: { H, ix }, bad };
}
function toCSV(list, meta) {
 let H, ix;
 if (meta) { H = [...meta.H]; ix = { ...meta.ix }; for (const k of ['group', 'subtrack', 'task', 'notes']) if (ix[k] < 0) { ix[k] = H.length; H.push(COLS[k][0]); } }
 else { H = STD_H; ix = { name: 0, track: 1, group: 2, subtrack: 3, task: 4, notes: 5 }; }
 const qv = v => /[",;\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
 const rows = list.map(m => { const r = m._row ? [...m._row] : []; while (r.length < H.length) r.push(''); for (const k in ix) if (ix[k] >= 0) r[ix[k]] = k === 'name' ? (m.raw || m.name) : (m[k] ?? ''); return r; });
 return '﻿' + [H, ...rows].map(r => r.map(x => qv(String(x ?? ''))).join(',')).join('\r\n') + '\r\n';
}
const EDIT_KEYS = ['subtrack', 'task', 'notes'];
const editCount = () => Object.values(edits).reduce((a, e) => a + Object.keys(e).length, 0);
function setEdit(n, k, v) {
 const base = BASE[n] ? BASE[n][k] ?? '' : '';
 edits[n] = edits[n] || {};
 if (v === base) delete edits[n][k]; else edits[n][k] = v;
 if (!Object.keys(edits[n]).length) delete edits[n];
 byName[n][k] = v; touch(false);
 if (k === 'subtrack') { buildSubs(); applyFocus(); updateHeader(); }
 retitle();
}

/* ================= Markdown ================= */
function frontMatter(raw) {
 raw = raw.replace(/^﻿/, '');
 const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n?/); if (!m) return { meta: {}, body: raw };
 const meta = {}; let key = null;
 const clean = v => v.trim().replace(/^["']|["']$/g, '');
 for (const line of m[1].split(/\r?\n/)) {
  const kv = line.match(/^([\w-]+):\s*(.*)$/);
  if (kv) { key = kv[1]; let v = kv[2].replace(/\s+#.*$/, '').trim(); if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(',').map(clean).filter(Boolean); else v = clean(v); meta[key] = v; }
  else { const li = line.match(/^\s*-\s+(.*)$/); if (li && key) { if (!Array.isArray(meta[key])) meta[key] = []; meta[key].push(clean(li[1])); } }
 }
 return { meta, body: raw.slice(m[0].length) };
}
/* [[ويكي لينك]]: لو اسمه عقد من عقود الموقع بيفتحه، وإلا بيتعرض كاسم ملاحظة في الـ Vault */
function wikiDoc(t) {
 const k = String(t).trim().toLowerCase().replace(/\.md$/, '');
 const f = IF.find(x => x.doc.toLowerCase().replace(/\.md$/, '').split('/').pop() === k || String(x.t || '').toLowerCase() === k || x.id === k);
 return f ? f.id : null;
}
function inline(s) {
 s = esc(s); const codes = [];
 s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
 s = s.replace(/%%[\s\S]*?%%/g, ''); // تعليق Obsidian: مبيظهرش
 s = s.replace(/\[\[([^\]|#]+)(#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_, t, h, a) => {
  const id = wikiDoc(t), label = (a || t + (h || '')).trim();
  return id ? `<a href="#" data-doc="${id}" class="wl">${label}</a>` : `<span class="wl miss" title="ملاحظة في الـ Vault (مش على الموقع)">${label}</span>`;
 });
 s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/__([^_]+)__/g, '<strong>$1</strong>')
  .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>').replace(/(^|[^_\w])_([^_\s][^_]*?)_(?!\w)/g, '$1<em>$2</em>');
 s = s.replace(/==([^=\n]+)==/g, '<mark>$1</mark>').replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
 s = s.replace(/(^|\s)#([\p{L}\p{N}_/-]*[\p{L}_/-][\p{L}\p{N}_/-]*)/gu, '$1<span class="tag2">#$2</span>');
 s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => { const safe = /^(https?:|#|\.{0,2}\/|[\w.-]+\.md)/i.test(u) ? u : '#'; return `<a href="${safe}" target="_blank" rel="noopener">${t}</a>`; });
 return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}
const CALLOUT = { note: ['ملاحظة', 'd'], info: ['معلومة', 'd'], todo: ['مهمة', 'd'], abstract: ['ملخص', 'swc'], summary: ['ملخص', 'swc'], tldr: ['ملخص', 'swc'],
 tip: ['نصيحة', 'swc'], hint: ['نصيحة', 'swc'], important: ['مهم', 'swc'], success: ['تمام', 'ok'], check: ['تمام', 'ok'], done: ['خلص', 'ok'],
 question: ['سؤال', 'warn'], help: ['سؤال', 'warn'], faq: ['سؤال', 'warn'], warning: ['تنبيه', 'mdf'], caution: ['تنبيه', 'mdf'], attention: ['تنبيه', 'mdf'],
 failure: ['فشل', 'bad'], fail: ['فشل', 'bad'], missing: ['ناقص', 'bad'], danger: ['خطر', 'bad'], error: ['خطأ', 'bad'], bug: ['مشكلة', 'bad'],
 example: ['مثال', 'hwa'], quote: ['اقتباس', 'mute'], cite: ['اقتباس', 'mute'] };
function md(src) {
 const L = src.replace(/\r/g, '').split('\n'), out = [], para = []; let i = 0, m;
 const flush = () => { if (para.length) { out.push(`<p dir="auto">${inline(para.join(' '))}</p>`); para.length = 0; } };
 const isRow = l => /^\s*\|.*\|\s*$/.test(l);
 while (i < L.length) {
  const l = L[i];
  if (/^\s*%%\s*$/.test(l)) { flush(); i++; while (i < L.length && !/^\s*%%\s*$/.test(L[i])) i++; i++; continue; }
  if (/^\s*```/.test(l)) { flush(); const buf = []; i++; while (i < L.length && !/^\s*```/.test(L[i])) buf.push(L[i++]); i++; out.push(`<pre dir="ltr"><code>${esc(buf.join('\n'))}</code></pre>`); continue; }
  if ((m = l.match(/^(#{1,6})\s+(.*)$/))) { flush(); const n = m[1].length; out.push(`<h${n} dir="auto">${inline(m[2])}</h${n}>`); i++; continue; }
  if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) { flush(); out.push('<hr>'); i++; continue; }
  if (/^\s*>/.test(l)) { flush(); const buf = []; while (i < L.length && /^\s*>/.test(L[i])) buf.push(L[i++].replace(/^\s*>\s?/, '')); const co = buf[0].match(/^\[!([\w-]+)\]([+-]?)\s*(.*)$/);
   if (co) { const k = co[1].toLowerCase(), C = CALLOUT[k] || [co[1], 'd'];
    out.push(`<div class="callout c-${C[1]}" data-callout="${esc(k)}"><div class="co-t" dir="auto">${co[3] ? inline(co[3]) : C[0]}</div>${buf.length > 1 ? `<div class="co-b">${md(buf.slice(1).join('\n'))}</div>` : ''}</div>`); continue; }
   out.push(`<blockquote>${md(buf.join('\n'))}</blockquote>`); continue; }
  if (isRow(l) && i + 1 < L.length && /^\s*\|?\s*:?-{2,}/.test(L[i + 1])) {
   flush(); const row = s => s.trim().replace(/^\||(?<!\\)\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
   const h = row(l); i += 2; const rows = []; while (i < L.length && isRow(L[i])) rows.push(row(L[i++]));
   out.push(`<div class="tbl"><table><thead><tr>${h.map(c => `<th dir="auto">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${h.map((_, j) => `<td dir="auto"${/^([A-Z]+-\d+|\d{4}-\d\d-\d\d|(SWC|MDF|HWA) → (SWC|MDF|HWA))$/.test((r[j] || '').trim()) ? ' class="nw"' : ''}>${inline(r[j] || '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
   continue;
  }
  const LI = /^(\s*)([-*+]|\d+[.)])(?:\s+(.*))?$/;
  if ((m = l.match(LI))) {
   flush(); const ordered = /\d/.test(m[2]), items = [];
   while (i < L.length && (m = L[i].match(LI))) {
    const t = (m[3] || '').trim(); const cb = t.match(/^\[([ xX/-])\]\s+(.*)$/), lv = Math.floor(m[1].replace(/\t/g, '    ').length / 2), ind = lv ? ` style="margin-inline-start:${(lv * 1.2).toFixed(1)}em"` : '';
    if (cb) items.push(`<li dir="auto" class="task"${ind}><span class="chk${cb[1] === ' ' ? '' : ' on'}" aria-hidden="true"></span><span>${inline(cb[2])}</span></li>`);
    else if (t) items.push(`<li dir="auto"${ind}>${inline(t)}</li>`);
    i++;
   }
   if (items.length) out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`);
   continue;
  }
  if (!l.trim()) { flush(); i++; continue; }
  para.push(l.trim()); i++;
 }
 flush(); return out.join('');
}
/* ================= محرر العقود: معاينة حية (زي Live Preview في Obsidian) =================
   العقد بيفضل معروض، والجزء (block) اللي بتضغط عليه بس هو اللي بيبان كـ Markdown وتكتب فيه.
   أول ما تسيبه بيرجع يتعرض. النص بيتقسم لأجزاء من غير ما يضيع ولا حرف: كل جزء معاه الفراغ اللي بعده،
   فلو جمعناهم تاني بيرجع الملف زي ما هو بالظبط. */
let LPS = null; // { id, lead, blocks:[{src,gap}], active, mode:'lp'|'raw', rawText, raw0, crlf }
const LP_LI = /^(\s*)([-*+]|\d+[.)])(\s+\[[ xX/-]\])?(\s+|$)/;
function lpKind(l) {
 if (/^\s*(```|~~~)/.test(l)) return 'fence';
 if (/^\s*%%\s*$/.test(l)) return 'cmt2';
 if (/^\s*<!--/.test(l)) return 'cmt';
 if (/^#{1,6}\s/.test(l)) return 'h';
 if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(l)) return 'hr';
 if (/^\s*\|/.test(l)) return 'table';
 if (/^\s*>/.test(l)) return 'quote';
 if (LP_LI.test(l)) return 'list';
 return 'p';
}
function lpSplit(raw) {
 const L = raw.replace(/\r\n/g, '\n').split('\n'), blocks = [], blank = l => !l.trim();
 let i = 0, lead = '';
 const fm = L[0] === '---' ? L.findIndex((l, k) => k > 0 && /^---\s*$/.test(l)) : -1;
 const starts = [];
 if (fm > 0) { starts.push([0, fm + 1, 'fm']); i = fm + 1; }
 while (i < L.length) {
  if (blank(L[i])) { i++; continue; }
  const k = lpKind(L[i]), a = i; i++;
  if (k === 'fence') { const mk = L[a].trim().slice(0, 3); while (i < L.length && !L[i].trim().startsWith(mk)) i++; i = Math.min(i + 1, L.length); }
  else if (k === 'cmt') { if (!/-->/.test(L[a])) { while (i < L.length && !/-->/.test(L[i])) i++; i = Math.min(i + 1, L.length); } }
  else if (k === 'cmt2') { while (i < L.length && !/^\s*%%\s*$/.test(L[i])) i++; i = Math.min(i + 1, L.length); }
  else if (k === 'table') while (i < L.length && /^\s*\|/.test(L[i])) i++;
  else if (k === 'quote') while (i < L.length && /^\s*>/.test(L[i])) i++;
  else if (k === 'list') while (i < L.length && !blank(L[i]) && (LP_LI.test(L[i]) || /^\s+\S/.test(L[i]))) i++;
  else if (k === 'p') while (i < L.length && !blank(L[i]) && lpKind(L[i]) === 'p') i++;
  starts.push([a, i, k]);
 }
 if (!starts.length) return { lead: L.join('\n'), blocks: [] };
 lead = L.slice(0, starts[0][0]).map(l => l + '\n').join('');
 starts.forEach(([a, b, k], j) => {
  const c = j + 1 < starts.length ? starts[j + 1][0] : L.length;
  blocks.push({ src: L.slice(a, b).join('\n'), gap: L.slice(b, c).map(l => '\n' + l).join('') + (c < L.length ? '\n' : ''), k });
 });
 return { lead, blocks };
}
const lpJoin = S => S.lead + S.blocks.map(b => b.src + b.gap).join('');
function lpRaw() {
 if (!LPS) return '';
 let t = LPS.mode === 'raw' ? LPS.rawText : lpJoin(LPS);
 return LPS.crlf ? t.replace(/\r?\n/g, '\r\n') : t;
}
const lpDirty = () => !!LPS && lpRaw() !== LPS.raw0;
function lpStart(id) {
 const raw = DOCS[id].raw; let text = raw, restored = '';
 try { const d = JSON.parse(localStorage.getItem(LDK(id)) || 'null'); if (d && d.raw && d.raw !== raw) { text = d.raw; restored = d.base === raw ? 'ok' : 'stale'; } } catch (_) {}
 const t = text.replace(/\r\n/g, '\n');
 LPS = { id, ...lpSplit(t), active: -1, mode: 'lp', rawText: t, raw0: raw, crlf: /\r\n/.test(raw), restored };
}
function lpReflow() { // بعد ما تخرج من جزء: نقسّم من جديد (لو كتبت سطر فاضي، بيبقوا جزئين)
 const S = lpSplit(lpJoin(LPS)); LPS.lead = S.lead; LPS.blocks = S.blocks;
}
function propsHTML(src) {
 const { meta } = frontMatter(src + '\n');
 const ks = Object.keys(meta);
 if (!ks.length) return '<div class="props empty2">خصائص (فاضية)</div>';
 return `<div class="props"><div class="pt">الخصائص</div>${ks.map(k => { const v = meta[k];
  return `<div class="pr"><span class="pk" dir="ltr">${esc(k)}</span><span class="pv">${Array.isArray(v) ? v.map(x => `<span class="pc">${inline(x)}</span>`).join('') : k === 'status' ? `<span class="st ${stOf(v)[1]}">${stOf(v)[0]}</span>` : inline(String(v))}</span></div>`; }).join('')}</div>`;
}
function lpBlockHTML(b) {
 if (b.k === 'fm') return propsHTML(b.src);
 if (b.k === 'cmt' || b.k === 'cmt2') return '<div class="lpcmt">تعليق مخفي (مش بيظهر في العرض)</div>';
 if (!b.src.trim()) return '<p class="lpph">اكتب هنا…</p>';
 return md(b.src);
}
function lpMount() {
 const box = $('#lp', pv); if (!box || !LPS) return;
 if (LPS.mode === 'raw') {
  box.innerHTML = `<textarea id="docTx" class="doctx" dir="auto" spellcheck="false"></textarea>`;
  const tx = $('#docTx', box); tx.value = LPS.rawText;
  tx.addEventListener('input', () => { LPS.rawText = tx.value; lpMark(); });
  return;
 }
 box.innerHTML = LPS.blocks.map((b, i) => `<div class="lpb k-${b.k}" data-i="${i}">${lpBlockHTML(b)}</div>`).join('')
  + '<button class="lpadd" type="button" data-lpadd="1">+ اضغط هنا عشان تكمّل كتابة في الآخر</button>';
 if (LPS.active >= 0 && LPS.blocks[LPS.active]) lpEdit(LPS.active, LPS.caret ?? LPS.blocks[LPS.active].src.length);
}
/* المسودة: أي تعديل ماتحفظش بيتخزن على الجهاز ده، فلو قفلت اللوحة أو الصفحة مبيضيعش */
const LDK = id => 'mech27.draft.' + id;
function lpDraftNow() {
 if (!LPS) return;
 try { if (lpDirty()) localStorage.setItem(LDK(LPS.id), JSON.stringify({ raw: lpRaw(), base: LPS.raw0, at: Date.now() })); else localStorage.removeItem(LDK(LPS.id)); } catch (_) {}
}
function lpDraftDrop(id) { try { localStorage.removeItem(LDK(id)); } catch (_) {} }
function lpMark() { const d = $('#lpDirty', pv); if (d) d.hidden = !lpDirty(); clearTimeout(lpMark.t); lpMark.t = setTimeout(lpDraftNow, 400); }
function lpRenderBlock(i) {
 const el = $(`#lp .lpb[data-i="${i}"]`, pv), b = LPS && LPS.blocks[i]; if (!el || !b) return;
 el.classList.remove('on'); el.innerHTML = lpBlockHTML(b);
}
/* بيفتح جزء للكتابة، والمؤشر في المكان المطلوب */
function lpEdit(i, caret) {
 const b = LPS.blocks[i], el = $(`#lp .lpb[data-i="${i}"]`, pv); if (!b || !el) return;
 if (LPS.active >= 0 && LPS.active !== i) { const prev = LPS.active; LPS.active = -1; lpRenderBlock(prev); }
 LPS.active = i; el.classList.add('on');
 const mono = /^(fm|fence|cmt|cmt2)$/.test(b.k), tbl = b.k === 'table'; // العربي في خط monospace بيتقطّع، فالجداول بالخط العادي
 el.innerHTML = `<textarea class="lpta${mono ? ' mono' : ''}${tbl ? ' tbl' : ''}${b.k === 'h' ? ' hd h' + (b.src.match(/^#+/) || ['#'])[0].length : ''}" dir="auto" spellcheck="false" rows="1"${tbl ? ' wrap="off"' : ''}></textarea>`;
 const ta = el.firstChild; ta.value = b.src;
 const fit = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 2 + 'px'; };
 fit(); ta.focus({ preventScroll: true });
 const c = Math.max(0, Math.min(caret == null ? b.src.length : caret, b.src.length)); ta.setSelectionRange(c, c);
 const r = ta.getBoundingClientRect(), pr = pv.getBoundingClientRect(); if (r.top < pr.top + 60 || r.bottom > pr.bottom - 20) ta.scrollIntoView({ block: 'nearest' });
 ta.addEventListener('input', () => { b.src = ta.value; LPS.caret = ta.selectionStart; fit(); lpMark(); });
 ta.addEventListener('keydown', ev => lpKey(ev, ta, i));
 ta.addEventListener('blur', () => setTimeout(() => { // لو الفوكس راح لجزء تاني من نفس المحرر، lpEdit هيتصرف
  if (!LPS || LPS.active !== i || (document.activeElement && document.activeElement.classList.contains('lpta'))) return;
  lpLeave();
 }, 0));
}
function lpLeave() {
 if (!LPS || LPS.active < 0) return;
 LPS.active = -1; LPS.caret = null; lpReflow(); lpMount(); lpMark();
}
const lineOf = (t, p) => t.slice(0, p).split('\n').length - 1;
function lpKey(ev, ta, i) {
 const v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, lines = v.split('\n'), ln = lineOf(v, s), b = LPS.blocks[i];
 const set = (val, c) => { ta.value = val; b.src = val; ta.setSelectionRange(c, c); ta.dispatchEvent(new Event('input')); };
 if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); ta.blur(); return; }
 if (ev.key === 'ArrowUp' && s === e && ln === 0 && i > 0) { ev.preventDefault(); lpGo(i - 1, 'end'); return; }
 if (ev.key === 'ArrowDown' && s === e && ln === lines.length - 1 && i < LPS.blocks.length - 1) { ev.preventDefault(); lpGo(i + 1, 0); return; }
 if (ev.key === 'Tab') { // مسافة البداية للقوايم
  ev.preventDefault(); const st = v.lastIndexOf('\n', s - 1) + 1;
  if (ev.shiftKey) { const m = v.slice(st).match(/^ {1,2}|^\t/); if (m) set(v.slice(0, st) + v.slice(st + m[0].length), Math.max(st, s - m[0].length)); }
  else set(v.slice(0, st) + '  ' + v.slice(st), s + 2);
  return;
 }
 if (ev.key === 'Backspace' && s === 0 && e === 0 && i > 0) { // في أول الجزء: يتدمج مع اللي قبله
  ev.preventDefault(); const p = LPS.blocks[i - 1], at = p.src.length + (v ? 1 : 0);
  p.src = v ? p.src + '\n' + v : p.src; LPS.blocks.splice(i, 1); LPS.active = -1; LPS.caret = at; lpReflow();
  LPS.active = Math.max(0, Math.min(i - 1, LPS.blocks.length - 1)); lpMount(); lpMark(); return;
 }
 if (ev.key === 'Enter' && !ev.shiftKey && !ev.ctrlKey && !ev.metaKey && s === e) {
  const cur = lines[ln], st = v.lastIndexOf('\n', s - 1) + 1, m = cur.match(LP_LI);
  if (m && b.k === 'list') { // القايمة بتكمّل لوحدها، وسطر فاضي بيخرّجك منها
   ev.preventDefault();
   if (!cur.slice(m[0].length).trim()) { // بند فاضي: شيله واخرج
    const before = v.slice(0, st).replace(/\n$/, ''), after = v.slice(st + cur.length).replace(/^\n/, '');
    b.src = before + (after ? '\n' + after : ''); lpNewAfter(i, ''); return;
   }
   let mark = m[2]; if (/\d/.test(mark)) mark = (parseInt(mark, 10) + 1) + mark.slice(-1);
   const ins = '\n' + m[1] + mark + (m[3] ? ' [ ]' : '') + ' ';
   set(v.slice(0, s) + ins + v.slice(s), s + ins.length); return;
  }
  if (b.k === 'p' && s === v.length && /\n$/.test(v.slice(0, s)) ) { // Enter مرتين في آخر فقرة = فقرة جديدة
   ev.preventDefault(); b.src = v.replace(/\n$/, ''); lpNewAfter(i, ''); return;
  }
  if (/^(h|hr|fm)$/.test(b.k) && s === v.length && (b.k !== 'fm')) { ev.preventDefault(); lpNewAfter(i, ''); return; }
 }
}
function lpGo(i, caret) {
 const n = LPS.blocks.length; if (i < 0 || i >= n) return;
 const c = caret === 'end' ? LPS.blocks[i].src.length : caret;
 lpEdit(i, c);
}
function lpNewAfter(i, src) {
 const b = LPS.blocks[i];
 const gap = b.gap; b.gap = '\n\n';
 LPS.blocks.splice(i + 1, 0, { src, gap: i + 1 < LPS.blocks.length ? (gap.length >= 2 ? gap : '\n\n') : (gap || '\n'), k: 'p' });
 LPS.active = -1; lpMount(); lpEdit(i + 1, src.length); lpMark();
}
/* مكان الضغطة في الكلام المعروض → مكانها في الـ Markdown (تقريبي، بيدوّر على نفس الحروف) */
function lpCaretFromClick(ev, el, src) {
 let node = null, off = 0;
 if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(ev.clientX, ev.clientY); if (r) { node = r.startContainer; off = r.startOffset; } }
 else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(ev.clientX, ev.clientY); if (p) { node = p.offsetNode; off = p.offset; } }
 if (!node || !el.contains(node)) return src.length;
 const pre = document.createRange(); pre.selectNodeContents(el);
 try { pre.setEnd(node, off); } catch (_) { return src.length; }
 const t = pre.toString(), total = el.textContent.length || 1, want = t.length / total * src.length;
 for (let n = Math.min(14, t.length); n >= 2; n--) {
  const k = t.slice(-n); let best = -1, bd = Infinity, at = src.indexOf(k);
  while (at >= 0) { const d = Math.abs(at + n - want); if (d < bd) { bd = d; best = at + n; } at = src.indexOf(k, at + 1); }
  if (best >= 0) return best;
 }
 return Math.round(want);
}
function lpClick(ev) {
 const box = ev.currentTarget; if (!LPS || LPS.mode === 'raw') return;
 if (ev.target.closest('.lpta')) return;
 const add = ev.target.closest('[data-lpadd]');
 const a = ev.target.closest('a,[data-doc]');
 if (a && (ev.ctrlKey || ev.metaKey)) return; // Ctrl+ضغطة = افتح اللينك
 ev.stopPropagation(); ev.preventDefault();
 if (add) { const n = LPS.blocks.length; if (n && !LPS.blocks[n - 1].src.trim()) { lpEdit(n - 1); return; } if (n) lpNewAfter(n - 1, ''); else { LPS.blocks.push({ src: '', gap: '\n', k: 'p' }); lpMount(); lpEdit(0); } return; }
 const el = ev.target.closest('.lpb'); if (!el || !box.contains(el)) return;
 const i = +el.dataset.i, b = LPS.blocks[i];
 const chk = ev.target.closest('.chk');
 if (chk && b.k === 'list') { // ضغطة على المربع: تعلّم/تشيل العلامة من غير ما تدخل في الكتابة
  const all = $$('.chk', el), k = all.indexOf(chk); let n = -1;
  b.src = b.src.split('\n').map(l => { const m = l.match(/^(\s*(?:[-*+]|\d+[.)])\s+\[)([ xX/-])(\].*)$/); if (!m) return l; n++; return n === k ? m[1] + (m[2] === ' ' ? 'x' : ' ') + m[3] : l; }).join('\n');
  lpRenderBlock(i); lpMark(); return;
 }
 lpEdit(i, lpCaretFromClick(ev, el, b.src));
}
const stOf = s => ({ draft: ['مسودة', 'draft'], 'in-review': ['قيد المراجعة', 'review'], review: ['قيد المراجعة', 'review'], approved: ['معتمد', 'ok'] })[String(s || 'draft').trim().toLowerCase()] || ['مسودة', 'draft'];
const DOCS = {}, lastText = {};
let docEdit = null; // id العقد اللي بيتعدّل دلوقتي
function setDoc(f, raw) { const { meta, body } = frontMatter(raw), b = body.replace(/<!--[\s\S]*?-->/g, ''); DOCS[f.id] = { ok: true, raw, meta, html: md(b), rows: parseRules(f.id, b), items: parseItems(f.id, b) }; }
async function loadDoc(f) {
 try { setDoc(f, await readText(f.doc)); }
 catch (e) { DOCS[f.id] = { ok: false, err: e.message }; }
}
async function loadDocs() {
 if (SRC.mode === 'embedded' && !hasSeed) IF.forEach(f => DOCS[f.id] = { ok: false, err: 'embedded' });
 else await Promise.all(IF.map(loadDoc));
 updateCards();
}

/* ================= مصادر الملفات ================= */
const SRC = { mode: 'embedded', dir: null, dirName: '', files: null, writable: false, st: {}, pendingDir: null, csvErr: '', gh: null };
const SEED = (() => { try { return JSON.parse($('#seed').textContent) || {}; } catch (_) { return {}; } })();
const seedFiles = SEED.files || {}, hasSeed = Object.keys(seedFiles).length > 0;
const PATHS = () => ['data/team.csv', 'data/board.json', ...IF.map(f => f.doc)];
/* وضع المشاهدة: الموقع المنشور من غير مفتاح GitHub، أو نسخة المشاركة.
   الزائر بيشوف الملفات المنشورة بس، ومفيش تعديل يتحفظ عنده يغطي عليها. */
const viewOnly = () => !SRC.gh && ((SRC.mode === 'http' && !SRC.writable) || (SRC.mode === 'embedded' && hasSeed));
const localEdit = () => SRC.mode === 'dir' || (SRC.mode === 'http' && SRC.writable && !SRC.gh);
const idb = (() => {
 let p; const db = () => p || (p = new Promise((res, rej) => { const r = indexedDB.open('mech27', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
 return {
  get: async k => { const d = await db(); return new Promise((res, rej) => { const r = d.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); },
  set: async (k, v) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); }); },
 };
})();
async function fh(path, create = false) { let d = SRC.dir; const parts = path.split('/'); for (const p of parts.slice(0, -1)) d = await d.getDirectoryHandle(p, { create }); return d.getFileHandle(parts[parts.length - 1], { create }); }
async function readText(path) {
 if (SRC.gh) { const r = await ghGet(path); if (!r) throw new Error(`${path}: 404`); return r.text; }
 if (SRC.mode === 'http') { const r = await fetch(path, { cache: 'no-store' }); if (!r.ok) throw new Error(`${path}: ${r.status}`); return r.text(); }
 if (SRC.mode === 'dir') return (await (await fh(path)).getFile()).text();
 if (SRC.mode === 'files') { const f = SRC.files[path]; if (!f) throw new Error(`${path}: غير موجود`); return f.text(); }
 if (seedFiles[path] != null) return seedFiles[path];
 throw new Error('لا يوجد مصدر مربوط');
}
async function stampOf(path) {
 if (SRC.mode === 'http') { const r = await fetch(path, { method: 'HEAD', cache: 'no-store' }); if (!r.ok) return 'missing'; return r.headers.get('etag') || `${r.headers.get('last-modified')}|${r.headers.get('content-length')}`; }
 if (SRC.mode === 'dir') { const f = await (await fh(path)).getFile(); return `${f.lastModified}|${f.size}`; }
 return '';
}
async function writeText(path, text) {
 if (SRC.gh) return ghPut(path, text);
 if (SRC.mode === 'http') { const r = await fetch(path, { method: 'PUT', headers: { 'content-type': 'text/plain; charset=utf-8' }, body: text }); if (!r.ok) throw new Error((await r.text()) || String(r.status)); return; }
 if (SRC.mode === 'dir') { const w = await (await fh(path, true)).createWritable(); await w.write(text); await w.close(); return; }
 throw new Error('read-only');
}
/* ---------- GitHub: وضع التعديل من المتصفح ----------
   كل حفظ = commit في الريبو عن طريق GitHub API. المفتاح (fine-grained token) بيتحفظ
   في المتصفح ده بس: في الجلسة الحالية، أو دايمًا لو اخترت «افتكرني». */
const LG = 'mech27.gh';
const b64e = s => { const b = new TextEncoder().encode(s); let bin = ''; for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(bin); };
const b64d = s => new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/\s/g, '')), c => c.charCodeAt(0)));
function ghGuess() {
 const c = CFG.github || {}, m = location.hostname.match(/^([^.]+)\.github\.io$/i);
 let owner = c.owner || '', repo = c.repo || '';
 if (m && !owner) owner = m[1];
 if (m && !repo) { const seg = location.pathname.split('/').filter(Boolean)[0]; repo = seg && !/\.html?$/i.test(seg) ? seg : `${m[1]}.github.io`; }
 return { owner, repo, branch: c.branch || '', dir: c.dir || '' };
}
function ghSaved() { try { const s = sessionStorage.getItem(LG) || localStorage.getItem(LG); return s ? { g: JSON.parse(s), remember: !!localStorage.getItem(LG) } : null; } catch (_) { return null; } }
function ghStore(g, remember) { try { const s = JSON.stringify(g); sessionStorage.setItem(LG, s); if (remember) localStorage.setItem(LG, s); else localStorage.removeItem(LG); } catch (_) {} }
function ghForget() { try { sessionStorage.removeItem(LG); localStorage.removeItem(LG); } catch (_) {} }
async function ghApi(g, method, url, body) {
 const r = await fetch('https://api.github.com' + url, {
  method, cache: 'no-store', body: body ? JSON.stringify(body) : undefined,
  headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${g.token}`, 'X-GitHub-Api-Version': '2022-11-28', ...(body ? { 'Content-Type': 'application/json' } : {}) },
 });
 let data = null; try { data = await r.json(); } catch (_) {}
 return { ok: r.ok, status: r.status, data };
}
const ghRepo = g => `/repos/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}`;
const ghPath = (g, p) => ghRepo(g) + '/contents/' + [g.dir, p].join('/').split('/').filter(Boolean).map(encodeURIComponent).join('/');
const ghErr = r => r.status === 401 ? 'المفتاح (token) غلط أو مدته خلصت.'
 : r.status === 403 ? 'المفتاح مالوش صلاحية كتابة على الريبو ده (محتاج Contents: Read and write).'
 : r.status === 404 ? 'الريبو مش موجود، أو المفتاح مالوش صلاحية عليه.'
 : `GitHub ${r.status}: ${(r.data && r.data.message) || ''}`;
async function ghGet(path, g = SRC.gh) {
 const r = await ghApi(g, 'GET', `${ghPath(g, path)}?ref=${encodeURIComponent(g.branch)}`);
 if (r.status === 404) return null;
 if (!r.ok) throw new Error(ghErr(r));
 return { text: b64d(r.data.content || ''), sha: r.data.sha };
}
/* sha: undefined = هاته الأول، null = ملف جديد */
async function ghPut(path, text, sha, g = SRC.gh) {
 for (let n = 0; n < 2; n++) {
  if (sha === undefined) { const cur = await ghGet(path, g); sha = cur ? cur.sha : null; }
  const body = { message: `الخريطة: تحديث ${path}`, content: b64e(text), branch: g.branch };
  if (sha) body.sha = sha;
  const r = await ghApi(g, 'PUT', ghPath(g, path), body);
  if (r.ok) return (r.data && r.data.commit && r.data.commit.sha) || '';
  if ((r.status === 409 || r.status === 422) && n === 0) { sha = undefined; continue; } // حد عدّل الملف في نفس الوقت
  throw new Error(ghErr(r));
 }
}
async function ghConnect(g, remember, quiet = false) {
 const r = await ghApi(g, 'GET', ghRepo(g));
 if (!r.ok) throw new Error(ghErr(r));
 if (!(r.data.permissions && r.data.permissions.push)) throw new Error('المفتاح شغال، بس مالوش صلاحية كتابة على الريبو ده.');
 g.branch = g.branch || r.data.default_branch || 'main';
 SRC.gh = g; SRC.writable = true; ghStore(g, remember);
 // GitHub Pages بيحوّل ملفات .md لصفحات من غير الملف ده، فالعقود مش هتتقري.
 if (!quiet) { const root = { ...g, dir: '' }; try { if (!(await ghGet('.nojekyll', root))) await ghPut('.nojekyll', '\n', null, root); } catch (_) {} }
}
function ghDisconnect() { SRC.gh = null; SRC.writable = false; ghForget(); }

/* ---------- التحديث اللحظي (الجرس) ----------
   بعد كل حفظ على GitHub، صفحة المحرر بتبعت على Ably رسالة فيها رقم الـ commit (sha)
   وأسماء الملفات اللي اتغيّرت بس. كل صفحة مفتوحة سامعة (بمفتاح استماع بس)، وبتجيب الملفات دي من
   raw.githubusercontent.com بالـ sha نفسه: عنوان مبيتغيرش، فمفيش نسخة قديمة في الـ cache،
   ومش بيتحسب من حد الـ GitHub API. الإرسال محتاج مفتاح Ably تاني موجود عند المحرر بس. */
const ABLY = 'https://main.realtime.ably.net';
const LIVE = { es: null, on: false, at: 0, boardAt: 0, seen: new Set(), q: [], run: false };
const liveCfg = () => { const c = CFG.live || {}; return c.listenKey && c.channel ? c : null; };
const liveRepo = () => { const g = SRC.gh || ghGuess(); return g.owner && g.repo ? g : null; };
const liveOK = () => !!liveCfg() && !!liveRepo() && SRC.mode === 'http' && !localEdit()
 && (/\.github\.io$/i.test(location.hostname) || !!(CFG.github || {}).owner);
const rawUrl = (g, sha, p) => `${(CFG.live || {}).raw || 'https://raw.githubusercontent.com'}/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}/${sha}/`
 + [g.dir, p].join('/').split('/').filter(Boolean).map(encodeURIComponent).join('/');
/* بيرجّع '' لو الجرس اتبعت، أو سبب مكتوب لو لأ (بيظهر في الرسالة ولوحة الأدوات) */
const BELL_WHY = { 40101: 'المفتاح غلط', 40160: 'المفتاح مالوش صلاحية إرسال على القناة دي', 40161: 'Ably طالب اسم للمرسل', 40142: 'المفتاح اتلغى أو مدته خلصت', 42910: 'عدد الرسايل كتير', 40300: 'الحساب موقوف أو وصل الحد' };
async function ablyPost(data) {
 const c = liveCfg(), key = SRC.gh && SRC.gh.bell;
 if (!c) return 'التحديث اللحظي مقفول في config.js';
 if (!key) return 'مفيش مفتاح جرس';
 try {
  // clientId لازم يبقى في الرابط: Ably بيرفض الإرسال من غير اسم (40161)، واسمه جوه الرسالة مش كفاية
  const r = await fetch(`${c.ably || ABLY}/channels/${encodeURIComponent(c.channel)}/messages?clientId=editor`, {
   method: 'POST', headers: { Authorization: 'Basic ' + btoa(key), 'Content-Type': 'application/json' },
   body: JSON.stringify({ name: 'commit', data: JSON.stringify(data) }),
  });
  if (r.ok) return '';
  let code = 0; try { code = ((await r.json()).error || {}).code || 0; } catch (_) {}
  console.warn('Ably bell', r.status, code);
  return `Ably ${code || r.status}${BELL_WHY[code] ? ': ' + BELL_WHY[code] : ''}`;
 } catch (_) { return 'الطلب اتمنع (النت، أو حاجب إعلانات زي Brave Shields أو uBlock)'; }
}
async function bell(sha, paths) {
 if (!sha) return 'GitHub مرجّعش رقم الـ commit';
 const why = await ablyPost({ sha, paths, savedAt: Date.now() });
 LIVE.last = { at: Date.now(), why }; return why;
}
function bellToast(done, why) {
 if (!why) { toast(`${done}، وظهر عند الكل.`, 'ok'); return; }
 toast(`${done}. ${why === 'مفيش مفتاح جرس' ? 'مفيش مفتاح جرس' : 'الجرس مبعتش: ' + why}، فهيظهر للزوار خلال دقيقة تقريبًا.`, why === 'مفيش مفتاح جرس' ? 'ok' : 'bad');
 if (tab === 'tools' && !detail) renderPanel('none');
}
/* «جرّب الجرس»: بيبعت رسالة اختبار (الزوار بيتجاهلوها) ويستنى يسمعها راجعة */
async function bellTest() {
 const n = Math.random().toString(36).slice(2, 10), t0 = performance.now();
 if (!LIVE.on) return { ok: false, why: 'الصفحة دي مش سامعة على القناة (مش «مباشر»)، فمش هقدر أتأكد إن الرسالة وصلت.' + (LIVE.err ? ` (${LIVE.err})` : '') };
 const heard = new Promise(res => { LIVE.ping = { n, res }; setTimeout(() => res(false), 6000); });
 const why = await ablyPost({ ping: n });
 if (why) { LIVE.ping = null; return { ok: false, why }; }
 const ok = await heard; LIVE.ping = null;
 return ok ? { ok: true, ms: Math.round(performance.now() - t0) } : { ok: false, why: 'Ably قبل الرسالة بس مرجعتش للصفحة خلال 6 ثواني.' };
}
function liveConnect() {
 if (LIVE.es || !liveOK() || !window.EventSource) return;
 const c = liveCfg();
 const url = `${c.ably || ABLY}/event-stream?v=1.2&enveloped=false&channels=${encodeURIComponent('[?rewind=10]' + c.channel)}&key=${encodeURIComponent(c.listenKey)}&clientId=visitor`; // Ably بيرفض المستمع من غير اسم (40161)
 const es = LIVE.es = new EventSource(url);
 es.onopen = () => { LIVE.err = ''; if (!LIVE.on) { LIVE.on = true; renderSrc(); } };
 es.onerror = e => {
  try { const x = JSON.parse(e.data || 'null'); if (x && x.code) LIVE.err = `Ably ${x.code}${BELL_WHY[x.code] ? ': ' + BELL_WHY[x.code] : ''}`; } catch (_) {}
  if (LIVE.on) { LIVE.on = false; renderSrc(); }
  if (es.readyState === 2) setTimeout(() => { if (LIVE.es === es) { LIVE.es = null; liveConnect(); } }, 5000); // اتقفل خالص: نعيد بعد 5 ثواني
 };
 es.onmessage = e => {
  let m; try { m = JSON.parse(e.data); } catch (_) { return; }
  // enveloped=false: Ably بيبعت محتوى الرسالة نفسه ({sha, paths, savedAt}) من غير «ظرف»
  if (m && m.ping) { if (LIVE.ping && LIVE.ping.n === m.ping) LIVE.ping.res(true); return; } // رسالة «جرّب الجرس»
  if (typeof m === 'string') { LIVE.q.push(m); liveDrain(); return; }
  if (m && typeof m === 'object' && m.sha) { LIVE.q.push(e.data); liveDrain(); return; }
  if (m && m.data && typeof m.data === 'object' && 'channel' in m.data) m = m.data; // لو الرسالة جاية في «ظرف»
  const d = m && m.data; if (d == null) return;
  LIVE.q.push(typeof d === 'string' ? d : JSON.stringify(d)); liveDrain();
 };
}
async function liveDrain() {
 if (LIVE.run) return; LIVE.run = true;
 try {
  while (LIVE.q.length) {
   if (busy || drag) { await new Promise(r => setTimeout(r, 300)); continue; }
   const m = LIVE.q.shift();
   try { await onBell(m); } catch (_) {}
  }
 } finally { LIVE.run = false; }
}
/* الـ commit لسه معمول: raw.githubusercontent ممكن يرد 404 أول كام ثانية لحد ما يشوفه.
   فبنحاول كذا مرة، وبعدين jsDelivr (نسخة من نفس الـ commit بالظبط) كاحتياطي. */
async function liveFetch(g, sha, p) {
 const jsd = `https://cdn.jsdelivr.net/gh/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}@${sha}/`
  + [g.dir, p].join('/').split('/').filter(Boolean).map(encodeURIComponent).join('/');
 const waits = [0, 700, 1000, 1500, 2000, 3000];
 for (let i = 0; i < waits.length; i++) {
  if (waits[i]) await new Promise(r => setTimeout(r, waits[i]));
  for (const u of i < 2 ? [rawUrl(g, sha, p)] : [rawUrl(g, sha, p), jsd]) {
   try { const r = await fetch(u, { cache: 'no-store' }); if (r.ok) return await r.text(); } catch (_) {}
  }
 }
 return null;
}
async function onBell(msg) {
 let d; try { d = JSON.parse(msg); } catch (_) { return; }
 const sha = String((d && d.sha) || '');
 if (!/^[0-9a-f]{40}$/.test(sha) || LIVE.seen.has(sha)) return;
 LIVE.seen.add(sha);
 const all = PATHS(), paths = [...new Set(Array.isArray(d.paths) ? d.paths : [])].filter(p => all.includes(p));
 const g = liveRepo(); if (!paths.length || !g) return;
 const pre = {};
 for (const p of paths) { // كل الملفات لازم تيجي من الـ commit ده، وإلا الرسالة كلها تتجاهل
  const t = await liveFetch(g, sha, p);
  if (t == null) { LIVE.seen.delete(sha); return; }
  pre[p] = t;
 }
 if (pre['data/board.json'] != null) { // نسخة أقدم من اللي معانا؟ (رسالة قديمة أو مزيفة)
  let b; try { b = JSON.parse(pre['data/board.json']); } catch (_) { return; }
  if ((b.savedAt || 0) < LIVE.boardAt) return;
 }
 LIVE.at = Date.now();
 busy = true;
 try { await applyChanged(paths, async p => pre[p]); } finally { busy = false; }
}

function download(name, text, type) {
 const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
 document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
}
const errMsg = e => /EBUSY|EPERM|NoModification|InvalidState|locked|NotReadable/i.test(String(e && (e.name + ' ' + e.message)))
 ? 'تعذّر الحفظ: قد يكون الملف مفتوحًا في Excel أو في برنامج آخر. أغلقه ثم أعد المحاولة.'
 : 'تعذّر الحفظ: ' + (e && e.message || e);

async function detectSource() {
 if (/^https?:$/.test(location.protocol)) {
  try {
   const r = await fetch('data/team.csv', { method: 'HEAD', cache: 'no-store' });
   if (r.ok) {
    SRC.mode = 'http'; try { const p = await fetch('__api/ping', { cache: 'no-store' }); SRC.writable = p.ok && (await p.json()).writable === true; } catch (_) {}
    const saved = !SRC.writable && ghSaved();
    if (saved && saved.g.token) {
     try { await ghConnect(saved.g, saved.remember, true); }
     catch (e) { ghForget(); setTimeout(() => toast('خرجت من وضع التعديل: ' + e.message, 'bad'), 600); }
    }
    return;
   }
  } catch (_) {}
 }
 try {
  const h = await idb.get('dir');
  if (h && h.queryPermission) { if ((await h.queryPermission({ mode: 'readwrite' })) === 'granted') useDir(h); else SRC.pendingDir = h; }
 } catch (_) {}
}
function useDir(h) { SRC.mode = 'dir'; SRC.dir = h; SRC.dirName = h.name; SRC.writable = true; SRC.pendingDir = null; }
async function linkFolder() {
 if (!window.showDirectoryPicker) { $('#dirIn').click(); return; }
 try {
  const h = await window.showDirectoryPicker({ id: 'mech27', mode: 'readwrite' });
  const prev = { ...SRC }; SRC.dir = h;
  try { await fh('data/team.csv'); } catch (_) { Object.assign(SRC, prev); toast('لم يُعثر على data/team.csv داخل هذا المجلد. اختر مجلد المشروع نفسه.', 'bad'); return; }
  useDir(h); try { await idb.set('dir', h); } catch (_) {}
  await loadAll(); toast(`رُبط المجلد «${h.name}».`, 'ok');
 } catch (e) { if (e.name !== 'AbortError') toast('تعذّر ربط المجلد: ' + e.message, 'bad'); }
}
async function relink() {
 const h = SRC.pendingDir; if (!h) return linkFolder();
 try { if ((await h.requestPermission({ mode: 'readwrite' })) === 'granted') { useDir(h); await loadAll(); toast(`أُعيد ربط «${h.name}».`, 'ok'); } }
 catch (e) { toast('تعذّرت إعادة الربط: ' + e.message, 'bad'); }
}
$('#dirIn').addEventListener('change', async ev => {
 const files = [...ev.target.files]; if (!files.length) return;
 const map = {}; files.forEach(f => { const rel = (f.webkitRelativePath || f.name).split('/').slice(1).join('/'); map[rel] = f; });
 if (!map['data/team.csv']) { toast('لم يُعثر على data/team.csv داخل هذا المجلد.', 'bad'); return; }
 SRC.mode = 'files'; SRC.files = map; SRC.writable = false; SRC.dirName = (files[0].webkitRelativePath || '').split('/')[0];
 await loadAll(); toast('قُرئت الملفات. الحفظ في هذا المتصفح يكون بالتنزيل.', 'ok');
 ev.target.value = '';
});

/* ================= التحميل والحفظ ================= */
function loadLocal() { try { return JSON.parse(localStorage.getItem(LS) || 'null'); } catch (_) { return null; } }
function saveLocal(mtime = Date.now()) { try { localStorage.setItem(LS, JSON.stringify({ pos, links, edits, mtime })); } catch (_) {} }
function touch(board = true) { if (viewOnly()) return; if (board) boardDirty = true; clearTimeout(touch.t); touch.t = setTimeout(() => saveLocal(), 250); renderSrc(); }
function boardObj(savedAt) {
 const positions = {}; members.forEach(m => { if (pos[m.name]) positions[m.raw || m.name] = pos[m.name].map(v => Math.round(v)); });
 return { version: 1, savedAt, note: 'يكتب هذا الملفَّ تطبيقُ الخريطة: مواضع الأعضاء والخطوط بينهم. لا حاجة إلى تعديله يدويًّا.', positions, links: links.map(l => { const lp = cleanLP(l.labelPos); return { from: l.a, to: l.b, type: l.t, label: l.label || '', ...(lp ? { labelPos: lp } : {}) }; }) };
}
/* الملفات القديمة (من غير labelPos أو من غير type) بتتقري زي ما هي */
const linkIn = (a, b, t, label, labelPos) => { const lp = cleanLP(labelPos), l = { a, b, t: okType(t) ? t : 'data', label: label || '' }; if (lp) l.labelPos = lp; return l; };
const localLinks = arr => (arr || []).filter(l => l && okType(l.t)).map(l => linkIn(l.a, l.b, l.t, l.label, l.labelPos));
function applyBoard(b) { LIVE.boardAt = Math.max(LIVE.boardAt, b.savedAt || 0); pos = { ...(b.positions || {}) }; closeChooser(); closeLED(false); links = (b.links || []).map(l => linkIn(l.from, l.to, l.type, l.label, l.labelPos)); }
function applyMembers(list) {
 BASE = {}; list.forEach(m => BASE[m.name] = { ...m });
 members = list.map(m => ({ ...m, ...(edits[m.name] || {}) }));
 byName = Object.fromEntries(members.map(m => [m.name, m]));
 buildNodes();
 const missing = members.filter(m => !pos[m.name]);
 if (missing.length) { const L = layout(); missing.forEach(m => pos[m.name] = L[m.name]); }
 buildSubs(); buildLinks(); updateAll(); updateHeader();
 if (sel && sel.k === 'm' && !byName[sel.id]) select(null);
}
async function loadAll() {
 let team = null, board = null;
 if (SRC.mode !== 'embedded' || hasSeed) {
  try { const t = await readText('data/team.csv'); lastText['data/team.csv'] = t; team = parseTeam(t); SRC.csvErr = team.bad.length ? `تخصص غير معروف لـ: ${team.bad.join('، ')}` : ''; }
  catch (e) { SRC.csvErr = e.message; }
  try { const t = await readText('data/board.json'); lastText['data/board.json'] = t; board = JSON.parse(t); } catch (_) {}
 }
 const local = viewOnly() ? null : loadLocal(); // الزائر بيشوف المنشور بس
 const useBoard = board && (!local || (board.savedAt || 0) >= (local.mtime || 0));
 if (useBoard) { applyBoard(board); boardDirty = false; }
 else if (local) { pos = local.pos || {}; links = localLinks(local.links); boardDirty = SRC.mode !== 'embedded'; }
 else { pos = {}; links = []; boardDirty = false; }
 edits = (local && local.edits) || {};
 TEAM_META = team ? team.meta : null;
 applyMembers(team ? team.list : defList());
 await loadDocs();
 SRC.st = {}; if (SRC.mode === 'http' || SRC.mode === 'dir') for (const p of PATHS()) { try { SRC.st[p] = await stampOf(p); } catch (_) { SRC.st[p] = 'missing'; } }
 renderSrc(); renderPanel();
}
async function save() {
 if (busy || viewOnly()) return;
 if (docEdit) return act('docSave');
 const savedAt = Date.now();
 if (!SRC.writable) {
  download('team.csv', toCSV(members, TEAM_META), 'text/csv;charset=utf-8');
  setTimeout(() => download('board.json', JSON.stringify(boardObj(savedAt), null, 2), 'application/json'), 350);
  toast('نُزِّل الملفان. ضعهما داخل مجلد data في المشروع.', 'ok'); return;
 }
 busy = true; if (SRC.gh) toast('جاري الحفظ على GitHub…');
 try {
  let sha = '';
  const wrote = [];
  if (editCount()) {
   const fresh = parseTeam(await readText('data/team.csv'));
   fresh.list.forEach(m => Object.assign(m, edits[m.name] || {}));
   const csv = toCSV(fresh.list, fresh.meta);
   sha = (await writeText('data/team.csv', csv)) || sha; wrote.push('data/team.csv'); lastText['data/team.csv'] = csv;
   edits = {}; TEAM_META = fresh.meta;
   applyMembers(fresh.list);
  }
  const bj = JSON.stringify(boardObj(savedAt), null, 2) + '\n';
  sha = (await writeText('data/board.json', bj)) || sha; wrote.push('data/board.json'); lastText['data/board.json'] = bj;
  LIVE.boardAt = Math.max(LIVE.boardAt, savedAt);
  boardDirty = false; saveLocal(savedAt);
  for (const p of ['data/team.csv', 'data/board.json']) { try { SRC.st[p] = await stampOf(p); } catch (_) {} }
  if (!SRC.gh) toast('حُفظت التغييرات في ملفات المشروع.', 'ok'); else bellToast('اتحفظ على GitHub', await bell(sha, wrote));
 } catch (e) { toast(errMsg(e), 'bad'); }
 finally { busy = false; renderSrc(); if (!detail && tab === 'tools') renderPanel(); }
}
async function poll() {
 if (document.hidden || busy || drag || !(SRC.mode === 'http' || SRC.mode === 'dir')) return;
 if (LIVE.at && Date.now() - LIVE.at < 180000) return; // الجرس جاب الجديد، وPages لسه ممكن يكون أقدم منه
 busy = true;
 try {
  const changed = [];
  for (const p of PATHS()) { let s; try { s = await stampOf(p); } catch (_) { s = 'missing'; } if (p in SRC.st && SRC.st[p] !== s) changed.push(p); SRC.st[p] = s; }
  if (changed.length) await applyChanged(changed, readText);
 } finally { busy = false; }
}
/* بيطبّق الملفات اللي اتغيّرت. read: منين نقرا (الملفات المنشورة، أو نسخة الجرس). */
async function applyChanged(changed, read) {
 const typing = panel.contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName);
 const same = (a, b) => a != null && b != null && a.replace(/^\uFEFF/, '') === b.replace(/^\uFEFF/, ''); // المتصفح بيشيل الـ BOM من أول الملف وهو بيقراه
 const fresh = async p => { const t = await read(p); if (t == null || same(t, lastText[p])) return null; lastText[p] = t; return t; }; // نفس المحتوى؟ متعملش حاجة
 const msgs = [];
 if (changed.includes('data/team.csv')) {
  try { const t = await fresh('data/team.csv'); if (t != null) { const m = parseTeam(t); TEAM_META = m.meta; applyMembers(m.list); msgs.push('بيانات الأعضاء'); } }
  catch (e) { toast('تعذّرت قراءة team.csv: ' + e.message, 'bad'); }
 }
 if (changed.includes('data/board.json') && !boardDirty) { // لو عندك ترتيب لسه ماتحفظش، ميتغطاش عليه
  try { const t = await fresh('data/board.json'); if (t != null) { applyBoard(JSON.parse(t)); applyMembers(members.map(m => BASE[m.name] || m)); msgs.push('الترتيب والخطوط'); } } catch (_) {}
 }
 const docs = IF.filter(f => changed.includes(f.doc) && f.id !== docEdit);
 const before = Object.fromEntries(docs.map(f => [f.id, DOCS[f.id] && DOCS[f.id].raw]));
 for (const f of docs) { try { const t = await read(f.doc); if (t != null && !same(t, DOCS[f.id] && DOCS[f.id].raw)) { setDoc(f, t); lastText[f.doc] = t; } } catch (e) { DOCS[f.id] = { ok: false, err: e.message }; } }
 const dch = docs.filter(f => DOCS[f.id] && DOCS[f.id].raw !== before[f.id]);
 if (dch.length) { updateCards(); msgs.push(dch.map(f => f.t).join('، ')); }
 if (msgs.length) toast(`اتحدّث: ${msgs.join(' · ')}`, 'ok');
 if (msgs.length && !typing && !docEdit) renderPanel('none');
}

/* ================= الواجهة: الرأس واللوح ================= */
function updateHeader() {
 const c = { SWC: 0, MDF: 0, HWA: 0 }; members.forEach(m => c[m.track]++);
 const ns = Object.keys(SE).length;
 $('#sub').textContent = `الأعضاء ${members.length} — SWC ${c.SWC} · MDF ${c.MDF} · HWA ${c.HWA}${ns ? ` · مسارات فرعية ${ns}` : ''}`;
}
function srcInfo() {
 if (SRC.gh) return ['live', 'وضع التعديل', `متصل بـ GitHub (${SRC.gh.owner}/${SRC.gh.repo} · ${SRC.gh.branch}). كل حفظ بيتسجّل في الريبو، و${LIVE.on && SRC.gh.bell ? 'بيظهر عند كل اللي فاتحين الموقع في ثانية أو اتنين' : SRC.gh.bell ? 'بيظهر للزوار خلال دقيقة أو اتنين (التحديث اللحظي مش متصل دلوقتي)' : 'بيظهر للزوار خلال دقيقة أو اتنين (مفيش مفتاح جرس، فالتحديث اللحظي مش شغال)'}.`];
 if (SRC.mode === 'http') return SRC.writable ? ['live', 'خادم محلي', 'مربوط عبر الخادم المحلي: القراءة والحفظ مباشرة في ملفات المشروع، وتُحدَّث الخريطة تلقائيًّا عند تعديل الملفات.'] : LIVE.on ? ['live', 'مباشر', 'وضع المشاهدة (مباشر): أي تعديل بيتحفظ بيظهر عندك لوحده في ثانية أو اتنين. تقدر تحرّك الأعضاء عشان تستكشف، بس ده مش بيتحفظ.'] : ['', 'مشاهدة', 'وضع المشاهدة: بتشوف آخر نسخة منشورة، وبتتحدّث لوحدها كل 20 ثانية تقريبًا. تقدر تحرّك الأعضاء عشان تستكشف، بس ده مش بيتحفظ.'];
 if (SRC.mode === 'dir') return ['live', SRC.dirName, `مربوط بمجلد «${SRC.dirName}»: القراءة والحفظ مباشرة، وتُحدَّث الخريطة تلقائيًّا عند تعديل الملفات.`];
 if (SRC.mode === 'files') return ['warn', 'قراءة فقط', `مقروء من مجلد «${SRC.dirName}» للقراءة فقط في هذا المتصفح: يُحفظ ما تغيّره بتنزيل الملفات.`];
 if (SRC.pendingDir) return ['warn', 'أعد الربط', `المجلد «${SRC.pendingDir.name}» محفوظ، ويحتاج المتصفح إلى إذنك مرة أخرى.`];
 if (hasSeed) return ['', 'نسخة مشاركة', `نسخة للمشاهدة بتاريخ ${SEED.builtAt || '—'} فيها الأعضاء وملفات العقد.`];
 return ['', 'نسخة مضمّنة', 'تعمل الآن على نسخة مضمّنة في الصفحة. اربط مجلد المشروع ليُقرأ team.csv وملفات العقد، ويُحفظ ما تغيّره.'];
}
function renderSrc() {
 const [cls, short_] = srcInfo(), b = $('#hSrc');
 b.className = 'hb ' + cls; $('#hSrcT').textContent = short_; b.title = srcInfo()[2];
 const ro = viewOnly(); document.body.classList.toggle('ro', ro);
 if (ro && mode === 'link') setMode('move');
 const n = editCount() + (boardDirty ? 1 : 0), hs = $('#hSave');
 hs.hidden = ro || !(n && SRC.mode !== 'embedded');
 hs.title = SRC.gh ? 'حفظ على GitHub (Ctrl+S)' : 'حفظ التغييرات في ملفات المشروع (Ctrl+S)';
}
const bar = (title, back, extra = '') => `<div class="pbar">${back ? `<button class="ib" data-act="back" aria-label="رجوع">${ic('back')}</button>` : ''}<h2>${title}</h2>${extra}<button class="ib xb" data-act="close" aria-label="إغلاق">${ic('close')}</button></div>`;
function renderPanel(dir = 'fw') {
 panel.classList.toggle('wide', !!detail && detail.k === 'd');
 $$('.tabs [data-tab]').forEach(b => { const on = !detail && b.dataset.tab === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
 let h;
 if (detail) h = detail.k === 'm' ? memberView(detail.id) : detail.k === 'l' ? linkView(detail.id) : detail.k === 's' ? subView(detail.id) : docView(detail.id);
 else h = tab === 'members' ? membersView() : tab === 'contract' ? contractView() : toolsView();
 const keep = dir === 'none' ? pv.scrollTop : 0;
 pv.innerHTML = h; pv.scrollTop = keep;
 if (dir !== 'none') { pv.classList.remove('fw', 'bk'); void pv.offsetWidth; pv.classList.add(dir === 'bk' ? 'bk' : 'fw'); }
 fixDocLinks(); syncNav();
 panel.classList.toggle('edit', !!docEdit);
 if (docEdit && LPS) { const box = $('#lp', pv); if (box) { box.addEventListener('click', lpClick); lpMount(); } }
}
function membersView() {
 return `${bar(`الأعضاء <span class="cnt">${members.length}</span>`)}
 <label class="search">${ic('search')}<span class="sr">بحث</span><input type="search" id="q" value="${esc(q)}" placeholder="ابحث بالاسم أو المهمة أو المسار" autocomplete="off"></label>
 <div class="chips" role="group" aria-label="تصفية حسب التخصص">${[['', 'الكل'], ...TR.map(k => [k, k])].map(([k, t]) => `<button class="chip${fT === k ? ' on' : ''}" data-f="${k}">${k ? `<i class="sw" style="background:var(${Z[k].v})"></i>` : ''}${t}</button>`).join('')}</div>
 <div id="mlist">${listHTML()}</div>`;
}
function listHTML() {
 const qq = q.trim().toLowerCase();
 const arr = members.filter(m => (!fT || m.track === fT) && (!qq || [m.name, m.task, m.subtrack, m.notes, m.group].join(' ').toLowerCase().includes(qq)));
 if (!arr.length) return '<div class="empty">لا توجد نتائج مطابقة.</div>';
 return TR.map(k => {
  const xs = arr.filter(m => m.track === k); if (!xs.length) return '';
  return `<h4 class="lh"><i class="sw" style="background:var(${Z[k].v})"></i>${k} — ${Z[k].ar}<span>${xs.length}</span></h4>` + xs.map(m => `<button class="mi${sel && sel.id === m.name ? ' on' : ''}" data-n="${esc(m.name)}"><i class="av sm" style="--c:${rgb(tint(pos[m.name] || [Z[k].x, Z[k].y], k))}"></i><span class="mt"><b>${esc(m.name)}</b><small>${m.group ? 'المجموعة ' + esc(m.group) + ' · ' : ''}${m.task ? esc(m.task) : 'لم تُحدَّد المهمة بعد'}</small></span>${m.subtrack ? `<span class="tag">${esc(m.subtrack)}</span>` : ''}</button>`).join('');
 }).join('');
}
function contractView() {
 return `${bar('العقد')}<p class="hint" style="margin-top:0">اضغط على أي تقاطع في الخريطة أو على بطاقة هنا لفتح ملف العقد. تُكتب الملفات داخل مجلد <code>contract/</code> وتُراجَع بتغيير الحالة في رأس الملف.</p>
 ${!viewOnly() && badNames().length ? `<p class="hint late">أسامي في العقود مش موجودة في ملف الفريق: ${badNames().map(([n, ids]) => `${esc(n)} (<bdi>${esc([...new Set(ids)].join('، '))}</bdi>)`).join(' · ')}</p>` : ''}
 ${IF.map(f => { const d = DOCS[f.id], st = d && d.ok ? stOf(d.meta.status) : null, mt = d && d.ok ? d.meta : {};
  return `<button class="dc" data-doc="${f.id}">${st ? `<span class="st ${st[1]}">${st[0]}</span>` : '<span class="st none">غير مربوط</span>'}<b>${esc(f.t)}</b><small>${esc(f.s)}</small><p>${flowsHTML(f).join('<br>')}</p><span class="meta">${st ? `الإصدار ${esc(mt.version || '—')} · آخر تحديث ${esc(mt.updated || '—')} · المراجعون ${(Array.isArray(mt.reviewers) ? mt.reviewers.length : 0)}` : esc(f.doc)}</span></button>`; }).join('')}`;
}
const OPS = [['ok', 'واضح تمامًا', 'مطابق لصف في عقد «معتمد».'], ['draft', 'باهت شوية', 'مطابق لصف في عقد لسه «مسودة» أو «قيد المراجعة».'], ['free', 'باهت', 'حر: مش في العقد، أو نوعه مختلف عن العقد، أو جوه نفس التخصص.']];
function legendHTML() {
 return `${[...Object.keys(TY), 'free'].map(t => `<div class="lg">${sample(t)}<div><b>${TYX(t).ar}</b><span>${TYX(t).d}</span></div></div>`).join('')}
 <h4 class="lgh">الشفافية = الحالة</h4>
 ${OPS.map(([k, a, b]) => `<div class="lg lvs lv-${k}">${sample('ctrl')}<div><b>${a}</b><span>${b}</span></div></div>`).join('')}
 <p class="hint">في وضع التعديل: اضغط مرتين على أي خط عشان تكتب عليه، واسحب الكلام لأي مكان فاضي.</p>`;
}
/* ---------- دليل الخطوط (زر «؟») ---------- */
const leg = $('#legpop'), legOpen = () => !leg.hidden;
function openLegend() { closeChooser(); leg.innerHTML = `<div class="pbar"><h2>دليل الخطوط</h2><button class="ib" data-x aria-label="إغلاق">${ic('close')}</button></div>${legendHTML()}`; leg.style.top = ($('.tbar').offsetHeight + 20) + 'px'; leg.hidden = false; $('#zHelp').setAttribute('aria-expanded', 'true'); }
function closeLegend() { if (!leg.hidden) { leg.hidden = true; $('#zHelp').setAttribute('aria-expanded', 'false'); } }
leg.addEventListener('pointerdown', ev => ev.stopPropagation());
leg.addEventListener('click', ev => { if (ev.target.closest('[data-x]')) closeLegend(); });
/* لوحة «التحديث اللحظي» في وضع التعديل: الحالة، ومفتاح الجرس، وزرار تجربة */
function bellSec() {
 const k = SRC.gh.bell, L = LIVE.last;
 const st = !LIVE.on ? ['bad', `الصفحة مش سامعة على القناة${LIVE.err ? ` (${LIVE.err})` : ''}. الزوار برضه غالبًا مش هيسمعوا.`]
  : !k ? ['warn', 'سامعة، بس مفيش مفتاح جرس: الحفظ هيوصل للزوار بعد ما GitHub Pages ينشر (حوالي دقيقة).']
  : L && L.why ? ['bad', `آخر جرس مبعتش: ${L.why}`]
  : ['ok', L ? 'شغال: آخر حفظ ظهر عند الكل على طول.' : 'جاهز: سامعة على القناة، ومفتاح الجرس موجود.'];
 return `<section class="sec"><h3 class="sh">التحديث اللحظي (الجرس)</h3>
  <div class="bst ${st[0]}"><i class="led"></i><span>${esc(st[1])}</span></div>
  <label class="fld"><span>مفتاح الجرس (Ably publish)${k ? ': موجود' : ''}</span><input id="bellKey" type="password" dir="ltr" placeholder="${k ? '•••••••• (اكتب جديد عشان تغيّره)' : 'xxxx.yyyy:zzzz'}" autocomplete="off" spellcheck="false"></label>
  <div class="row wrap"><button class="btn grow" data-act="bellSet">${ic('save')}${k ? 'غيّر المفتاح' : 'حط المفتاح'}</button><button class="btn grow" data-act="bellTest" ${k ? '' : 'disabled'}>${ic('refresh')}جرّب الجرس</button>${k ? `<button class="btn grow" data-act="bellDel">${ic('trash')}شيله</button>` : ''}</div>
  <p class="hint">«جرّب الجرس» بيبعت رسالة اختبار الزوار بيتجاهلوها، ويقولك وصلت في قد إيه. المفتاح بيتحفظ في المتصفح ده بس، زي مفتاح GitHub.</p>
 </section>`;
}
function toolsView() {
 const [cls, , long] = srcInfo(), n = editCount();
 const canLink = SRC.mode !== 'http';
 const subs = Object.keys(SE), ro = viewOnly();
 const head = `${bar('الأدوات')}
 <section class="sec"><h3 class="sh" style="margin-top:4px">مصدر البيانات</h3>
  <div class="srcbox ${cls}"><b><i class="led"></i>${esc(srcInfo()[1])}</b><span class="mute">${esc(long)}</span>${SRC.csvErr ? `<p class="hint" style="color:var(--bad)">${esc(SRC.csvErr)}</p>` : ''}</div>`;
 const view = `<section class="sec"><h3 class="sh">العرض</h3>
  <div class="tgl"><span>إظهار الأسماء</span><button class="sw2" role="switch" aria-checked="${showNames}" data-act="names" aria-label="إظهار الأسماء"></button></div>
  <div class="tgl"><span>السمة</span><div class="seg" role="group">${[['', 'تلقائي'], ['light', 'فاتح'], ['dark', 'داكن']].map(([k, t]) => `<button data-theme="${k}" class="${theme === k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
  <div class="row wrap"><button class="btn grow" data-act="arrange">${ic('grid')}ترتيب تلقائي</button><button class="btn grow" data-act="fit">${ic('fit')}ملاءمة الشاشة</button></div>
  ${ro ? '' : `<div class="row"><button class="btn danger grow" data-act="clear" ${links.length ? '' : 'disabled'}>${ic('trash')}مسح كل الخطوط (${links.length})</button></div>`}
 </section>`;
 const legend = `<section class="sec"><h3 class="sh">أنواع الخطوط</h3>${legendHTML()}</section>`;
 if (ro) {
  const g = ghGuess(), web = SRC.mode === 'http';
  return `${head}
  <div class="row wrap"><button class="btn grow" data-act="reload">${ic('refresh')}إعادة القراءة</button></div>
 </section>${legend}${view}
 ${web ? `<section class="sec"><h3 class="sh">وضع التعديل</h3>
  <p class="hint">للي عنده صلاحية على ريبو الموقع بس. كل حفظ بيتسجّل في GitHub على طول. محتاج مفتاح <b>fine-grained token</b> لريبو الموقع ده لوحده، بصلاحية <b>Contents: Read and write</b>، ومدته قصيرة.</p>
  <label class="fld"><span>الريبو (owner/repo)</span><input id="ghRepo" dir="ltr" value="${esc(g.owner && g.repo ? `${g.owner}/${g.repo}` : '')}" placeholder="username/repo" autocomplete="off" spellcheck="false"></label>
  <label class="fld"><span>المفتاح (token)</span><input id="ghTok" type="password" dir="ltr" placeholder="github_pat_…" autocomplete="off" spellcheck="false"></label>
  ${liveCfg() ? `<label class="fld"><span>مفتاح الجرس (Ably publish): اختياري، عشان التعديل يظهر عند الكل في ثانية</span><input id="ghBell" type="password" dir="ltr" placeholder="xxxx.yyyy:zzzz" autocomplete="off" spellcheck="false"></label>` : ''}
  <label class="ckb"><input type="checkbox" id="ghRem"><span>افتكرني على الجهاز ده (ماتعلّمش عليها في جهاز حد تاني)</span></label>
  <div class="row wrap"><button class="btn pri grow" data-act="ghOn">${ic('save')}دخول وضع التعديل</button><a class="btn grow" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">${ic('link')}إنشاء مفتاح</a></div>
 </section>` : ''}`;
 }
 return `${head}
  ${SRC.gh ? `<div class="row wrap"><button class="btn grow" data-act="ghOff">${ic('close')}خروج من وضع التعديل</button></div>` : ''}
  <div class="row wrap">
   ${SRC.pendingDir && SRC.mode === 'embedded' ? `<button class="btn pri grow" data-act="relink">${ic('folder')}إعادة ربط «${esc(SRC.pendingDir.name)}»</button>` : ''}
   ${canLink ? `<button class="btn grow" data-act="link">${ic('folder')}${SRC.mode === 'embedded' ? 'ربط مجلد المشروع' : 'ربط مجلد آخر'}</button>` : ''}
   ${SRC.mode !== 'embedded' ? `<button class="btn grow" data-act="reload">${ic('refresh')}إعادة القراءة</button>` : ''}
  </div>
  <div class="row wrap">
   <button class="btn pri grow" data-act="save" ${SRC.mode === 'embedded' && !n && !boardDirty ? 'disabled' : ''}>${ic(SRC.writable ? 'save' : 'down')}${SRC.gh ? 'حفظ على GitHub' : SRC.writable ? 'حفظ في المشروع' : 'تنزيل الملفين'}${n || boardDirty ? ` (${n + (boardDirty ? 1 : 0)})` : ''}</button>
  </div>
  <div class="row wrap"><button class="btn grow" data-act="dlcsv">${ic('down')}team.csv</button><button class="btn grow" data-act="dljson">${ic('down')}board.json</button></div>
  <p class="hint">${SRC.gh ? 'الحفظ بيعمل commit لـ <code>data/team.csv</code> و<code>data/board.json</code> في الريبو. كل اللي في الملفين دول ظاهر لكل زوار الموقع.' : 'يُفتح <code>data/team.csv</code> في Excel مباشرة. احفظه بصيغة «CSV UTF-8» حتى تبقى الأسماء العربية سليمة، وتتحدث الخريطة وحدها بعد الحفظ.'}</p>
 </section>
 ${SRC.gh && liveCfg() ? bellSec() : ''}
 ${legend}
 ${view}
 <section class="sec"><h3 class="sh">المسارات الفرعية</h3>
  ${subs.length ? subs.map(s => `<button class="mi" data-s="${esc(s)}"><i class="av sm" style="--c:${rgb(SE[s].col)}"></i><span class="mt"><b>${esc(s)}</b><small>${SE[s].members.map(short).map(esc).join('، ')}</small></span><span class="tag">${SE[s].members.length}</span></button>`).join('')
  : '<p class="hint">لا توجد مسارات فرعية بعد. اكتب اسم المسار الفرعي لكل عضو في عمود «المسار الفرعي» داخل team.csv، أو من بطاقة العضو هنا، فتتجمع الأسماء المتشابهة في غشاء واحد على الخريطة.</p>'}
 </section>`;
}
function itemRow(x, dir) {
 const who = (dir === 'out' ? x.whom : x.who).join('، ') || '—', late = itemLate(x);
 return `<button class="mi it" data-doc="${x.doc}"><span class="itid">${esc(x.id)}</span><span class="mt"><b><bdi>${esc(x.q)}</bdi></b><small>${dir === 'out' ? 'لـ' : 'من'} ${esc(who)}${x.wait.length && !itemDone(x) ? ` · مستني <bdi>${esc(x.wait.join('، '))}</bdi>` : ''}</small><small class="${late ? 'late' : ''}">${late ? 'فات ميعاده: ' : ''}${esc(dueTxt(x.due))} · ${esc(x.st)}</small></span></button>`;
}
function itemsHTML(n) {
 const by = (a, b) => (a.due || '9').localeCompare(b.due || '9'), out = ITEMS.filter(x => x.who.includes(n)).sort(by), inn = ITEMS.filter(x => x.whom.includes(n)).sort(by);
 return `${out.length ? `<h3 class="sh">مستنيين منه (${out.length})</h3>${out.map(x => itemRow(x, 'out')).join('')}` : ''}${inn.length ? `<h3 class="sh">هو مستني (${inn.length})</h3>${inn.map(x => itemRow(x, 'in')).join('')}` : ''}`;
}
/* أسامي في العقود مش موجودة في team.csv (بتظهر لأدهم في وضع التعديل بس) */
function badNames() { const m = {}; ITEMS.forEach(x => [...x.who, ...x.whom].forEach(n => { if (!byName[n]) (m[n] = m[n] || []).push(x.id); })); return Object.entries(m); }
function memberView(n) {
 const m = byName[n]; if (!m) return `${bar('عضو', true)}<div class="empty">لم يعد هذا العضو موجودًا في team.csv.</div>`;
 const c = rgb(tint(pos[n] || [0, 0], m.track));
 const out = links.map((l, k) => ({ l, k })).filter(x => x.l.a === n), inn = links.map((l, k) => ({ l, k })).filter(x => x.l.b === n);
 const ed = edits[n] ? Object.keys(edits[n]).length : 0, ro = viewOnly();
 const li = (x, dirTxt, other) => `<button class="mi" data-l="${x.k}">${sample(x.l.t)}<span class="mt"><b>${dirTxt} ${esc(other)}</b><small>${TYX(x.l.t).ar}${x.l.label ? ' · ' + esc(x.l.label) : ''}</small></span></button>`;
 return `${bar('عضو', true)}
 <div class="hero"><i class="av" style="--c:${c}"></i><div><h2>${esc(m.name)}</h2><p><span class="tk ${m.track}">${m.track}</span>${esc(Z[m.track].ar)}${m.group ? ` · المجموعة ${esc(m.group)}` : ''}</p></div></div>
 ${ro ? `${m.subtrack ? `<div class="fld"><span>المسار الفرعي</span><div class="rov">${esc(m.subtrack)}</div></div>` : ''}
 <div class="fld"><span>يعمل على</span><div class="rov${m.task ? '' : ' empty2'}">${m.task ? esc(m.task) : 'لسه ماتحدّدش'}</div></div>
 ${m.notes ? `<div class="fld"><span>ملاحظات</span><div class="rov">${esc(m.notes)}</div></div>` : ''}`
 : `<label class="fld"><span>المسار الفرعي</span><input id="fSub" list="subsList" value="${esc(m.subtrack)}" placeholder="مثال: منصة اختبار المولد" autocomplete="off" enterkeyhint="done"></label>
 <datalist id="subsList">${Object.keys(SE).map(s => `<option value="${esc(s)}">`).join('')}</datalist>
 <label class="fld"><span>يعمل على</span><textarea id="fTask" rows="2" placeholder="المهمة الحالية">${esc(m.task)}</textarea></label>
 <label class="fld"><span>ملاحظات (عامة: بتظهر لكل الزوار)</span><textarea id="fNotes" rows="2">${esc(m.notes)}</textarea></label>
 <p class="hint">${ed ? `تعديلات لم تُحفظ بعد في team.csv (${ed}).` : 'هذه الحقول مقروءة من data/team.csv، وما تغيّره يُكتب فيه عند الحفظ.'}</p>`}
 <div class="row wrap">${ro ? '' : `<button class="btn grow" data-act="startLink">${ic('link')}ابدأ خطًّا من هذا العضو</button>`}<button class="btn grow" data-act="center">${ic('fit')}إظهاره على الخريطة</button></div>
 ${itemsHTML(n)}
 <h3 class="sh">الروابط (${out.length + inn.length})</h3>
 ${out.length + inn.length ? out.map(x => li(x, 'إلى', x.l.b)).join('') + inn.map(x => li(x, 'من', x.l.a)).join('') : `<p class="hint">${ro ? 'مفيش خطوط للعضو ده لسه.' : 'لا توجد خطوط بعد. فعّل «ربط» ثم اسحب من هذا العضو إلى عضو آخر.'}</p>`}`;
}
function linkView(k) {
 const l = links[k]; if (!l) return `${bar('خط', true)}<div class="empty">حُذف هذا الخط.</div>`;
 const head = `${bar('خط', true)}
 <div class="lkhead"><button class="who" data-n="${esc(l.a)}">${esc(l.a)}</button><span class="mute">${ic('arrow')}</span><button class="who" data-n="${esc(l.b)}">${esc(l.b)}</button></div>
 <p class="hint">من اللي بيدّي (يمينًا) لـ اللي بياخد (يسارًا).</p>`;
 const s = linkStatus(l), A = byName[l.a], B = byName[l.b];
 const stBox = `<div class="lst lv-${s.lv}"><span class="lsw">${sample(l.t)}</span><div><b>${s.lv === 'ok' ? 'معتمد في العقد' : s.lv === 'draft' ? `في العقد (${esc(s.st)})` : s.diff ? 'مختلف عن العقد' : 'خط حر'}</b>
  <span>${s.lv === 'free' ? esc(s.why || '') : `${s.guess ? 'نفس النوع والاتجاه في' : `يطابق «${esc(s.qs.join(' · '))}» في`} <button class="lnkb" data-doc="${s.doc}">${esc(docTitle(s.doc))}</button>`}</span></div></div>`;
 if (viewOnly()) return `${head}${stBox}
 <div class="lg">${sample(l.t)}<div><b>${TYX(l.t).ar}</b><span>${TYX(l.t).d}</span></div></div>
 ${l.label ? `<div class="fld"><span>الكلام اللي على الخط</span><div class="rov">${esc(l.label)}</div></div>` : ''}`;
 const rows = A && B ? pairRows(A.track, B.track) : [];
 return `${head}${stBox}
 <div class="seg3" role="group" aria-label="نوع الخط">${[...Object.keys(TY), 'free'].map(t => `<button data-type="${t}" class="${l.t === t ? 'on' : ''}">${sample(t)}${TYX(t).ar}</button>`).join('')}</div>
 <p class="hint">${TYX(l.t).d}</p>
 ${rows.length ? `<div class="fld"><span>من العقد (${A.track} → ${B.track}): اضغط على اللي بيتبعت</span><div class="chips" style="margin-top:0">${qChips(l, rows)}</div></div>` : ''}
 <label class="fld"><span>الكلام اللي على الخط (اختياري)</span><input id="fLabel" value="${esc(l.label)}" maxlength="60" dir="auto" placeholder="مثل rpm أو PWM أو torque" autocomplete="off" enterkeyhint="done"></label>
 <p class="hint">أو اضغط مرتين على الخط نفسه واكتب عليه. وتقدر تسحب الكلام لأي مكان فاضي جنب الخط.</p>
 <div class="row wrap"><button class="btn grow" data-act="swap">${ic('swap')}عكس الاتجاه</button>${l.labelPos ? `<button class="btn grow" data-act="lpReset">${ic('refresh')}رجّع الكلام لنص الخط</button>` : ''}<button class="btn danger grow" data-act="del">${ic('trash')}حذف الخط</button></div>`;
}
function subView(s) {
 const S = SE[s]; if (!S) return `${bar('مسار فرعي', true)}<div class="empty">لم يعد هذا المسار الفرعي موجودًا.</div>`;
 const tr = {}; S.members.forEach(n => tr[byName[n].track] = (tr[byName[n].track] || 0) + 1);
 return `${bar('مسار فرعي', true)}
 <div class="hero"><i class="av" style="--c:${rgb(S.col)}"></i><div><h2>${esc(s)}</h2><p>${Object.entries(tr).map(([k, v]) => `<span class="tk ${k}">${k} ${v}</span>`).join(' ')}</p></div></div>
 ${viewOnly() ? '' : `<label class="fld"><span>اسم المسار الفرعي</span><input id="fRename" value="${esc(s)}" autocomplete="off" enterkeyhint="done"></label>
 <p class="hint">تغيير الاسم هنا يغيّره لكل أعضاء المسار. اسحب وسم المسار على الخريطة لتحريك المجموعة كلها.</p>`}
 <h3 class="sh">الأعضاء (${S.members.length})</h3>
 ${S.members.map(n => { const m = byName[n]; return `<button class="mi" data-n="${esc(n)}"><i class="av sm" style="--c:${rgb(tint(pos[n], m.track))}"></i><span class="mt"><b>${esc(n)}</b><small>${m.track}${m.task ? ' · ' + esc(m.task) : ''}</small></span></button>`; }).join('')}`;
}
function docView(id) {
 const f = IFby[id], d = DOCS[id];
 const sum = `<div class="sumbox"><b>الملخص</b>${flowsHTML(f).map(x => `<div class="ltr">${x}</div>`).join('')}<span class="mute">${esc(f.n)}</span></div>`;
 if (!d) return `${bar('عقد', true)}<div class="skel" style="width:40%"></div><div class="skel"></div><div class="skel" style="width:85%"></div><div class="skel" style="width:70%"></div>`;
 if (!d.ok) return `${bar('عقد', true)}<div class="dochead"><span class="st none">غير مربوط</span><h2>${esc(f.t)}</h2><p class="mute">${esc(f.s)}</p><button class="path" data-act="copy" data-path="${esc(f.doc)}">${ic('copy')}<code>${esc(f.doc)}</code></button></div>${sum}
  <p class="hint">${SRC.mode === 'embedded' ? 'اربط مجلد المشروع من «الأدوات» لعرض ملف العقد، أو شغّل start.cmd.' : 'تعذّرت قراءة الملف: ' + esc(d.err)}</p>
  ${SRC.mode === 'embedded' ? `<div class="row"><button class="btn pri grow" data-act="${SRC.pendingDir ? 'relink' : 'link'}">${ic('folder')}${SRC.pendingDir ? 'إعادة الربط' : 'ربط مجلد المشروع'}</button></div>` : ''}`;
 const mt = d.meta, st = stOf(mt.status), list = v => Array.isArray(v) ? v.join('، ') : (v || '');
 if (docEdit === id) {
  if (!LPS || LPS.id !== id) lpStart(id);
  return `${bar('تعديل: ' + esc(mt.title || f.t), true)}
 <div class="lpbar"><div class="seg" role="group" aria-label="طريقة التعديل"><button data-act="lpMode" data-m="lp" class="${LPS.mode === 'lp' ? 'on' : ''}">معاينة حية</button><button data-act="lpMode" data-m="raw" class="${LPS.mode === 'raw' ? 'on' : ''}">Markdown كامل</button></div><span class="lpdirty" id="lpDirty"${lpDirty() ? '' : ' hidden'}>● تعديلات ماتحفظتش</span></div>
 ${LPS.restored ? `<div class="lprest${LPS.restored === 'stale' ? ' stale' : ''}"><span>${LPS.restored === 'stale' ? 'رجّعتلك تعديلات ماتحفظتش من قبل، بس العقد اتغيّر على الموقع من ساعتها. راجعها قبل ما تحفظ عشان متمسحش تعديل حد تاني.' : 'رجّعتلك تعديلات ماتحفظتش من المرة اللي فاتت.'}</span><button class="btn" data-act="lpDiscard">${ic('close')}ارمِها وابدأ من المحفوظ</button></div>` : ''}
 <p class="hint" style="margin-top:0">${LPS.mode === 'lp' ? 'اضغط على أي جزء عشان تكتب فيه، وبيرجع يتعرض لما تسيبه. الأسهم ↑↓ بتنقلك بين الأجزاء، وEnter مرتين = فقرة جديدة، وEsc للخروج. Ctrl+ضغطة على لينك بتفتحه.' : `ده نص <code>${esc(f.doc)}</code> كله. الرأس اللي بين سطرين <code>---</code> فيه الحالة والإصدار والمراجعين.`} (Ctrl+S للحفظ)</p>
 <div class="md lp${LPS.mode === 'raw' ? ' raw' : ''}" id="lp"></div>
 <div class="row wrap lpsave"><button class="btn pri grow" data-act="docSave">${ic(SRC.writable ? 'save' : 'down')}${SRC.gh ? 'حفظ على GitHub' : SRC.writable ? 'حفظ العقد' : 'تنزيل الملف'}</button><button class="btn grow" data-act="docCancel">${ic('close')}إلغاء</button></div>`;
 }
 return `${bar(esc(mt.title || f.t), true)}
 <div class="dochead"><span class="st ${st[1]}">${st[0]}</span><h2>${esc(mt.title || f.t)}</h2><p class="mute" style="margin:2px 0 0">${esc(mt.interface || f.s)}</p>
  <div class="metas"><span>الإصدار ${esc(mt.version || '—')}</span><span>آخر تحديث ${esc(mt.updated || '—')}</span><span>الكتّاب: ${esc(list(mt.owners) || '—')}</span><span>المراجعون: ${esc(list(mt.reviewers) || '—')}</span></div>
  <button class="path" data-act="copy" data-path="${esc(f.doc)}" title="نسخ مسار الملف">${ic('copy')}<code>${esc(f.doc)}</code></button>
  ${viewOnly() ? '' : `<div class="row"><button class="btn grow" data-act="docEdit">${ic('file')}تعديل نص العقد</button></div>`}</div>
 <article class="md">${d.html}</article>`;
}
function fixDocLinks() {
 $$('.md a', pv).forEach(a => {
  const h = (a.getAttribute('href') || '').replace(/^\.\//, '');
  const f = IF.find(x => x.doc === h || x.doc.endsWith('/' + h));
  if (f) { a.dataset.doc = f.id; a.removeAttribute('target'); a.setAttribute('href', '#'); }
 });
}

/* أحداث اللوح (تفويض واحد) */
pv.addEventListener('click', ev => {
 const b = ev.target.closest('[data-act],[data-doc],[data-n],[data-l],[data-s],[data-type],[data-f],[data-theme],[data-q]'); if (!b) return;
 if (b.tagName === 'A') ev.preventDefault();
 const d = b.dataset;
 if (d.act) return act(d.act, b);
 if (d.q != null) { if (detail && detail.k === 'l') pickQ(detail.id, d.q, d.qt); return; }
 if (d.doc) return openDoc(d.doc);
 if (d.n) { select({ k: 'm', id: d.n }); centerOn(d.n); return; }
 if (d.l != null) return select({ k: 'l', id: +d.l });
 if (d.s) return select({ k: 's', id: d.s });
 if (d.type && detail && detail.k === 'l') { const l = links[detail.id]; if (l) { l.t = d.type; buildLinks(); touch(); renderPanel('none'); } return; }
 if (d.f != null) { fT = d.f; $$('.chips .chip', pv).forEach(c => c.classList.toggle('on', c.dataset.f === fT)); $('#mlist').innerHTML = listHTML(); return; }
 if (d.theme != null) { setTheme(d.theme); renderPanel('none'); }
});
pv.addEventListener('input', ev => {
 const t = ev.target;
 if (t.id === 'q') { q = t.value; $('#mlist').innerHTML = listHTML(); }
 else if ((t.id === 'fTask' || t.id === 'fNotes') && detail && detail.k === 'm') { clearTimeout(t._t); t._t = setTimeout(() => setEdit(detail.id, t.id === 'fTask' ? 'task' : 'notes', t.value.trim()), 300); }
 else if (t.id === 'fLabel' && detail && detail.k === 'l') { const l = links[detail.id]; if (l) { l.label = t.value.trim(); clearTimeout(t._t); t._t = setTimeout(() => { buildLinks(); touch(); }, 250); } }
});
pv.addEventListener('change', ev => {
 const t = ev.target;
 if (t.id === 'fSub' && detail && detail.k === 'm') { setEdit(detail.id, 'subtrack', t.value.trim()); toast(t.value.trim() ? `أُضيف إلى «${t.value.trim()}».` : 'أُزيل من المسار الفرعي.', 'ok'); }
 if (t.id === 'fRename' && detail && detail.k === 's') {
  const nv = t.value.trim(), old = detail.id; if (!nv || nv === old) return;
  SE[old].members.slice().forEach(n => setEdit(n, 'subtrack', nv));
  select({ k: 's', id: nv }, 'none'); toast(`أُعيدت التسمية إلى «${nv}».`, 'ok');
 }
});
pv.addEventListener('keydown', ev => {
 if (ev.key !== 'Enter' || ev.target.tagName !== 'INPUT' || ev.target.id === 'q') return;
 if (ev.target.id === 'ghTok' || ev.target.id === 'ghRepo' || ev.target.id === 'ghBell') { const b = $('[data-act="ghOn"]', pv); if (b && !b.disabled) act('ghOn', b); }
 else if (ev.target.id === 'bellKey') { const b = $('[data-act="bellSet"]', pv); if (b) act('bellSet', b); }
 else ev.target.blur();
});
let armT = 0;
async function act(a, b) {
 switch (a) {
  case 'back': select(null, 'bk'); if (MOB.matches) openSheet(); break;
  case 'close': if (MOB.matches) { closeSheet(); if (detail) { detail = null; sel = null; updSel(); applyFocus(); } } else select(null, 'bk'); break;
  case 'startLink': setMode('link'); setSrc(detail.id); if (MOB.matches) closeSheet(); toast('اختر العضو المستقبِل، أو اسحب منه إليه.'); break;
  case 'center': if (MOB.matches) closeSheet(); centerOn(detail.id); break;
  case 'swap': { const l = links[detail.id]; if (l) { [l.a, l.b] = [l.b, l.a]; buildLinks(); touch(); renderPanel('none'); } break; }
  case 'del': closeChooser(); closeLED(false); links.splice(detail.id, 1); buildLinks(); touch(); toast('حُذف الخط.'); select(null, 'bk'); break;
  case 'lpReset': { const l = links[detail.id]; if (l) { delete l.labelPos; buildLinks(); touch(); renderPanel('none'); } break; }
  case 'link': linkFolder(); break;
  case 'relink': relink(); break;
  case 'reload': await loadAll(); toast('أُعيدت قراءة الملفات.', 'ok'); break;
  case 'save': save(); break;
  case 'dlcsv': download('team.csv', toCSV(members, TEAM_META), 'text/csv;charset=utf-8'); break;
  case 'dljson': download('board.json', JSON.stringify(boardObj(Date.now()), null, 2), 'application/json'); break;
  case 'names': showNames = !showNames; bd.classList.toggle('nolb', !showNames); b.setAttribute('aria-checked', showNames); savePrefs(); for (const n in E) E[n].flip = null; schedule(); remeasure(); break;
  case 'arrange': tweenTo(layout()); toast('رُتِّب الأعضاء حسب التخصص ثم المسار الفرعي.'); break;
  case 'fit': if (MOB.matches) closeSheet(); fit(); break;
  case 'clear':
   if (!b.classList.contains('arm')) { b.classList.add('arm'); b.lastChild.textContent = 'اضغط مرة أخرى للتأكيد'; clearTimeout(armT); armT = setTimeout(() => { if (b.isConnected) renderPanel('none'); }, 3000); break; }
   closeChooser(); closeLED(false); links = []; buildLinks(); touch(); toast('مُسحت كل الخطوط.'); renderPanel('none'); break;
  case 'copy': try { await navigator.clipboard.writeText(b.dataset.path); toast('نُسخ مسار الملف.', 'ok'); } catch (_) { toast(b.dataset.path); } break;
  case 'ghOn': {
   const rp = ($('#ghRepo').value || '').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$|\/+$/g, ''), tok = ($('#ghTok').value || '').trim(), bellKey = (($('#ghBell') || {}).value || '').trim();
   const [owner, repo] = rp.split('/');
   if (!owner || !repo) { toast('اكتب الريبو بالشكل ده: username/repo', 'bad'); break; }
   if (!tok) { toast('اكتب المفتاح (token) الأول.', 'bad'); break; }
   const c = CFG.github || {};
   b.disabled = true; toast('بتأكد من المفتاح…');
   try { await ghConnect({ owner, repo, branch: c.branch || '', dir: c.dir || '', token: tok, ...(bellKey ? { bell: bellKey } : {}) }, $('#ghRem').checked); await loadAll(); toast('دخلت وضع التعديل. كل حفظ هيتسجّل على GitHub.', 'ok'); }
   catch (e) { toast(e.message || String(e), 'bad'); if (b.isConnected) b.disabled = false; }
   break;
  }
  case 'bellSet': case 'bellDel': {
   const v = a === 'bellDel' ? '' : (($('#bellKey') || {}).value || '').trim();
   if (a === 'bellSet' && !/^[^.\s:]+\.[^.\s:]+:\S+$/.test(v)) { toast('ده مش شكل مفتاح Ably (xxxx.yyyy:zzzz).', 'bad'); break; }
   const rem = !!(ghSaved() || {}).remember;
   if (v) SRC.gh.bell = v; else delete SRC.gh.bell;
   ghStore(SRC.gh, rem); LIVE.last = null; renderPanel('none');
   toast(v ? 'اتحط مفتاح الجرس. جرّبه بـ «جرّب الجرس».' : 'اتشال مفتاح الجرس.', 'ok'); break;
  }
  case 'bellTest': {
   b.disabled = true; toast('بجرّب الجرس…');
   const r = await bellTest(); LIVE.last = { at: Date.now(), why: r.ok ? '' : r.why };
   toast(r.ok ? `الجرس شغال: الرسالة راحت ورجعت في ${(r.ms / 1000).toFixed(1)} ثانية.` : `الجرس مش شغال: ${r.why}`, r.ok ? 'ok' : 'bad');
   renderPanel('none'); break;
  }
  case 'ghOff': ghDisconnect(); await loadAll(); toast('خرجت من وضع التعديل. المفتاح اتمسح من المتصفح ده.', 'ok'); break;
  case 'docEdit': if (!viewOnly() && detail && detail.k === 'd') { docEdit = detail.id; LPS = null; renderPanel('none'); } break;
  case 'docCancel':
   if (lpDirty() && !b.classList.contains('arm')) { b.classList.add('arm'); b.lastChild.textContent = 'اضغط تاني عشان ترمي التعديلات'; clearTimeout(armT); armT = setTimeout(() => { if (b.isConnected) { b.classList.remove('arm'); b.lastChild.textContent = 'إلغاء'; } }, 3000); break; }
   if (LPS) lpDraftDrop(LPS.id); docEdit = null; LPS = null; renderPanel('none'); break;
  case 'lpDiscard': if (LPS) { const id = LPS.id; lpDraftDrop(id); LPS = null; lpStart(id); renderPanel('none'); } break;
  case 'lpMode': if (LPS && b.dataset.m !== LPS.mode) {
   if (LPS.mode === 'lp') { LPS.active = -1; lpReflow(); LPS.rawText = lpJoin(LPS); LPS.mode = 'raw'; }
   else { Object.assign(LPS, lpSplit(LPS.rawText)); LPS.mode = 'lp'; LPS.active = -1; }
   renderPanel('none'); } break;
  case 'docSave': {
   const f = docEdit && IFby[docEdit]; if (!f || !LPS || busy) break;
   const text = lpRaw();
   if (!SRC.writable) { download(f.doc.split('/').pop(), text, 'text/markdown;charset=utf-8'); toast('نزل الملف. حطه في مجلد contract.', 'ok'); break; }
   busy = true; if (SRC.gh) toast('جاري الحفظ على GitHub…');
   try {
    const sha = await writeText(f.doc, text); setDoc(f, text); lastText[f.doc] = text;
    try { SRC.st[f.doc] = await stampOf(f.doc); } catch (_) {}
    lpDraftDrop(f.id); docEdit = null; LPS = null; updateCards(); renderPanel('none');
    if (!SRC.gh) toast('اتحفظ العقد.', 'ok'); else bellToast('اتحفظ العقد على GitHub', await bell(sha, [f.doc]));
   } catch (e) { toast(errMsg(e), 'bad'); }
   finally { busy = false; }
   break;
  }
 }
}

/* ================= الموبايل: الورقة السفلية والتنقل ================= */
function openSheet() { sheet = true; panel.classList.add('open'); syncNav(); }
function closeSheet() { sheet = false; panel.classList.remove('open'); syncNav(); }
const navOf = () => detail ? (detail.k === 'd' ? 'contract' : detail.k === 'l' ? 'map' : 'members') : tab;
function syncNav() { $$('.bnav [data-nav]').forEach(b => { const on = MOB.matches && sheet ? b.dataset.nav === navOf() : b.dataset.nav === 'map'; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'page' : 'false'); }); }
$$('.bnav [data-nav]').forEach(b => b.addEventListener('click', () => {
 const n = b.dataset.nav;
 if (n === 'map') { closeSheet(); return; }
 if (sheet && !detail && tab === n) { closeSheet(); return; }
 tab = n; detail = null; sel = null; updSel(); applyFocus(); renderPanel(); openSheet();
}));
$$('.tabs [data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; detail = null; sel = null; updSel(); applyFocus(); renderPanel(); }));
(() => {
 const g = $('#grab'); let y0 = null, dy = 0;
 g.addEventListener('pointerdown', e => { y0 = e.clientY; dy = 0; g.setPointerCapture(e.pointerId); panel.classList.add('dragging'); });
 g.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); panel.style.transform = `translateY(${dy}px)`; });
 const end = () => { if (y0 == null) return; y0 = null; panel.classList.remove('dragging'); panel.style.transform = ''; if (dy > 80) closeSheet(); };
 g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
})();

/* ================= شريط الأدوات ================= */
function setMode(m) {
 if (m === 'link' && viewOnly()) return;
 mode = m; $('#mMove').classList.toggle('on', m === 'move'); $('#mLink').classList.toggle('on', m === 'link');
 $('#mMove').setAttribute('aria-pressed', m === 'move'); $('#mLink').setAttribute('aria-pressed', m === 'link');
 bd.classList.toggle('lmode', m === 'link'); if (m === 'move') setSrc(null);
}
$('#mMove').onclick = () => setMode('move');
$('#mLink').onclick = () => { setMode('link'); toast('وضع الربط: اسحب من عضو إلى آخر، أو اضغط المصدر ثم المستقبِل.'); };
$('#types').innerHTML = `<button class="tb${ty === 'auto' ? ' on' : ''}" data-ty="auto" aria-pressed="${ty === 'auto'}" title="تلقائي: النوع بيتحدد من العقد حسب تخصص الطرفين، والعقد بيقترح الكميات" aria-label="تلقائي">${ic('auto')}<span class="tx">تلقائي</span></button>`
 + Object.keys(TY).map(t => `<button class="tb${t === ty ? ' on' : ''}" data-ty="${t}" aria-pressed="${t === ty}" title="${TY[t].ar}: ${TY[t].d}" aria-label="${TY[t].ar}">${sample(t)}<span class="tx">${TY[t].ar}</span></button>`).join('');
$$('#types [data-ty]').forEach(b => b.onclick = () => { ty = b.dataset.ty; $$('#types [data-ty]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); if (mode !== 'link') setMode('link'); if (linkSrc) rub.style.stroke = `var(${rubVar()})`; });
$('#zHelp').onclick = () => legOpen() ? closeLegend() : openLegend();
$('#zIn').onclick = () => zoomBtn(.75); $('#zOut').onclick = () => zoomBtn(1.33); $('#zFit').onclick = () => fit();
$('#hSrc').onclick = () => { tab = 'tools'; detail = null; renderPanel(); if (MOB.matches) openSheet(); };
$('#hSave').onclick = () => save();

/* ================= التفضيلات والسمة ================= */
let legSeen = false;
function savePrefs() { try { localStorage.setItem(LP, JSON.stringify({ names: showNames, theme, seen: true, leg: legSeen })); } catch (_) {} }
function readPrefs() { try { return JSON.parse(localStorage.getItem(LP) || '{}'); } catch (_) { return {}; } }
function setTheme(t) {
 theme = t; if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
 savePrefs(); requestAnimationFrame(applyColors);
}
DARK.addEventListener('change', () => { if (!theme) applyColors(); });

/* ================= رسائل قصيرة ================= */
let toastT = 0;
function toast(msg, kind = '') { const t = $('#toast'); t.textContent = msg; t.className = 'toast show ' + kind; clearTimeout(toastT); toastT = setTimeout(() => t.className = 'toast ' + kind, kind === 'bad' ? 5200 : 2600); }

/* ================= لوحة المفاتيح ================= */
document.addEventListener('keydown', ev => {
 const typing = /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '');
 if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 's') { ev.preventDefault(); save(); return; }
 if (typing) return;
 const onBoard = !document.activeElement || document.activeElement === document.body || bd.contains(document.activeElement);
 if (ev.key === 'Escape') { if (CH) closeChooser(); else if (legOpen()) closeLegend(); else if (linkSrc) setSrc(null); else if (detail && !docEdit) select(null, 'bk'); else if (sheet && !docEdit) closeSheet(); }
 else if ((ev.key === 'F2' || ev.key === 'Enter') && onBoard && sel && sel.k === 'l' && !viewOnly()) { ev.preventDefault(); openLabelEditor(sel.id); }
 else if (ev.key === '+' || ev.key === '=') zoomBtn(.8);
 else if (ev.key === '-') zoomBtn(1.25);
 else if (ev.key === '0') fit();
 else if (ev.key.toLowerCase() === 'l') setMode(mode === 'link' ? 'move' : 'link');
});

/* وانت بتكتب في أي خانة، أنيميشن الخطوط بيقف عشان الكتابة متتقلش */
const isField = el => !!el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable);
document.addEventListener('focusin', e => { if (isField(e.target)) document.body.classList.add('typing'); });
document.addEventListener('focusout', e => { if (isField(e.target) && !isField(e.relatedTarget)) document.body.classList.remove('typing'); });

/* ================= التشغيل ================= */
new ResizeObserver(() => { if (!userZoomed) fit(false); else setVB(); }).observe($('.boardWrap'));
MOB.addEventListener('change', () => { if (!MOB.matches) { panel.classList.remove('open'); sheet = false; } syncNav(); });
document.addEventListener('visibilitychange', () => { // الموبايل بيقفل الاتصال لما الشاشة تقفل: نرجّعه
 if (document.hidden) return;
 if (LIVE.es && LIVE.es.readyState === 2) { LIVE.es = null; LIVE.on = false; renderSrc(); }
 liveConnect(); poll();
});
const pollMs = () => { const P = CFG.pollSeconds || {}; return 1000 * (localEdit() ? P.local || 3.5 : LIVE.on ? P.liveOn || 300 : P.web || 20); };
(function loop() { setTimeout(async () => { try { await poll(); } catch (_) {} loop(); }, pollMs()); })();

(async () => {
 fillIcons();
 const pr = readPrefs(); showNames = pr.names !== false; theme = pr.theme || ''; legSeen = !!pr.leg;
 if (theme) document.documentElement.dataset.theme = theme;
 bd.classList.toggle('nolb', !showNames);
 readColors(); buildZones(); buildCards(); fit(false);
 // المسودة المحلية تظهر فورًا بس على جهازك (ملف أو localhost)، مش لزوار الموقع
 const onDevice = !/^https?:$/.test(location.protocol) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
 const local = onDevice && !hasSeed ? loadLocal() : null; if (local) { pos = local.pos || {}; links = localLinks(local.links); edits = local.edits || {}; }
 applyMembers(defList()); applyColors(); renderPanel('none'); renderSrc();
 await detectSource();
 await loadAll();
 liveConnect();
 if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); buildSubs(); buildLinks(); });
 if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', remeasure);
 if (!pr.seen) { toast(MOB.matches ? 'قرّب بإصبعين لرؤية الأسماء، واسحب أي عضو لتحريكه.' : 'اسحب الأعضاء لتحريكهم، واستخدم عجلة الفأرة للتكبير.'); savePrefs(); }
 if (!legSeen) { legSeen = true; savePrefs(); openLegend(); } // دليل الخطوط بيظهر أول زيارة بس، وبعدها من زر «؟»
})();
})();
