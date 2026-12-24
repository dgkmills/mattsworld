/* The clubhouse's engine room: saving, sounds, voices, stars, pop-ups, and moving between places. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- saving (everything stays on this device) ---------- */
const FRESH = { stars: 10, own: { 'o-beanbag': 1, 'o-rug': 1, 'o-plant': 1, 'o-lights': 1, 'c-red': 1 }, outfit: { cape: 'c-red' }, wall: 0, floor: 0,
  items: [{ n: 'o-rug', x: 760, y: 800 }, { n: 'o-beanbag', x: 1010, y: 760 }, { n: 'o-plant', x: 95, y: 690 }], frames: [null, null, null], cases: 0, socks: [], best: {}, levels: {}, sound: 1, voice: 1, limit: 0 };
let S = { ...structuredClone(FRESH) };
try { S = { ...S, ...JSON.parse(localStorage.getItem('mattsworld2') || '{}') }; } catch (e) { /* private window: play without saving */ }
const save = () => { try { localStorage.setItem('mattsworld2', JSON.stringify(S)); } catch (e) { /* full or private */ } };

/* pictures, comics, photos and block worlds are too big for that box, so they live in the browser's database */
const DB = (() => {
  const mem = new Map(); let db;
  const open = () => db || (db = new Promise(ok => { try { const q = indexedDB.open('mattsworld', 1); q.onupgradeneeded = () => q.result.createObjectStore('things', { keyPath: 'id' }); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null); } catch (e) { ok(null); } }));
  const run = async (mode, f) => { const d = await open(); if (!d) return null; return new Promise((ok, no) => { const t = d.transaction('things', mode), q = f(t.objectStore('things')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); };
  return {
    async put(o) { o.id = o.id || o.type + '-' + Date.now() + rnd(999); o.t = o.t || Date.now(); mem.set(o.id, o); await run('readwrite', s => s.put(o)); return o; },
    async get(id) { return (await run('readonly', s => s.get(id))) || mem.get(id); },
    async del(id) { mem.delete(id); await run('readwrite', s => s.delete(id)); },
    async all(type) { const r = (await run('readonly', s => s.getAll())) || [...mem.values()]; return r.filter(o => !type || o.type === type).sort((a, b) => b.t - a.t); },
  };
})();
const keepSafe = () => navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => { });

/* ---------- little sounds, made by the computer (no files) ---------- */
const SFX = (() => {
  let ac;
  const on = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); } if (ac.state === 'suspended') ac.resume(); return ac; };
  const tone = (f, t, d, type = 'square', v = .12, f2) => { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d); };
  const noise = (t, d, v = .2, hz = 1200) => { const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / c.length); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = hz; g.gain.value = v; s.connect(f).connect(g).connect(ac.destination); s.start(ac.currentTime + t); };
  const seq = (ns, step, type, v, d) => ns.forEach((f, i) => f && tone(f, i * step, d || step * 1.6, type, v));
  const LIB = {
    pop: () => tone(420, 0, .09, 'sine', .22, 760), tick: () => tone(900, 0, .04, 'square', .05), coin: () => seq([988, 1319], .07, 'square', .08, .2),
    jump: () => tone(260, 0, .17, 'square', .08, 620), boing: () => { tone(180, 0, .16, 'sine', .3, 560); tone(540, .14, .2, 'sine', .22, 260); },
    bonk: () => { tone(210, 0, .12, 'triangle', .4, 70); noise(0, .07, .25, 2400); }, boom: () => { noise(0, .7, .6, 420); tone(110, 0, .5, 'sine', .4, 32); },
    splash: () => { noise(0, .45, .3, 1700); tone(600, .03, .25, 'sine', .08, 200); }, no: () => seq([233, 185], .13, 'triangle', .22), hurt: () => tone(420, 0, .28, 'sawtooth', .1, 110),
    win: () => seq([523, 659, 784, 1047, 0, 784, 1047], .1, 'square', .08), clue: () => seq([392, 466, 554, 622], .12, 'triangle', .2),
    flip: () => noise(0, .06, .22, 5200), whoosh: () => { noise(0, .35, .16, 900); tone(200, 0, .32, 'sine', .08, 640); },
    bark: () => { tone(330, 0, .1, 'sawtooth', .16, 190); tone(300, .17, .13, 'sawtooth', .16, 160); }, chomp: () => { noise(0, .05, .3, 3000); noise(.13, .05, .3, 3000); noise(.26, .05, .3, 3000); },
    drum: () => { noise(0, .1, .35, 3200); tone(150, .12, .15, 'sine', .4, 60); noise(.26, .22, .16, 7000); }, robot: () => seq([440, 660, 330, 880, 550], .07, 'square', .06),
    rocket: () => { noise(0, 1.2, .4, 500); tone(90, 0, 1.2, 'sawtooth', .07, 420); }, roar: () => { tone(150, 0, .6, 'sawtooth', .2, 58); noise(0, .5, .2, 700); },
    disco: () => [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => { tone([131, 131, 156, 131, 175, 131, 196, 175][i], i * .19, .14, 'sawtooth', .07); tone(120, i * .38, .1, 'sine', i < 4 ? .4 : 0.0011, 45); noise(i * .19 + .09, .03, .1, 8000); }),
  };
  return n => { if (n === 'unlock') return void on(); if (!S.sound || !on()) return; try { LIB[n] && LIB[n](); } catch (e) { /* no sound is fine */ } };
})();

/* ---------- characters talking: a speech bubble plus their recorded voice ---------- */
const FACES = { b: ['biscuit', 'Biscuit', '14 14 172 124'], s: ['snap', 'Snap', '34 4 172 124'], r: ['bandit', 'Sock Bandit', '14 8 172 124'], x: ['santa', 'Evil Santa', '24 0 172 124'] };
const face = w => `<svg viewBox="${FACES[w][2]}" aria-hidden="true">${ART[FACES[w][0]].body}</svg>`;
const voice = new Audio(); let talking = false, blocked = false, talkTimer;
/* iPads only allow sound that starts from a tap, so the first tap switches the voice and the sounds on for good */
const unlock = () => { SFX('unlock'); if (blocked) { blocked = false; voice.play().catch(() => { }); } else if (!talking) { voice.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='; voice.play().catch(() => { }); } ['pointerup', 'touchend', 'keydown'].forEach(e => removeEventListener(e, unlock, true)); };
['pointerup', 'touchend', 'keydown'].forEach(e => addEventListener(e, unlock, true));
function hush() { clearTimeout(talkTimer); blocked = false; if (talking) { voice.onended = null; voice.pause(); talking = false; } $$('.talk').forEach(t => t.remove()); }
function say(id, then) {
  const L = LINES[id]; if (!L) return; hush();
  const b = el(`<button class="talk" aria-label="Close the speech bubble"><span class="who">${face(L[0])}</span><span class="words"><b>${FACES[L[0]][1]}</b>${esc(L[1])}</span></button>`);
  document.body.append(b);
  const done = () => { if (b.isConnected) { b.classList.add('bye'); setTimeout(() => b.remove(), 250); } if (then) { const f = then; then = null; f(); } };
  b.onclick = () => { hush(); done(); };
  const read = 1800 + L[1].length * 62;
  if (S.voice && S.sound) { talking = true; voice.src = `audio/${id}.mp3`; voice.onended = () => { clearTimeout(talkTimer); talkTimer = setTimeout(done, 900); }; voice.play().catch(e => { if (e.name === 'NotAllowedError') blocked = true; }); talkTimer = setTimeout(done, read + 3500); } else talkTimer = setTimeout(done, read);
}
const once = {}; const sayOnce = id => { if (!once[id]) { once[id] = 1; say(id); } };

/* ---------- stars, pop-ups, confetti ---------- */
function stars(n, from) {
  if (!n) return; S.stars += n; save(); const chip = $('#stars');
  const a = from ? from.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 }, b = chip.getBoundingClientRect();
  for (let i = 0; i < Math.min(n, 12); i++) {
    const s = el(`<img class="flystar" src="${ART.url('star')}" alt="">`); document.body.append(s);
    const x = a.left + a.width / 2 - 18, y = a.top + a.height / 2 - 18;
    const go = s.animate([{ transform: `translate(${x}px,${y}px) scale(.2)` }, { transform: `translate(${x + rnd(160) - 80}px,${y - 60 - rnd(80)}px) scale(1.3)`, offset: .4 }, { transform: `translate(${b.left}px,${b.top}px) scale(.6)` }], { duration: 850 + i * 70, easing: 'cubic-bezier(.4,0,.6,1)' });
    go.onfinish = () => { s.remove(); SFX('coin'); hud(); };
  }
  setTimeout(hud, 2200);
}
const hud = () => { $('#stars b').textContent = S.stars; $('#sound').innerHTML = icon(S.sound ? 'sound' : 'mute'); $('#sound').setAttribute('aria-label', S.sound ? 'Turn sound off' : 'Turn sound on'); };
function confetti(n = 60) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < n; i++) { const c = el('<i class="conf"></i>'); c.style.background = pick(['#f0394b', '#ffc72e', '#5fcf57', '#4aa8ff', '#b06be0', '#ff6fb5']); c.style.left = rnd(100) + 'vw'; document.body.append(c); c.animate([{ transform: 'translateY(-20px) rotate(0)' }, { transform: `translate(${rnd(200) - 100}px,${innerHeight + 40}px) rotate(${rnd(1400)}deg)` }], { duration: 1500 + rnd(1600), delay: rnd(400), easing: 'cubic-bezier(.3,.2,.6,1)', fill: 'backwards' }).onfinish = () => c.remove(); }
}
function popup(html, cls = '') {
  const last = document.activeElement;
  const p = el(`<div class="veil"><section class="pop ${cls}" role="dialog" aria-modal="true" tabindex="-1"><button class="x" aria-label="Close">${icon('x')}</button><div class="inner">${html}</div></section></div>`);
  const close = () => { if (!p.isConnected) return; p.remove(); removeEventListener('keydown', key); p.onclose && p.onclose(); last && last.isConnected && last.focus({ preventScroll: true }); };
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  addEventListener('keydown', key); $('.x', p).onclick = () => { SFX('tick'); close(); };
  p.addEventListener('pointerdown', e => { if (e.target === p) close(); });
  document.body.append(p); $('.pop', p).focus({ preventScroll: true }); p.close = close; return p;
}
/* ask a question with big buttons (never the browser's grey boxes) */
const ask = (q, yes, no = 'No') => new Promise(ok => { const p = popup(`<h2>${esc(q)}</h2><div class="row"><button class="btn green" data-a="1">${esc(yes)}</button><button class="btn" data-a="">${esc(no)}</button></div>`, 'small'); let a = false; $$('[data-a]', p).forEach(b => b.onclick = () => { a = !!b.dataset.a; p.close(); }); p.onclose = () => ok(a); });
const askText = (q, val = '', max = 60, area) => new Promise(ok => { const p = popup(`<form><h2><label for="asktext">${esc(q)}</label></h2>${area ? `<textarea id="asktext" rows="3" maxlength="${max}">${esc(val)}</textarea>` : `<input id="asktext" maxlength="${max}" value="${esc(val)}" autocomplete="off">`}<div class="row"><button class="btn green">Done</button></div></form>`, 'small'); let v = null; $('form', p).onsubmit = e => { e.preventDefault(); v = $('#asktext', p).value.trim(); p.close(); }; p.onclose = () => ok(v); $('#asktext', p).focus(); });

/* ---------- icons ---------- */
const ICONS = {
  home: 'M4 12L12 4l8 8M6 10v10h12V10M10 20v-6h4v6', sound: 'M4 10v4h4l5 4V6L8 10zM16 9q3 3 0 6M19 6q5 6 0 12', mute: 'M4 10v4h4l5 4V6L8 10zM16 9l5 6M21 9l-5 6', x: 'M6 6l12 12M18 6L6 18', undo: 'M9 5L4 10l5 5M4 10h10q6 0 6 5t-6 5h-3', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5',
  save: 'M12 4v10M7 10l5 5 5-5M5 19h14', play: 'M7 5l12 7-12 7z', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', left: 'M14 5l-7 7 7 7', right: 'M10 5l7 7-7 7', up: 'M5 14l7-7 7 7', down: 'M5 10l7 7 7-7', flip: 'M12 4v16M9 7L4 17h5zM15 7l5 10h-5z', check: 'M5 13l5 5L19 7', gear: 'M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2',
  pencil: 'M5 19l1-5L16 4l4 4L10 18zM14 6l4 4', shirt: 'M8 4L3 8l3 4 1-1v9h10v-9l1 1 3-4-5-4q-4 4-8 0z', sofa: 'M5 11V8q0-3 3-3h8q3 0 3 3v3M3 11q3-1 3 3h12q0-4 3-3v7H3zM6 18v2M18 18v2', front: 'M4 4h10v10H4zM10 14v6h10V10h-6', bubble: 'M4 5h16v11H11l-5 4v-4H4z', turn: 'M19 12a7 7 0 11-2-5M19 3v5h-5', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;

/* ---------- the time of day outside is the real time ---------- */
const NOW = () => { const d = new Date(), h = d.getHours(); return { h, month: d.getMonth(), day: d.getDate(), sky: h < 6 || h >= 19 ? 'night' : h < 8 ? 'dawn' : h >= 17 ? 'dusk' : 'day' }; };
const SKY = { night: ['#141039', '#39408f'], dawn: ['#ff9fb0', '#ffe3a3'], day: ['#35b6ef', '#c4f0ff'], dusk: ['#7c4fb8', '#ffb06e'] };

/* ---------- places: each file adds one. go('room') opens it ---------- */
const PLACES = {}; let leave = null, here = null, moving = false;
async function go(id, arg) {
  if (moving) return; if (!PLACES[id]) id = 'island'; moving = true; hush();
  const w = $('#wipe'), first = !here; if (!first) { SFX('whoosh'); w.classList.add('in'); await wait(330); }
  try { leave && leave(); } catch (e) { console.error(e); } leave = null; $$('.veil').forEach(v => v.close());
  const P = PLACES[id], box = $('#place'); box.innerHTML = ''; box.className = 'at-' + id; here = id;
  document.body.dataset.at = id; $('#where').textContent = P.title; document.title = id === 'island' ? "Matt's World" : `${P.title} | Matt's World`;
  if (location.hash.slice(1).split('/')[0] !== id) history[first ? 'replaceState' : 'pushState'](null, '', '#' + id);
  try { leave = await P.open(box, arg) || null; } catch (e) { console.error(e); box.append(el('<p class="oops">Oops, something got stuck. Press the house to go home.</p>')); }
  if (P.sock) hideSock(box, id, P.sock);
  if (!first) { w.classList.replace('in', 'out'); await wait(330); w.classList.remove('out'); } moving = false;
  const want = location.hash.slice(1).split('/')[0]; if (want && want !== id && PLACES[want]) go(want);
}
/* keep moving a game along; returns a stop button */
function loop(f) { let id, last = 0, on = true; const t = n => { if (!on) return; const dt = Math.min(.034, (n - last) / 1000 || .016); last = n; f(dt, n / 1000); if (on) id = requestAnimationFrame(t); }; id = requestAnimationFrame(t); return () => { on = false; cancelAnimationFrame(id); }; }
/* make a picture-scene fit any screen: whole on wide ones, slide sideways on tall ones */
function fitScene(scene, W, H, minH) {
  const f = () => { const p = scene.parentElement; if (!p) return; const w = p.clientWidth, h = p.clientHeight, k = Math.max(Math.min(w / W, h / minH), Math.min(h / H, 1.2) * .86); scene.style.width = W * k + 'px'; scene.style.height = H * k + 'px'; scene.style.setProperty('--k', k); scene.style.marginTop = (h - H * k) * (h < H * k ? .62 : .5) + 'px'; scene.style.marginLeft = Math.max(0, (w - W * k) / 2) + 'px'; p.classList.toggle('pan', W * k > w + 2); };
  f(); addEventListener('resize', f); const p = scene.parentElement; p.scrollLeft = (p.scrollWidth - p.clientWidth) / 2; return () => removeEventListener('resize', f);
}
const tapable = (n, f) => { n.addEventListener('click', f); n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(e); } }); };

/* ---------- eight stolen socks are hidden around the world ---------- */
const SOCKS = 8;
function hideSock(box, id, [x, y, r]) {
  if (S.socks.includes(id)) return;
  const k = el(`<button class="sock" style="left:min(${x}%,calc(100% - 50px));top:${y}%;--r:${r}deg" aria-label="A stolen sock!"><img src="${ART.url('sock')}" alt=""></button>`);
  k.onclick = () => { S.socks.push(id); save(); SFX('win'); stars(5, k); k.remove(); if (S.socks.length >= SOCKS) { S.own['w-croc'] = 1; S.own['o-trophy'] = 1; save(); confetti(); say('sockall'); setTimeout(() => popup(`<h2>All ${SOCKS} socks found!</h2><p>You won the croc hat and a golden trophy. They are waiting in your room.</p><div class="row"><img src="${ART.url('o-trophy')}" width="110" alt=""></div>`, 'small'), 2600); } else { say('sock'); setTimeout(() => toast(`${S.socks.length} of ${SOCKS} socks found`), 300); } };
  ($('.scene', box) || box).append(k);
}
function toast(t) { $$('.toast').forEach(x => x.remove()); const n = el(`<div class="toast" role="status">${esc(t)}</div>`); document.body.append(n); setTimeout(() => n.remove(), 2600); }
