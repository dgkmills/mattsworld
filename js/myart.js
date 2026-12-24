/* Matt's real drawings (scanned or photographed). To add one: put the picture in img/art/ and copy a line here.
   They show in the Art Cave under "My pictures" and can hang in his room. */
const MYART = [
  { src: 'images/matt-cake.jpg', title: 'Birthday cake', year: 2025 },
];
const REAL = MYART.map(a => ({ id: 'real:' + a.src, type: 'real', data: a.src, title: `${a.title}, ${a.year}` }));
const realArt = id => REAL.find(a => a.id === id);
