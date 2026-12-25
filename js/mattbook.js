/* Matt's own comic book, "Matt and Marc", Book 1 (December 2026).
   He drew it on paper. Every picture here is his pencil drawing, lifted off the scan and coloured in (img/book1/).
   page: the scan of the real page, for the "My real drawing" button. */
const BOOK1 = (() => {
  const p = (n, x, y, h, f) => ({ k: 'pic', n: 'm-' + n, x, y, s: h / 200, f: !!f });
  const cap = (t, x = 300, y = 40, s = 1) => ({ k: 'cap', t, x, y, s });
  const say = (t, x, y, f, s = 1.15) => ({ k: 'say', t, x, y, s, f: !!f });
  const pow = (t, x, y, c, s = 1, r = -6) => ({ k: 'pow', t, x, y, s, r, c });
  const R = '#f0394b', B = '#4aa8ff', V = '#b06be0', O = '#ff8a3c', G = '#5fcf57';
  const page = (n, bg, a, b) => ({ bg: 'bg-' + bg, a, b: b || null, page: `img/book1/page-${n}.webp` });
  const step = (n, name, x, y, h) => [p(name + n, x, y, h), pow(String(n), x - 78, y - 48, [R, O, G, B, V, '#ff6fb5'][n - 1], .42, 0)];
  const fight = d => [p('scpbig', 405 + d, 262, 300), p('bamburst', 215, 330 - d, 120), p('bamburst', 540, 385, 110), pow('BOOM!', 215 - d, 385, O, .62), pow('BAM!', 505 + d, 320, R, .7, 8), p('heroAok', 55 + d, 235, 210), p('heroBok', 130 + d, 262, 195), say('YAAA!', 95, 50, true, 1.1), say('YAAA!', 235, 85, true, 1.1)];
  const boom = d => [p('scpdead', 300, 250, 270 - d * 40), ...[[80, 110], [50, 230], [95, 330], [190, 60], [410, 60], [505, 100], [555, 210], [520, 330], [420, 400], [190, 400]].map(([x, y]) => p('diamond', 300 + (x - 300) * (d ? 1.08 : .8), 225 + (y - 225) * (d ? 1.08 : .8), d ? 62 : 46))];
  return {
    type: 'comic', title: 'Matt and Marc', by: 'Matt and Marc', book: 'Book 1', noEnd: true,
    cover: { bg: 'bg-pow', a: [p('coverburst', 320, 115, 200), p('coverburst2', 500, 125, 180), p('coverguy', 110, 228, 430), p('coverfight', 410, 330, 220)], b: null, page: 'img/book1/page-0.webp' },
    panels: [
      page(1, 'sky', [p('h1', 95, 285, 150), p('h2', 222, 290, 140), p('h3', 340, 282, 155), p('h4', 495, 245, 250), cap('One time, in a city…')]),
      page(2, 'dark', [p('shadow', 300, 265, 310), cap('A bad guy got a plan.')]),
      page(3, 'dark', [p('shadowclick', 270, 285, 280), pow('CLICK!', 460, 200, B, .8, 8), cap("But before that, he's gonna show himself.", 300, 56)]),
      page(4, 'lab', [p('labdoor', 110, 275, 270), p('bad', 470, 300, 270), say("Well, that's me, Bad Guy! And look at my lab!", 345, 85, true, 1.2)]),
      page(5, 'lab', [p('secretdoor', 65, 260, 210), p('botdoor', 180, 270, 185), p('eggs', 395, 165, 170), p('eggdoor', 545, 230, 210), p('desk', 420, 345, 130), p('bad', 282, 325, 225), cap('Secret Lab', 72, 130, .8), cap('Bot', 185, 160, .8), cap('? ? ?', 395, 58, .8), cap('Egg', 545, 105, .8)]),
      page(6, 'lab', [p('qdoor', 62, 280, 260), p('badwow', 175, 300, 250), p('plant', 285, 370, 110), p('cannon', 460, 300, 230), say('Wow! A question mark!', 300, 75, false, 1.3)]),
      page(7, 'lab', [p('tankeggs', 62, 270, 230), p('tankbot', 165, 270, 230), p('badwow', 285, 310, 240), p('bigegg', 475, 260, 270), say('Wow! A big egg!', 330, 70, false, 1.3)]),
      page(8, 'night', [p('labout', 300, 300, 220), pow('MWA HA HA HA!', 300, 95, V, .95, -3)]),
      page(8, 'night', [p('labout', 300, 390, 90), pow('MWA HA HA', 300, 80, V, 1.15, -3), pow('HA HA HA HA!', 300, 235, R, 1.1, 3)]),
      page(8, 'stars', [p('earth', 390, 305, 250), pow('MWA HA HA', 270, 80, V, 1.25, -4), pow('HA HA HA!', 220, 220, R, 1.15, 5)]),
      page(8, 'stars', [p('earth', 300, 235, 46), pow('MWA HA', 300, 90, V, 1.45, -3), pow('HA HA', 135, 260, O, 1.1, 5), pow('HA', 455, 240, B, 1.4, -6), pow('HA HA HA!', 300, 372, R, 1.25, 3)]),
      page(12, 'sky', [p('heroB', 150, 315, 235), p('heroA', 440, 320, 240), say("What's that noise?", 190, 60, false, 1.25), say('I have no idea.', 415, 140, true, 1.2)]),
      page(13, 'lab', [p('bad', 70, 305, 230), p('machine', 185, 265, 290), p('scptank', 425, 265, 260), cap('SCP 0.76', 440, 85, 1.1), pow('CLICK!', 145, 65, B, .75, -8)]),
      page(14, 'pow', fight(0), fight(14)),
      page(15, 'sky', [p('heroB', 150, 315, 235), p('heroA', 440, 320, 240), p('sign', 295, 395, 62), say('What can we do?', 190, 60, false, 1.25), say('I got an idea!', 415, 140, true, 1.2)]),
      page(16, 'sky', [p('heroAok', 190, 285, 290), p('heroBok', 400, 290, 280), say('Okay!', 455, 95, false, 1.6)]),
      page(17, 'lab', [p('lockers', 300, 85, 118), p('gearA', 150, 290, 260), p('gearB', 440, 295, 250), pow('GRAB!', 300, 205, G, .9, -5)]),
      page(18, 'pow', [p('scphurt', 165, 270, 210), p('bar', 160, 85, 62), cap('1/100', 160, 35, .85), p('fightA', 368, 325, 215), p('fightB', 535, 315, 220), say('One more!', 455, 95, false, 1.4)]),
      page(19, 'pow', boom(0), boom(1)),
      page(20, 'sky', [p('endB', 215, 320, 220), p('endA', 380, 290, 280), pow('THE END', 300, 80, R, 1.1, -3)]),
      page(21, 'blank', [cap('How to draw SCP 0.76 in 6 easy steps', 300, 45, 1.05), ...[1, 2, 3, 4, 5, 6].flatMap(n => step(n, 'sstep', 115 + (n - 1) % 3 * 190, n < 4 ? 165 : 345, [95, 90, 62, 115, 110, 125][n - 1]))]),
      page(22, 'blank', [cap('How to draw the Earth in 4 easy steps', 300, 45, 1.05), ...[1, 2, 3, 4].flatMap(n => step(n, 'estep', 185 + (n - 1) % 2 * 240, n < 3 ? 175 : 345, 140))]),
      page(23, 'blank', [p('heart', 300, 225, 400)]),
    ],
  };
})();
