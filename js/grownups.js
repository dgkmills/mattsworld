/* The little gear: for Dad and Mum. A sum keeps small fingers out. */
(() => {
  async function open() {
    const a = 12 + rnd(8), b = 6 + rnd(4), v = await askText(`Grown-ups only: what is ${a} × ${b}?`, '', 4); if (v === null) return; if (+v !== a * b) { SFX('no'); toast('Not quite. This part is for grown-ups.'); return; }
    const p = popup(`<h2>Grown-ups</h2>
      <h3 style="margin-top:18px">Play timer</h3><p>After this long, Biscuit gets sleepy and the clubhouse closes for a rest. Your sum opens it again.</p><div class="tabs">${[0, 15, 20, 30, 45, 60].map(m => `<button class="tool${S.limit === m ? ' on' : ''}" data-m="${m}">${m ? m + ' min' : 'Off'}</button>`).join('')}</div>
      <h3 style="margin-top:22px">Character voices</h3><div class="tabs"><button class="tool${S.voice ? ' on' : ''}" data-v="1">On</button><button class="tool${S.voice ? '' : ' on'}" data-v="0">Off (read only)</button></div>
      <h3 style="margin-top:22px">Keep his things safe</h3><p>His drawings, comics, worlds and stars are saved only in this browser on this device. Save a copy now and then, or to move them to another device.</p><div class="tabs"><button class="btn" data-out>${icon('save')}Save a copy</button><label class="btn" style="cursor:pointer">Open a copy<input type="file" accept=".json,application/json" hidden></label></div>
      <h3 style="margin-top:22px">Start over</h3><p>Gives back a brand new clubhouse. This deletes every drawing, comic and star on this device.</p><div class="tabs"><button class="btn red" data-wipe>Delete everything</button></div>`);
    const mark = (q, n) => $$(q, p).forEach(x => x.classList.toggle('on', x === n));
    $$('[data-m]', p).forEach(x => x.onclick = () => { S.limit = +x.dataset.m; save(); startTimer(); mark('[data-m]', x); }); $$('[data-v]', p).forEach(x => x.onclick = () => { S.voice = +x.dataset.v; save(); mark('[data-v]', x); });
    $('[data-out]', p).onclick = async () => { const f = new Blob([JSON.stringify({ app: 'mattsworld', S, things: await DB.all() })], { type: 'application/json' }), l = el(`<a download="matts-world-${new Date().toISOString().slice(0, 10)}.json"></a>`); l.href = URL.createObjectURL(f); l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000); toast('Copy saved'); };
    $('input', p).onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()); if (d.app !== 'mattsworld') throw 0; S = { ...structuredClone(FRESH), ...d.S }; save(); for (const o of d.things) await DB.put(o); hud(); p.close(); toast('His things are back'); go('room'); } catch (x) { toast("That file isn't a Matt's World copy"); } };
    $('[data-wipe]', p).onclick = async () => { if (!await ask('Delete every drawing, comic and star? This cannot be undone.', 'Delete it all', 'Keep it')) return; for (const o of await DB.all()) await DB.del(o.id); localStorage.removeItem('mattsworld2'); location.hash = ''; location.reload(); };
  }
  /* counts only the minutes when the page is really in front of him */
  let used = 0, tick, warned;
  function startTimer(again) { clearInterval(tick); used = again && Date.now() - (S.usedAt || 0) < 40 * 60000 ? S.used || 0 : 0; warned = false; /* reloading the page gives no extra time; a 40 minute break does */ if (!S.limit) return; tick = setInterval(() => { if (document.hidden) return; used += 5; S.used = used; S.usedAt = Date.now(); save(); const left = S.limit * 60 - used; if (left <= 120 && !warned) { warned = true; say('sleepy'); } if (left <= 0) { clearInterval(tick); rest(); } }, 5000); }
  function rest() { go('island').then(() => { say('rest'); const r = el(`<div class="restscreen"><img src="${ART.url('snap')}" alt=""><img src="${ART.url('biscuit')}" alt=""><h2>The clubhouse is resting</h2><p>Go and play outside, Chief. See you soon!</p><button class="btn">Grown-ups</button></div>`); document.body.append(r); $('button', r).onclick = async () => { const a = 12 + rnd(8), b = 6 + rnd(4), v = await askText(`What is ${a} × ${b}?`, '', 4); if (+v === a * b) { r.remove(); startTimer(); } }; }); }
  window.openGrownups = open; window.startTimer = startTimer;
})();
