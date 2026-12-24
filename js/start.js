/* Switch everything on. */
$('#home').innerHTML = icon('home'); $('#grown').innerHTML = icon('gear'); $('#stars img').src = ART.url('star');
$('#home').onclick = () => go('island'); $('#grown').onclick = () => openGrownups();
$('#sound').onclick = () => { S.sound = S.sound ? 0 : 1; save(); hud(); if (S.sound) SFX('coin'); else hush(); };
addEventListener('popstate', () => { const id = location.hash.slice(1).split('/')[0] || 'island'; if (id !== here) go(id); });
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
document.addEventListener('gesturestart', e => e.preventDefault());
hud(); startTimer(true);
go(location.hash.slice(1).split('/')[0] || 'island').then(() => { if (here === 'island') setTimeout(() => { if (here === 'island') say(NOW().sky === 'night' && !rnd(2) ? 'night' : pick(['hi1', 'hi2', 'hi3', 'hi4'])); }, 900); });
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', () => navigator.serviceWorker.register('service-worker.js').catch(() => { }));
