/* Roblox games Matt built. A game shows in the Arcade when `on` is 1. If none are on, the shelf stays hidden.
   place = the number in the game's Roblox link. Pictures are in img/games/. */
const MYGAMES = [
  { on: 1, title: 'Hit the Monsters!', place: 94038196380030, img: 'hit-the-monsters.webp', what: 'Climb Monster Tower and send six silly monsters away. POP!' },
  { on: 1, title: 'Gator Golf', place: 72522631769315, img: 'gator-golf.webp', what: 'Mini golf. One hole is a whole city!' },
  { on: 1, title: '99 Nights in the Arctic', place: 85949235144646, img: '99-nights-arctic.webp', what: 'Survive at the North Pole, rescue lost kids and ride a deer.' },
  { on: 1, title: 'Tummy Trip Obby', place: 102687398143078, img: 'tummy-trip-obby.webp', what: 'An obstacle course through the body, starting at the mouth!' },
  { on: 1, title: 'Yellow Ramp Run', place: 140194274564391, img: 'yellow-ramp-run.webp', what: 'Climb a giant yellow ramp through hills and mountains.' },
];
function myGames() {
  const list = MYGAMES.filter(g => g.on), p = popup(`<h2>Roblox games I made</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr))">${list.map((g, i) => `<button class="card" data-i="${i}"><img src="img/games/${g.img}" alt="" style="width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:10px">${esc(g.title)}</button>`).join('')}</div>`);
  $$('[data-i]', p).forEach(b => b.onclick = () => { const g = list[b.dataset.i]; SFX('pop'); p.close(); popup(`<h2>${esc(g.title)}</h2><img src="img/games/${g.img}" alt="" style="display:block;margin:0 auto;width:min(420px,100%);border:5px solid var(--ink);border-radius:16px"><p>${esc(g.what)}</p><div class="row"><a class="btn green" style="text-decoration:none" href="https://www.roblox.com/games/${g.place}" target="_blank" rel="noopener">${icon('play')}Play in Roblox</a></div>`); });
}
