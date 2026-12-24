/* Matt's own room: decorate it, dress up, hang art, and tap everything. */
const SHOP = [
  { n: 'o-beanbag', name: 'Beanbag', c: 0 }, { n: 'o-rug', name: 'Rainbow rug', c: 0 }, { n: 'o-plant', name: 'Plant', c: 0 }, { n: 'o-lights', name: 'Party lights', c: 0 },
  { n: 'o-tramp', name: 'Trampoline', c: 15 }, { n: 'o-robot', name: 'Robot', c: 20 }, { n: 'o-cube', name: 'Grass block', c: 20 }, { n: 'o-drum', name: 'Drums', c: 25 },
  { n: 'o-dino', name: 'Dinosaur', c: 30 }, { n: 'o-fish', name: 'Fish tank', c: 30 }, { n: 'o-tree', name: 'Christmas tree', c: 10 }, { n: 'o-snack', name: 'Snack machine', c: 40 }, { n: 'o-disco', name: 'Disco ball', c: 50 }, { n: 'o-rocket', name: 'Rocket', c: 60 },
  { n: 'shark', name: 'Shark brother', c: 0 }, { n: 'o-trophy', name: 'Trophy', c: -1 }];
const WEAR = [
  { n: 'w-detective', k: 'hat', name: 'Detective hat', c: 10 }, { n: 'w-cap', k: 'hat', name: 'Red cap', c: 10 }, { n: 'w-santa', k: 'hat', name: 'Santa hat', c: 10 }, { n: 'w-helmet', k: 'hat', name: 'Space helmet', c: 25 }, { n: 'w-crown', k: 'hat', name: 'Crown', c: 40 }, { n: 'w-croc', k: 'hat', name: 'Croc hat', c: -1 },
  { n: 'w-shades', k: 'face', name: 'Cool shades', c: 15 }, { n: 'w-star', k: 'face', name: 'Star glasses', c: 15 }, { n: 'w-mask', k: 'face', name: 'Hero mask', c: 20 },
  { n: 'c-red', k: 'cape', name: 'Hero cape', c: 0 }, { n: 'c-bat', k: 'cape', name: 'Bat cape', c: 25 }, { n: 'c-rainbow', k: 'cape', name: 'Rainbow cape', c: 35 }];
const WALLS = [['Sunny', '#ffd98a', '#f7c767'], ['Sky', '#a9e2ff', '#86cdf2'], ['Mint', '#b9efc4', '#93dba4'], ['Grape', '#cdbaff', '#b39cf2'], ['Space', '#3a3380', '#4c449c'], ['Red', '#ff9d94', '#f4837a']];
const FLOORS = [['Wood', '#cf9457', '#b87d42'], ['Grass', '#7fd65c', '#66bd45'], ['Checks', '#f4f1ff', '#34304f'], ['Lava', '#ff8a3c', '#f0394b'], ['Moon', '#b9b7d6', '#9694ba']];
const thing = n => n === 'shark' ? 'img/marcus.webp' : ART.url(n), thingW = n => n === 'shark' ? 100 : ART[n].w;

(() => {
  const S6 = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  const hot = (id, name, b) => `<g class="hot" data-hot="${id}" role="button" tabindex="0" aria-label="${name}"><g>${b}</g></g>`;
  const tag = (x, y, t) => { const w = t.length * 12.5 + 26; return `<g class="sign"><rect x="${x - w / 2}" y="${y}" width="${w}" height="34" rx="11" fill="#fff8e7" ${S6} stroke-width="4"/><text x="${x}" y="${y + 24}" font-size="20" font-weight="800" text-anchor="middle" fill="${INK}">${t}</text></g>`; };
  function walls() {
    const W = WALLS[S.wall], F = FLOORS[S.floor], t = NOW();
    const deco = S.wall === 4 ? Array.from({ length: 50 }, (_, i) => `<circle cx="${(i * 173) % 2400 - 500}" cy="${(i * 71) % 600}" r="${2 + i % 3}" fill="#ffe37a"/>`).join('') : Array.from({ length: 34 }, (_, i) => `<path d="M${i * 80 - 640} -300V640" stroke="${W[2]}" stroke-width="22"/>`).join('');
    const boards = S.floor === 2 ? Array.from({ length: 5 }, (_, r) => Array.from({ length: 15 }, (_, i) => (i + r) % 2 ? `<path d="M${i * 180 - 640} ${640 + r * 70}h180v70h-180z" fill="${F[2]}"/>` : '').join('')).join('') : S.floor === 0 ? [710, 785, 870, 960].map(y => `<path d="M-640 ${y}H2100" stroke="${F[2]}" stroke-width="6"/>`).join('') + [100, 520, 980, 1300].map((x, i) => `<path d="M${x} ${[640, 710, 640, 785][i]}v75" stroke="${F[2]}" stroke-width="6"/>`).join('') : Array.from({ length: 40 }, (_, i) => `<ellipse cx="${(i * 211) % 2500 - 500}" cy="${670 + (i * 47) % 260}" rx="${12 + i % 4 * 6}" ry="${5 + i % 3 * 2}" fill="${F[2]}"/>`).join('');
    return `<rect x="-640" y="-400" width="2740" height="1050" fill="${W[1]}"/>${deco}<rect x="-640" y="640" width="2740" height="700" fill="${F[1]}"/>${boards}<path d="M-640 622H2100v22H-640z" fill="#fff8e7" ${S6}/>
    <g class="hot" data-hot="window" role="button" tabindex="0" aria-label="Window"><g><rect x="78" y="128" width="240" height="226" rx="10" fill="${SKY[t.sky][0]}" ${S6} stroke-width="8"/><path d="M82 290q60-50 120-14t112-20v94H82z" fill="${t.month === 11 ? '#f4fbff' : '#6fcf5a'}" ${S6}/>${t.sky === 'night' ? '<circle cx="250" cy="186" r="22" fill="#fff3b8"/><circle cx="130" cy="176" r="3" fill="#fff"/><circle cx="180" cy="220" r="3" fill="#fff"/>' : '<circle cx="250" cy="186" r="24" fill="#ffd94a"/>'}<path d="M198 128v226M78 240h240" ${S6}/><rect x="62" y="350" width="272" height="20" rx="6" fill="#fff8e7" ${S6}/></g></g>`;
  }
  const furniture = () => `
    <g class="hot" data-hot="family" role="button" tabindex="0" aria-label="Family photo"><g><rect x="376" y="128" width="136" height="150" rx="6" fill="#ffc72e" ${S6}/><image href="images/my-family.jpg" x="390" y="142" width="108" height="122" preserveAspectRatio="xMidYMid slice"/><path d="M390 142h108v122H390z" fill="none" ${S6} stroke-width="4"/></g></g>
    ${hot('comic', 'My comics', `<path d="M370 650V360h170v290z" fill="#b67a3a" ${S6}/><path d="M384 376h142v74H384zM384 464h142v74H384zM384 552h142v78H384z" fill="#7a4a28" ${S6} stroke-width="4"/>${['#f0394b', '#ffc72e', '#4aa8ff', '#5fcf57', '#ff6fb5', '#8059bd'].map((c, i) => `<rect x="${390 + i * 20}" y="${392 + i % 2 * 6}" width="17" height="${56 - i % 2 * 6}" fill="${c}" ${S6} stroke-width="3"/>`).join('')}${['#5fcf57', '#8059bd', '#f0394b', '#ffc72e'].map((c, i) => `<rect x="${392 + i * 22}" y="478" width="18" height="58" fill="${c}" ${S6} stroke-width="3"/>`).join('')}<path d="M488 536l20-54 16 6-16 48z" fill="#4aa8ff" ${S6} stroke-width="3"/><rect x="394" y="566" width="124" height="56" rx="6" fill="#ff6fb5" ${S6} stroke-width="4"/><text x="456" y="607" text-anchor="middle" font-family="Bangers,Impact" font-size="34" fill="#fff" stroke="${INK}" stroke-width="6" paint-order="stroke">BOOKS</text>`)}
    ${hot('tv', 'Matt Go! TV', `<path d="M590 650l14-62h252l14 62z" fill="#8059bd" ${S6}/><path d="M700 568h60v24h-60z" fill="${INK}"/><rect x="576" y="336" width="308" height="236" rx="20" fill="#34304f" ${S6}/><rect x="596" y="356" width="268" height="186" rx="10" fill="#f0394b" ${S6} stroke-width="4"/><path d="M596 500l80-60 60 40 50-30 78 60v22q0 10-10 10H606q-10 0-10-10z" fill="#c21f38"/><text x="730" y="444" text-anchor="middle" font-family="Bangers,Impact" font-size="74" fill="#fff" stroke="${INK}" stroke-width="12" paint-order="stroke">Matt Go!</text><path d="M706 470l54 28-54 28z" fill="#ffc72e" ${S6}/><circle cx="838" cy="556" r="6" fill="#5fcf57"/>`)}
    ${hot('dress', 'Dress up', `<path d="M930 660V344h190v316z" fill="#4aa8ff" ${S6}/><path d="M1025 344v316" ${S6}/><path d="M946 362h64v276h-64zM1040 362h64v276h-64z" fill="#7cc2ff" ${S6} stroke-width="4"/><path d="M1006 480v36M1044 480v36" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M978 400l8 17 19 2-14 13 4 19-17-9-17 9 4-19-14-13 19-2zM1072 400l8 17 19 2-14 13 4 19-17-9-17 9 4-19-14-13 19-2z" fill="#ffc72e" ${S6} stroke-width="4"/><path d="M930 344l12-26h166l12 26z" fill="#2b8ef0" ${S6}/>${tag(1025, 566, 'Dress up')}`)}
    ${hot('door', 'Go outside', `<path d="M1206 660V312q74-60 148 0v348z" fill="#f0394b" ${S6}/><path d="M1226 330q54-40 108 0v96h-108z" fill="${SKY[NOW().sky][1]}" ${S6} stroke-width="4"/><path d="M1280 306v120M1226 372h108" ${S6} stroke-width="4"/><path d="M1226 450h108v180h-108z" fill="#d42a3c" ${S6} stroke-width="4"/><circle cx="1330" cy="500" r="11" fill="#ffc72e" ${S6} stroke-width="4"/>${tag(1280, 540, 'Outside')}`)}
    ${hot('art', 'Art Cave', `<path d="M150 480l-58 262M238 480l58 262M194 470v250" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M150 480l-58 262M238 480l58 262M194 470v250" stroke="#d99a52" stroke-width="9" stroke-linecap="round"/><rect x="82" y="424" width="224" height="170" fill="#fff" ${S6}/><path d="M104 566q30-90 60-40t46-10 34 10 40 40z" fill="#5fcf57"/><circle cx="256" cy="466" r="17" fill="#ffc72e"/><path d="M112 474q30-26 60 0" stroke="#f0394b" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M80 592h228v18H80z" fill="#d99a52" ${S6}/>`)}`;

  PLACES.room = {
    title: 'My Room', sock: [27.6, 72.6, -16],
    async open(box) {
      document.body.style.setProperty('--sky1', '#2a2466'); document.body.style.setProperty('--sky2', '#2a2466');
      box.append(el(`<div class="stage"><div class="scene room"><svg viewBox="0 0 1400 900" font-family="Grandstander,'Comic Sans MS',sans-serif"><g id="walls">${walls()}</g><g id="hung"></g>${furniture()}</svg>
        <div id="things"></div>
        <button class="dog" aria-label="Biscuit"><span class="bed"></span><img src="${ART.url('biscuit')}" alt=""></button>
        <button class="me2" aria-label="Matt" style="left:52%;top:93%">${mattHTML(S.outfit)}</button><div class="glow"></div></div></div>
        `), el(`<div class="corner"><button class="btn sun" id="deco">${icon('sofa')}Decorate</button><button class="btn" id="treat"><img src="${ART.url('bone')}" width="44" alt="">Treat</button></div>`));
      const scene = $('.scene', box), stop = fitScene(scene, 1400, 900, 770), me = $('.me2', box), dog = $('.dog', box), holder = $('#things', box);
      let deco = false, mx = 52, trip = 0, man = $('.matt', me);
      const jump = (k = 1) => { SFX('jump'); man.animate([{ transform: 'none' }, { transform: `translateY(${-34 * k}%) rotate(${k > 1 ? 360 : 6}deg)` }, { transform: 'none' }], { duration: 560 + 160 * k, easing: 'cubic-bezier(.3,.8,.6,1)' }); };
      const walk = async (nx, ny = 93) => { const n = ++trip, ms = clamp(Math.abs(nx - mx) * 26, 200, 1400); man.classList.add('walk'); me.style.setProperty('--dir', nx < mx ? -1 : 1); me.style.transition = `left ${ms}ms linear,top ${ms}ms linear`; me.style.left = nx + '%'; me.style.top = ny + '%'; me.style.zIndex = Math.round(ny * 9); mx = nx; await wait(ms); if (n === trip) man.classList.remove('walk'); return n === trip; };
      me.style.zIndex = 837; me.onclick = () => jump(pick([1, 1, 2]));

      /* --- the art on his wall --- */
      async function hang() {
        const spots = [[546, 116], [738, 116], [930, 116]]; let h = '';
        for (let i = 0; i < 3; i++) { const [x, y] = spots[i], a = S.frames[i] && (realArt(S.frames[i]) || await DB.get(S.frames[i])); if (S.frames[i] && !a) S.frames[i] = null; h += `<g class="hot" data-frame="${i}" role="button" tabindex="0" aria-label="Picture frame ${i + 1}"><g><rect x="${x}" y="${y}" width="172" height="124" rx="6" fill="${['#f0394b', '#5fcf57', '#8059bd'][i]}" ${S6}/><rect x="${x + 12}" y="${y + 12}" width="148" height="100" fill="#fffdf5"/>${a ? `<image href="${a.thumb || a.data}" x="${x + 12}" y="${y + 12}" width="148" height="100" preserveAspectRatio="xMidYMid slice"/>` : i === 0 && !S.frames.some(Boolean) ? `<image href="images/matt-cake.jpg" x="${x + 12}" y="${y + 12}" width="148" height="100" preserveAspectRatio="xMidYMid slice"/>` : `<path d="M${x + 86} ${y + 44}v36M${x + 68} ${y + 62}h36" ${S6}/>`}<rect x="${x + 12}" y="${y + 12}" width="148" height="100" fill="none" ${S6} stroke-width="4"/></g></g>`; }
        const g = $('#hung', box); if (!g) return; g.innerHTML = h; $$('[data-frame]', g).forEach(f => tapable(f, e => { e.stopPropagation(); chooseArt(+f.dataset.frame); }));
      }
      async function chooseArt(i) {
        SFX('pop'); const all = [...(await DB.all()).filter(o => o.thumb || o.type === 'photo' || o.type === 'draw'), ...REAL];
        const p = popup(`<h2>What goes in this frame?</h2><div class="grid"><button class="card" data-new><span style="font-size:15px">Draw something new</span>${icon('pencil')}</button><label class="card" style="cursor:pointer"><span style="font-size:15px">Add a photo</span>${icon('plus')}<input type="file" accept="image/*" hidden></label>${S.frames[i] ? `<button class="card" data-off>${icon('trash')}Take it down</button>` : ''}${all.map(o => `<button class="card pic" data-id="${o.id}" aria-label="${esc(o.title || 'My picture')}"><img src="${o.thumb || o.data}" alt=""></button>`).join('')}</div><p style="font-size:15px">Photos you add stay on this device. They don't go on the internet.</p>`);
        const set = id => { S.frames[i] = id; save(); SFX('win'); p.close(); hang(); };
        $('[data-new]', p).onclick = () => { p.close(); go('art', 'new'); }; $('[data-off]', p) && ($('[data-off]', p).onclick = () => set(null)); $$('[data-id]', p).forEach(b => b.onclick = () => set(b.dataset.id));
        $('input', p).onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const im = await createImageBitmap(f), c = document.createElement('canvas'), k = Math.min(1, 1000 / Math.max(im.width, im.height)); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); keepSafe(); const o = await DB.put({ type: 'photo', data: c.toDataURL('image/jpeg', .85) }); set(o.id); } catch (err) { toast("That picture wouldn't open. Try another one."); } };
      }

      /* --- his things: tap to play, drag when decorating --- */
      const FUN = {
        'o-tramp': async (n, it) => { if (await walk(it.x / 14, it.y / 9 - 7)) { for (let i = 0; i < 4; i++) { SFX('boing'); man.animate([{ transform: 'none' }, { transform: `translateY(${-50 - i * 14}%) rotate(${i % 2 ? 360 : 0}deg)`, easing: 'ease-in' }, { transform: 'none' }], { duration: 700, easing: 'ease-out' }); n.animate([{ transform: 'scaleY(.8)' }, { transform: 'none' }], 300); await wait(690); } walk(clamp(mx + 12, 10, 90)); } },
        'o-disco': () => { scene.classList.add('party'); SFX('disco'); man.animate(Array.from({ length: 9 }, (_, i) => ({ transform: `rotate(${i % 2 ? 9 : -9}deg) translateY(${i % 2 ? -5 : 0}%)` })), 1700); $('img', dog).animate(Array.from({ length: 9 }, (_, i) => ({ transform: `rotate(${i % 2 ? -10 : 10}deg)` })), 1700); setTimeout(() => scene.classList.remove('party'), 1800); },
        'o-rocket': n => { SFX('rocket'); n.animate([{ transform: 'none' }, { transform: 'translate(3px,0)' }, { transform: 'translate(-3px,0)' }, { transform: 'translateY(-160vh)', offset: .5 }, { transform: 'translateY(-160vh)', offset: .6 }, { transform: 'none' }], { duration: 3400, easing: 'ease-in-out' }); },
        'o-robot': n => { SFX('robot'); n.animate(Array.from({ length: 7 }, (_, i) => ({ transform: `rotate(${i % 2 ? 6 : -6}deg)` })), 700); toast(pick(['BEEP. YOU ARE COOL. BOOP.', 'BEEP. I LIKE SOCKS. BOOP.', 'BEEP. 7 IS THE BEST NUMBER.', 'BEEP. DANCE MODE ON.'])); },
        'o-dino': n => { SFX('roar'); scene.animate([{ transform: 'none' }, { transform: 'translate(6px,4px)' }, { transform: 'translate(-6px,-3px)' }, { transform: 'translate(4px,-4px)' }, { transform: 'none' }], { duration: 160, iterations: 3 }); n.animate([{ transform: 'none' }, { transform: 'scale(1.14) rotate(-5deg)' }, { transform: 'none' }], 600); },
        'o-snack': (n, it) => { SFX('chomp'); const c = el(`<img class="flystar" src="${ART.url(pick(['cookie', 'gem', 'cane']))}" alt="">`), a = n.getBoundingClientRect(), b = me.getBoundingClientRect(); document.body.append(c); c.animate([{ transform: `translate(${a.left + a.width / 2}px,${a.bottom - 30}px)` }, { transform: `translate(${(a.left + b.left) / 2}px,${b.top - 60}px) rotate(200deg)` }, { transform: `translate(${b.left + b.width / 2 - 18}px,${b.top + b.height * .3}px) rotate(380deg) scale(.4)` }], 900).onfinish = () => { c.remove(); jump(); }; },
        'o-drum': () => SFX('drum'), 'o-fish': () => SFX('splash'), 'o-trophy': () => { SFX('win'); confetti(30); }, 'o-cube': () => { SFX('pop'); }, 'o-beanbag': async (n, it) => { if (await walk(it.x / 14, it.y / 9 - 3)) { SFX('boing'); n.animate([{ transform: 'scale(1.2,.6)' }, { transform: 'none' }], 500); jump(); } },
        'o-lights': n => { SFX('coin'); n.classList.toggle('blink'); }, 'o-tree': () => { SFX('win'); }, 'shark': n => { SFX('boing'); n.animate([{ transform: 'none' }, { transform: 'translateX(80%) rotate(12deg)' }, { transform: 'translateX(-80%) rotate(-12deg)' }, { transform: 'none' }], 900); },
      };
      function place() {
        holder.innerHTML = '';
        for (const it of S.items) {
          const n = el(`<button class="thing" aria-label="${esc((SHOP.find(s => s.n === it.n) || {}).name || '')}"><img src="${thing(it.n)}" alt="" draggable="false"></button>`), at = () => { n.style.left = it.x / 14 + '%'; n.style.top = it.y / 9 + '%'; n.style.zIndex = it.n === 'o-rug' ? 1 : Math.max(2, Math.round(it.y)); };
          n.style.width = thingW(it.n) / 14 + '%'; at(); holder.append(n);
          n.onclick = () => { if (deco) return; n.classList.remove('boing'); void n.offsetWidth; if (!FUN[it.n]) SFX('pop'); if (!/tramp|rocket|robot|dino|shark/.test(it.n)) n.classList.add('boing'); FUN[it.n] && FUN[it.n](n, it); };
          n.onpointerdown = e => {
            if (!deco) return; e.preventDefault(); n.setPointerCapture(e.pointerId); const r = scene.getBoundingClientRect(), ox = (e.clientX - r.left) / r.width * 1400 - it.x, oy = (e.clientY - r.top) / r.height * 900 - it.y; n.classList.add('held'); SFX('tick');
            n.onpointermove = m => { it.x = clamp((m.clientX - r.left) / r.width * 1400 - ox, 20, 1380); it.y = clamp((m.clientY - r.top) / r.height * 900 - oy, 130, 890); at(); };
            n.onpointerup = n.onpointercancel = () => { n.onpointermove = n.onpointerup = n.onpointercancel = null; n.classList.remove('held'); SFX('pop'); save(); };
          };
        }
      }
      /* buying: returns true when he owns it */
      async function buy(o) {
        if (S.own[o.n] || o.c === 0) return true; if (o.c < 0) { toast('Find all 8 stolen socks to win this one!'); SFX('no'); return false; }
        if (S.stars < o.c) { SFX('no'); say('poor'); toast(`${o.name} costs ${o.c} stars. You have ${S.stars}.`); return false; }
        S.stars -= o.c; S.own[o.n] = 1; save(); hud(); SFX('win'); confetti(24); return true;
      }
      const cost = o => S.own[o.n] || o.c === 0 ? '' : o.c < 0 ? '<span class="cost">Secret</span>' : `<span class="cost"><img src="${ART.url('star')}" alt="stars">${o.c}</span>`;

      function tray(tab = 'things') {
        $('.tray', box) && $('.tray', box).remove();
        const strip = tab === 'things' ? SHOP.map((o, i) => `<button class="card${S.items.some(t => t.n === o.n) ? ' on' : ''}" data-i="${i}"><img src="${thing(o.n)}" alt="">${o.name}${cost(o)}</button>`).join('') : (tab === 'walls' ? WALLS : FLOORS).map((w, i) => `<button class="card${S[tab === 'walls' ? 'wall' : 'floor'] === i ? ' on' : ''}" data-i="${i}"><span class="paint" style="background:repeating-linear-gradient(90deg,${w[1]} 0 14px,${w[2]} 14px 20px)"></span>${w[0]}</button>`).join('');
        const t = el(`<div class="tray"><div class="tabs">${[['things', 'Things'], ['walls', 'Walls'], ['floors', 'Floors']].map(([k, n]) => `<button class="tool${k === tab ? ' on' : ''}" data-tab="${k}">${n}</button>`).join('')}<button class="btn green" data-done>${icon('check')}Done</button></div><div class="strip">${strip}</div></div>`);
        box.append(t); $$('[data-tab]', t).forEach(b => b.onclick = () => { SFX('tick'); tray(b.dataset.tab); }); $('[data-done]', t).onclick = () => setDeco(false);
        const keep = () => { const l = $('.strip', t).scrollLeft; tray(tab); $('.strip', box).scrollLeft = l; };
        $$('[data-i]', t).forEach(b => b.onclick = async () => {
          const i = +b.dataset.i;
          if (tab === 'things') { const o = SHOP[i], at = S.items.findIndex(x => x.n === o.n); if (at >= 0) { S.items.splice(at, 1); SFX('whoosh'); } else { if (!await buy(o)) return; S.items.push({ n: o.n, x: /disco/.test(o.n) ? 1190 : /lights/.test(o.n) ? 740 : 420 + rnd(560), y: /disco/.test(o.n) ? 230 : /lights/.test(o.n) ? 330 : 780 + rnd(90) }); SFX('pop'); } save(); place(); holder.classList.add('deco'); }
          else { S[tab === 'walls' ? 'wall' : 'floor'] = i; save(); SFX('pop'); $('#walls', box).innerHTML = walls(); bindWalls(); } keep();
        });
      }
      function setDeco(on) { deco = on; holder.classList.toggle('deco', on); box.classList.toggle('decorating', on); if (on) { tray(); sayOnce('decorate'); } else { $('.tray', box) && $('.tray', box).remove(); SFX('coin'); } }
      $('#deco', box).onclick = () => setDeco(true);

      function dress(k = 'hat') {
        hush(); const p = popup(`<h2>Dress up</h2><div class="dress"><div class="mirror">${mattHTML(S.outfit)}</div><div><div class="tabs">${[['hat', 'Hats'], ['face', 'Glasses'], ['cape', 'Capes']].map(([a, b]) => `<button class="tool${a === k ? ' on' : ''}" data-k="${a}">${b}</button>`).join('')}</div><div class="grid">${WEAR.filter(w => w.k === k).map(w => `<button class="card${S.outfit[k] === w.n ? ' on' : ''}" data-n="${w.n}"><span class="wearpic ${k}"><img src="${ART.url(w.n)}" alt=""></span>${w.name}${cost(w)}</button>`).join('')}</div></div></div>`);
        $$('[data-k]', p).forEach(b => b.onclick = () => { p.close(); dress(b.dataset.k); });
        $$('[data-n]', p).forEach(b => b.onclick = async () => { const w = WEAR.find(x => x.n === b.dataset.n); if (!await buy(w)) return; S.outfit[k] = S.outfit[k] === w.n ? null : w.n; save(); SFX('pop'); if (S.outfit[k]) sayOnce('dress'); p.close(); remake(); dress(k); });
      }
      const remake = () => { me.innerHTML = mattHTML(S.outfit); man = $('.matt', me); };

      const DO = { comic: () => go('comic'), tv: () => go('tv'), art: () => go('art'), door: () => go('island'), dress: () => dress(), window: () => { SFX('pop'); toast(NOW().sky === 'night' ? 'It is night outside.' : 'What a view!'); }, family: () => { SFX('pop'); popup(`<h2>My family</h2><div class="row"><img src="images/my-family.jpg" alt="My family" style="max-width:100%;max-height:56vh;border:5px solid var(--ink);border-radius:16px"></div>`, 'small'); } };
      const bind = r => $$('[data-hot]', r).forEach(h => tapable(h, e => { e.stopPropagation(); if (deco) return; SFX('pop'); DO[h.dataset.hot](); })), bindWalls = () => bind($('#walls', box));
      bind(scene);
      scene.addEventListener('click', e => { if (deco || e.target.closest('button,.hot')) return; const r = scene.getBoundingClientRect(), ny = (e.clientY - r.top) / r.height * 100; if (ny > 68) { SFX('tick'); walk(clamp((e.clientX - r.left) / r.width * 100, 5, 95), clamp(ny + 4, 80, 97)); } });
      dog.onclick = () => { SFX('bark'); dog.classList.remove('boing'); void dog.offsetWidth; dog.classList.add('boing'); if (!rnd(3)) say(pick(['hi1', 'hi3', 'joke2', 'joke4', 'joke6'])); };
      $('#treat', box).onclick = () => { const b = dog.getBoundingClientRect(), a = $('#treat', box).getBoundingClientRect(), k = el(`<img class="flystar" style="width:60px" src="${ART.url('bone')}" alt="">`); document.body.append(k); SFX('whoosh'); k.animate([{ transform: `translate(${a.left}px,${a.top}px)` }, { transform: `translate(${(a.left + b.left) / 2}px,${b.top - 160}px) rotate(300deg)` }, { transform: `translate(${b.left + b.width / 2 - 30}px,${b.top + b.height * .3}px) rotate(700deg)` }], 750).onfinish = () => { k.remove(); SFX('chomp'); $('img', dog).animate([{ transform: 'none' }, { transform: 'translateY(-40%) rotate(360deg)' }, { transform: 'none' }], 700); burst(box, b.left + b.width / 2, b.top); sayOnce('treat'); }; };
      place(); await hang(); sayOnce('room');
      return stop;
    },
  };
})();
