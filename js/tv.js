/* Matt Go! TV: his own channel, playing inside the clubhouse, and a machine that thinks up video ideas.
   New videos appear by themselves: the website hands us YouTube's public list for his channel at /matt-tv.xml (see _redirects).
   If that list can't be reached, SHOWS below is used. To add one by hand, copy a line and change the id and title. */
const CHANNEL = 'UCD_3bwVBJRT_gvKtfbdrcmg';
const SHOWS = [['d79FXWeyQdI', 'Escape EVIL Santa!'], ['X6TqC_h85nA', 'My First Minecraft World - Tour and Waterfall']];
const OLDIES = [['wJvcpAZpIHc', "Matt's Roblox"]];
window.TVPICS = []; SHOWS.forEach(([id]) => { const u = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, im = new Image(); im.onload = () => TVPICS.push(u); im.src = u; });
(() => {
  const thumb = id => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
  async function shows() { let list = SHOWS; try { const c = JSON.parse(localStorage.getItem('mattsworld-tv') || 'null'); if (c && c.length) list = c; } catch (e) { /* none saved */ }
    try { const r = await fetch('/matt-tv.xml', { signal: AbortSignal.timeout ? AbortSignal.timeout(5000) : undefined }); if (r.ok) { const d = new DOMParser().parseFromString(await r.text(), 'text/xml'), n = [...d.getElementsByTagName('entry')].map(e => [e.getElementsByTagName('yt:videoId')[0].textContent, e.getElementsByTagName('title')[0].textContent]).filter(v => /^[\w-]{11}$/.test(v[0])); if (n.length) { list = n; localStorage.setItem('mattsworld-tv', JSON.stringify(n)); } } } catch (e) { /* offline or not on the website: use what we have */ }
    return [...list, ...OLDIES.filter(o => !list.some(l => l[0] === o[0]))]; }
  const IDEAS = [['Minecraft', 'Roblox', 'LEGO', 'Drawing', 'Hide and seek', 'A cardboard box', 'Block World', 'Cooking', 'Toy cars', 'A treasure hunt', 'Building a fort', 'Dinosaurs'],
    ['but only one hand', 'in slow motion', 'with no talking', 'in 60 seconds', 'dressed as a pirate', 'but everything is blue', 'with eyes closed', 'against my family', 'using only 10 pieces', 'in a robot voice', 'backwards', 'while hopping'],
    ['and the loser eats broccoli', 'and there is a secret baddie', 'and tell a joke at the end', 'and my brother is the boss', 'and give it a score out of 10', 'and something explodes', 'and add a silly dance', 'and make it a movie', 'and teach us one cool fact', 'and guess what happens next', 'and do it again, but faster', 'and a toy tells the story']];
  function machine() {
    const p = popup(`<h2>Video idea machine</h2><div class="reels"><div>What?</div><div>How?</div><div>And then?</div></div><div class="row"><button class="btn red" data-s style="font-size:26px;padding:16px 34px">Spin!</button></div>`), d = $$('.reels div', p), b = $('[data-s]', p); let busy;
    b.onclick = async () => { if (busy) return; busy = true; hush(); b.disabled = true; d.forEach(x => x.classList.add('spin')); const at = [10, 17, 25]; for (let n = 0; n < 26 && p.isConnected; n++) { d.forEach((x, i) => { if (n <= at[i]) x.textContent = pick(IDEAS[i]); if (n === at[i]) { x.classList.remove('spin'); SFX('bonk'); } }); SFX('tick'); await wait(75); } if (!p.isConnected) return; busy = false; b.disabled = false; b.textContent = 'Spin again!'; SFX('win'); sayOnce('idea'); };
  }
  PLACES.tv = {
    title: 'Matt Go! TV', sock: [90, 14, 40],
    async open(box) {
      const p = el(`<div class="page"><div class="telly"><div class="screen"></div></div><div class="shows"></div><div class="row" style="margin:0"><button class="btn sun" data-i>Video idea machine</button></div></div>`); box.append(p); const scr = $('.screen', p); let list = SHOWS, now = 0, frame = null, ping;
      const off = () => { clearInterval(ping); frame = null; };
      const poster = i => { off(); now = i; scr.innerHTML = `<img src="https://i.ytimg.com/vi/${list[i][0]}/hqdefault.jpg" alt=""><button class="go" aria-label="Play ${esc(list[i][1])}">${icon('play')}</button>`; $('.go', scr).onclick = () => run(i); mark(); };
      const mark = () => $$('.show', p).forEach((b, i) => b.classList.toggle('on', i === now));
      /* YouTube's player in a locked box: it can play, but it can't open other pages or tabs */
      const run = i => { off(); hush(); now = i; mark(); const q = new URLSearchParams({ autoplay: 1, rel: 0, playsinline: 1, enablejsapi: 1, iv_load_policy: 3 }); if (/^http/.test(location.origin)) q.set('origin', location.origin); scr.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${list[i][0]}?${q}" title="${esc(list[i][1])}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation"></iframe>`; frame = $('iframe', scr); const f = frame; f.onload = () => { let n = 0; ping = setInterval(() => { if (!f.isConnected || ++n > 20) return clearInterval(ping); f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*'); }, 500); }; };
      const heard = e => { if (!frame || e.source !== frame.contentWindow || !/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname)) return; try { const d = JSON.parse(e.data), st = d.event === 'onStateChange' ? d.info : d.info && d.info.playerState; if (d.event) clearInterval(ping); if (st === 0) end(); } catch (x) { /* not for us */ } }; addEventListener('message', heard);
      const end = () => { off(); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); const nx = (now + 1) % list.length; scr.innerHTML = `<div class="end"><h2>Thanks for watching!</h2><div class="row" style="margin:0"><button class="btn" data-a>${icon('turn')}Again</button><button class="btn sun" data-n>${icon('play')}Next show</button></div></div>`; $('[data-a]', scr).onclick = () => run(now); $('[data-n]', scr).onclick = () => run(nx); };
      const fill = () => { $('.shows', p).innerHTML = list.map((s, i) => `<button class="show" data-i="${i}"><img src="${thumb(s[0])}" alt="" loading="lazy"><span>${esc(s[1])}</span></button>`).join(''); $$('.show', p).forEach(b => b.onclick = () => { SFX('pop'); run(+b.dataset.i); }); mark(); };
      list = [...SHOWS, ...OLDIES]; fill(); poster(0); shows().then(l => { if (!p.isConnected) return; const playing = !!frame, id = list[now][0]; list = l; now = Math.max(0, l.findIndex(s => s[0] === id)); fill(); if (!playing) poster(0); });
      $('[data-i].btn', p).onclick = () => { SFX('pop'); if (frame) poster(now); machine(); }; sayOnce('tv'); return () => { off(); removeEventListener('message', heard); };
    },
  };
})();
