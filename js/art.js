/* Every picture in the clubhouse is drawn here, in code. INK is the outline colour.
   ART.url('biscuit') gives a picture address that works in <img>, in SVG and on a canvas. */
const INK = '#1d1a33';
const ART = {};
(() => {
  const S = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  const add = (n, w, h, body) => ART[n] = { w, h, body };
  const eye = (x, y, r = 11, look = 2) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#ffffff"/><circle cx="${x + look}" cy="${y + 2}" r="${r * .5}" fill="${INK}" stroke="none"/><circle cx="${x + look + 2}" cy="${y - 1}" r="${r * .18}" fill="#ffffff" stroke="none"/>`;

  /* ---------- the gang ---------- */
  add('biscuit', 200, 250, `<g ${S}>
    <path d="M150 190q34-6 32-36" fill="none" stroke-width="16"/><path d="M150 190q34-6 32-36" fill="none" stroke="#d98a3d" stroke-width="7"/>
    <path d="M72 214h22v24H62q-2-16 10-24zM108 214h22q12 8 10 24h-32z" fill="#d98a3d"/>
    <path d="M58 138q42-18 86 0l12 84q-54 16-110 0z" fill="#ffc72e"/><path d="M100 140v88" fill="none" stroke-width="4"/>
    <circle cx="112" cy="166" r="4" fill="${INK}"/><circle cx="112" cy="192" r="4" fill="${INK}"/>
    <path d="M60 148q-26 16-24 44q12 8 20-2q0-16 14-22zM142 148q24 18 20 42q-12 8-19-3q0-16-12-22z" fill="#ffc72e"/>
    <circle cx="44" cy="194" r="11" fill="#d98a3d"/><circle cx="154" cy="192" r="11" fill="#d98a3d"/>
    <path d="M44 74q0-40 56-40t56 40v26q0 44-56 44t-56-44z" fill="#eda652"/>
    <path d="M48 62q-32 4-28 50q2 22 18 20q16-4 14-50zM152 62q32 4 28 50q-2 22-18 20q-16-4-14-50z" fill="#a4602a"/>
    <path d="M112 58q30-4 32 26q-10 18-30 12q-14-20-2-38z" fill="#c9793a" stroke="none"/>
    ${eye(78, 80)}${eye(122, 80)}
    <path d="M66 112q0-20 34-20t34 20q0 24-34 24t-34-24z" fill="#fff0d9"/><ellipse cx="100" cy="100" rx="13" ry="9" fill="${INK}"/>
    <path d="M82 116q10 10 18-2q8 12 18 2" fill="none" stroke-width="5"/><path d="M93 121q7 18 15 0z" fill="#ff6f7d" stroke-width="4"/>
    <path d="M30 48q70-26 140 0q-4 13-14 11q-56-18-112 0q-10 2-14-11z" fill="#6b4a9e"/><path d="M56 42q2-36 26-34q18 6 36 0q26-2 26 34q-44-14-88 0z" fill="#8059bd"/><path d="M56 42q44-14 88 0l-1-12q-43-12-86 0z" fill="#ffc72e"/>
  </g>`);

  add('snap', 220, 250, `<g ${S}>
    <path d="M150 208q50 20 58-24q-22 10-48-14z" fill="#22b8a0"/>
    <path d="M70 214h26v24H58q0-18 12-24zM116 214h26q12 8 12 24h-38z" fill="#22b8a0"/>
    <path d="M62 136q46-20 92 0q18 50 0 86q-46 14-92 0q-18-40 0-86z" fill="#22b8a0"/><path d="M80 150q28-10 56 0q10 36 0 66q-28 8-56 0q-10-34 0-66z" fill="#d8f5b0"/>
    <path d="M78 170h60M76 190h64" fill="none" stroke-width="3"/>
    <path d="M60 154q-30 6-34 34q8 10 18 2q6-14 22-16zM156 154q28 4 36-20q-6-12-17-5q-4 8-20 8z" fill="#22b8a0"/>
    <path d="M44 74q2-30 34-30q6-20 24-16q16 2 16 18q42 4 74 36q18 20 2 32q-34 14-84 14q-66 2-66-54z" fill="#2fcdb3"/>
    <path d="M96 104q46 4 98-12" fill="none"/><path d="M116 105l6 13 7-14M140 103l7 12 6-15M166 98l7 11 5-14" fill="#ffffff" stroke-width="4"/>
    <circle cx="178" cy="78" r="3" fill="${INK}"/><circle cx="166" cy="72" r="3" fill="${INK}"/>
    <circle cx="68" cy="50" r="21" fill="#ffffff"/><circle cx="108" cy="42" r="21" fill="#ffffff"/>
    <circle cx="74" cy="53" r="8" fill="${INK}"/><circle cx="114" cy="45" r="8" fill="${INK}"/><circle cx="77" cy="50" r="2.6" fill="#ffffff" stroke="none"/><circle cx="117" cy="42" r="2.6" fill="#ffffff" stroke="none"/>
    <path d="M44 28q14-14 32-8M94 16q14-8 28 2" fill="none"/>
    <path d="M106 140l-28-14v32zM106 140l28-14v32z" fill="#f0394b"/><circle cx="106" cy="141" r="8" fill="#f0394b"/>
  </g>`);

  add('bandit', 200, 250, `<g ${S}>
    <path d="M146 210q48 6 42-50q-4-24-24-20q12 30-22 46z" fill="#8d93a8"/><path d="M184 164q-14 4-22 0M182 184q-14 0-20-8" fill="none" stroke-width="8"/>
    <path d="M66 212h28v26H56q0-18 10-26zM106 212h28q10 8 10 26h-38z" fill="#f0394b"/><path d="M60 226h34M106 226h36" fill="none" stroke="#ffffff" stroke-width="5"/>
    <path d="M60 142q40-16 80 0q18 44 0 78q-40 12-80 0q-18-36 0-78z" fill="#8d93a8"/><path d="M76 160q24-8 48 0q8 26 0 54q-24 8-48 0q-8-28 0-54z" fill="#d9dcea"/>
    <path d="M58 156q-28 10-30 40M142 156q28 6 32 32" fill="none" stroke-width="22"/><path d="M58 156q-28 10-30 40M142 156q28 6 32 32" fill="none" stroke="#8d93a8" stroke-width="11"/>
    <path d="M34 66q-16-40 2-44q18 4 36 24zM166 66q16-40-2-44q-18 4-36 24z" fill="#8d93a8"/>
    <path d="M30 88q4-52 70-52t70 52q-2 30-30 44q-40 20-80 0q-28-14-30-44z" fill="#a7adc2"/>
    <path d="M30 88q8-24 40-18q30 12 60 0q32-6 40 18q-8 26-38 24q-32-10-64 0q-30 2-38-24z" fill="#34304f"/>
    ${eye(70, 90, 13, 3)}${eye(130, 90, 13, -3)}
    <path d="M52 70l32 8M148 70l-32 8" fill="none"/><ellipse cx="100" cy="112" rx="10" ry="7" fill="${INK}"/><path d="M78 124q24 16 46-2" fill="none" stroke-width="5"/><path d="M112 128l5 9 5-12z" fill="#ffffff" stroke-width="3"/>
    <path d="M58 142q42 20 84 0l4 14q-46 22-92 0z" fill="#8059bd"/>
    <path d="M62 44q-4-34 22-34q10 0 14 10l28-2q12 6 4 14q-20 6-32 6l-2 8q-18-6-34-2z" fill="#ffffff"/><path d="M68 28l26-4M66 38l32-2M112 18l4 16" fill="none" stroke="#f0394b" stroke-width="6"/>
  </g>`);

  add('santa', 220, 250, `<g ${S}>
    <path d="M70 212h32v26H56q0-20 14-26zM118 212h32q14 8 14 26h-46z" fill="#34304f"/>
    <path d="M54 136q56-22 112 0q26 46 4 86q-60 16-120 0q-22-42 4-86z" fill="#e02c3c"/><path d="M42 190h136v18H44z" fill="#34304f"/><rect x="94" y="186" width="32" height="26" rx="4" fill="#ffc72e"/>
    <path d="M52 148q-32-8-34-44M168 148q32-8 34-44" fill="none" stroke-width="30"/><path d="M52 148q-32-8-34-44M168 148q32-8 34-44" fill="none" stroke="#e02c3c" stroke-width="18"/>
    <circle cx="18" cy="96" r="15" fill="#2f8f4e"/><circle cx="202" cy="96" r="15" fill="#2f8f4e"/>
    <path d="M52 86q0-44 58-44t58 44q4 80-58 86q-62-6-58-86z" fill="#ffffff"/>
    <path d="M62 84q4-26 48-26t48 26q-4 28-48 28t-48-28z" fill="#ffb893"/>
    <ellipse cx="88" cy="82" rx="11" ry="13" fill="#fff36b"/><ellipse cx="132" cy="82" rx="11" ry="13" fill="#fff36b"/><circle cx="91" cy="85" r="5" fill="${INK}"/><circle cx="129" cy="85" r="5" fill="${INK}"/>
    <path d="M66 62l36 14M154 62l-36 14" fill="none" stroke-width="10"/><circle cx="110" cy="98" r="10" fill="#ff6f5e"/>
    <path d="M76 118q34 14 68 0q-2 30-34 30t-34-30z" fill="#7a1630"/><path d="M80 120l9 12 9-9 12 12 12-12 9 9 9-12" fill="#ffffff" stroke-width="4"/>
    <path d="M50 56q8-54 70-50q44 6 74 50q-24-8-34-14l4 14z" fill="#e02c3c"/><circle cx="194" cy="58" r="13" fill="#ffffff"/><rect x="42" y="44" width="134" height="20" rx="10" fill="#ffffff"/>
  </g>`);

  const mon = (n, c, c2, body, extra) => add(n, 180, 180, `<g ${S}>${extra || ''}<path d="${body}" fill="${c}"/>${c2}</g>`);
  mon('mon1', '#8ed03f', `<circle cx="90" cy="76" r="30" fill="#ffffff"/><circle cx="94" cy="80" r="13" fill="${INK}"/><circle cx="99" cy="75" r="4" fill="#ffffff" stroke="none"/><path d="M50 122q40 28 80 0" fill="#7a1630"/><path d="M62 128l8 12 8-6M100 134l8 6 8-12" fill="#ffffff" stroke-width="4"/>`, 'M28 168V84q0-56 62-56t62 56v84l-20-14-21 14-21-14-21 14-21-14z', '<path d="M60 38L46 8l32 20zM120 38l14-30-32 20z" fill="#ffc72e"/>');
  mon('mon2', '#b06be0', `${eye(66, 70, 15, 3)}${eye(114, 70, 15, -3)}<path d="M54 108h72q-4 34-36 34t-36-34z" fill="#7a1630"/><path d="M60 110l8 12 8-12M104 110l8 12 8-12" fill="#ffffff" stroke-width="4"/><path d="M74 134q16-10 32 0" fill="#ff6f7d" stroke="none"/>`, 'M90 20q70 0 66 78t-26 70H50q-22 8-26-70t66-78z', '<path d="M30 90Q6 84 10 58M150 90q24-6 20-32" fill="none" stroke-width="14"/>');
  mon('mon3', '#ff8a3c', `<circle cx="54" cy="70" r="16" fill="#ffffff"/><circle cx="90" cy="58" r="18" fill="#ffffff"/><circle cx="126" cy="70" r="16" fill="#ffffff"/><circle cx="57" cy="73" r="6" fill="${INK}"/><circle cx="91" cy="62" r="7" fill="${INK}"/><circle cx="123" cy="73" r="6" fill="${INK}"/><path d="M48 112q42 34 84 0" fill="none"/><path d="M80 126v14h20v-14" fill="#ffffff" stroke-width="4"/>`, 'M22 168q-6-66 14-104q12-34 54-34t54 34q20 38 14 104z', '<path d="M70 32q-8-24 8-26M108 32q10-22-4-28" fill="none"/>');
  mon('mon4', '#ffc72e', `${eye(66, 78, 14, 0)}${eye(114, 78, 14, 0)}<path d="M58 118l12-10 12 12 12-12 12 12 12-10" fill="none"/><path d="M50 58l24 6M130 58l-24 6" fill="none"/>`, 'M20 100L38 82 26 56l28-2 4-28 24 16 22-18 12 24 28-4-2 28 24 14-16 22 8 60H28l6-46z');
  /* the Monster King, from Matt's own Roblox game Hit the Monsters */
  add('boss', 200, 200, `<g ${S}><path d="M66 150v44h22v-34M134 150v44h-22v-34" fill="#25a6a8"/><path d="M58 98L30 62M142 98l28-36M84 84l-8-26M116 84l8-26" fill="none" stroke-width="16"/><path d="M58 98L30 62M142 98l28-36M84 84l-8-26M116 84l8-26" fill="none" stroke="#2fc4c0" stroke-width="7"/><ellipse cx="100" cy="122" rx="74" ry="46" fill="#2fc4c0"/><path d="M58 40V6l20 15L100 4l22 17 20-15v34z" fill="#ffc72e"/>${[[26, 54], [75, 52], [125, 52], [174, 54]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="20" fill="#ffffff"/><circle cx="${a}" cy="${b + 3}" r="10" fill="#d8434f" stroke-width="4"/><circle cx="${a}" cy="${b + 3}" r="3" fill="${INK}"/>`).join('')}<path d="M52 100l28 8M148 100l-28 8" fill="none"/><path d="M66 126h68v18H66z" fill="#7a1630"/><path d="M76 127l7 9 7-9M110 127l7 9 7-9" fill="#ffffff" stroke-width="4"/></g>`);
  add('monhat', 180, 180, `<g ${S}><path d="M36 64q4-48 54-48t54 48z" fill="#5b8def"/><rect x="22" y="56" width="136" height="16" rx="8" fill="#ffc72e"/><path d="M90 16v40" fill="none"/></g>`);

  /* ---------- a sock, a star, treasures ---------- */
  add('sock', 100, 120, `<g ${S}><path d="M30 10h42v50q0 14 14 24q10 14-6 24q-10 6-26-4L36 86q-6-6-6-16z" fill="#ffffff"/><path d="M32 30h38M32 50h38M40 78l22-10M56 98l22-16" stroke="#f0394b" stroke-width="9" fill="none"/><path d="M30 10h42v50q0 14 14 24q10 14-6 24q-10 6-26-4L36 86q-6-6-6-16z" fill="none"/></g>`);
  add('star', 100, 100, `<path d="M50 8l13 27 29 4-21 21 5 30-26-14-26 14 5-30L8 39l29-4z" fill="#ffc72e" ${S}/><path d="M36 42l12-4" stroke="#fff3b8" stroke-width="6" stroke-linecap="round"/>`);
  add('gem', 80, 80, `<g ${S}><path d="M22 12h36l16 20-34 40L6 32z" fill="#4fe0f5"/><path d="M6 32h68M22 12l10 20 8 40 8-40 10-20" fill="none" stroke-width="4"/></g>`);
  add('cookie', 80, 80, `<g ${S}><circle cx="40" cy="40" r="32" fill="#d99a52"/><circle cx="30" cy="28" r="4" fill="#6b3d1e"/><circle cx="52" cy="34" r="4" fill="#6b3d1e"/><circle cx="34" cy="50" r="4" fill="#6b3d1e"/><circle cx="53" cy="53" r="3" fill="#6b3d1e"/></g>`);
  add('present', 100, 100, `<g ${S}><rect x="12" y="34" width="76" height="58" fill="#5b8def"/><rect x="6" y="24" width="88" height="20" fill="#86adff"/><path d="M42 24h16v68H42z" fill="#ffc72e"/><path d="M50 24q-30-2-26-16q14-8 26 16q12-24 26-16q4 14-26 16z" fill="#ffc72e"/></g>`);
  add('cane', 80, 120, `<path d="M52 112V38q0-24-18-24T16 34" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M52 112V38q0-24-18-24T16 34" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M52 112V38q0-24-18-24T16 34" fill="none" stroke="#f0394b" stroke-width="14" stroke-dasharray="12 14"/>`);
  add('coal', 90, 70, `<g ${S}><path d="M10 62L16 30 38 12l28 8 16 24-4 18z" fill="#4a4666"/><path d="M38 12l4 24-26-6M42 36l36 10" fill="none" stroke-width="4"/></g>`);
  add('rock', 120, 90, `<g ${S}><path d="M8 80q-4-34 22-46Q50 4 78 18q30 12 34 62z" fill="#8a87a8"/><path d="M34 40q14-14 30-12" stroke="#c5c3dc" fill="none"/></g>`);
  add('duck', 100, 90, `<g ${S}><path d="M14 52q26 8 34-6q-14-34 18-36q26 4 18 32q10 36-30 36t-40-26z" fill="#ffd94a"/><path d="M82 28l16 4-14 10z" fill="#ff8a3c"/><circle cx="68" cy="26" r="4" fill="${INK}"/><path d="M34 58q16 12 30-2" fill="none"/></g>`);
  add('ring', 160, 110, `<g ${S}><ellipse cx="80" cy="60" rx="72" ry="42" fill="#ff6f7d"/><path d="M20 38l24 14M140 38l-24 14M34 92l18-18M126 92l-18-18" stroke="#ffffff" stroke-width="16"/><ellipse cx="80" cy="60" rx="72" ry="42" fill="none"/><ellipse cx="80" cy="56" rx="34" ry="17" fill="#2b6fd6"/></g>`);
  add('bone', 120, 60, `<path d="M28 22q-18-20-22 2q-8 16 8 18q4 18 18 4h56q14 14 18-4q16-2 8-18q-4-22-22-2z" fill="#fff7e6" ${S}/>`);

  /* ---------- hats, glasses and capes (drawn in Matt's own picture size, 266 x 760) ---------- */
  const wear = (n, b) => add(n, 266, 760, `<g ${S}>${b}</g>`);
  wear('w-cap', `<path d="M10 104Q8 0 128 0t118 100q-60-26-120-18Q50 86 10 104z" fill="#f0394b"/><path d="M8 104q60-34 124-24l-6 22Q60 96 10 122q-10-6-2-18z" fill="#c21f38"/><circle cx="128" cy="4" r="9" fill="#ffc72e"/><path d="M120 28l18 10-18 12z" fill="#ffffff"/>`);
  wear('w-crown', `<path d="M36 78L20-8l52 34L128-34l54 60 54-34-14 86q-92-26-186 0z" fill="#ffc72e"/><circle cx="128" cy="38" r="12" fill="#f0394b"/><circle cx="72" cy="48" r="8" fill="#4fe0f5"/><circle cx="184" cy="48" r="8" fill="#4fe0f5"/>`);
  wear('w-detective', `<path d="M-14 86q142-54 284 0q-8 26-30 20q-112-40-224 0q-22 6-30-20z" fill="#6b4a9e"/><path d="M34 74q-2-86 50-84q44 12 88 0q50-2 50 84q-94-32-188 0z" fill="#8059bd"/><path d="M34 74q94-32 188 0v-24q-94-28-188 0z" fill="#ffc72e"/>`);
  wear('w-santa', `<path d="M24 78Q30-46 130-44q90 6 146 110q-36-6-58-34l4 40z" fill="#e02c3c"/><circle cx="272" cy="72" r="24" fill="#ffffff"/><path d="M12 96q0-30 24-30q92-24 188 0q22 4 22 30q-10 16-30 10q-86-22-176 0q-24 4-28-10z" fill="#ffffff"/>`);
  wear('w-croc', `<path d="M4 118Q-6-4 128-6q136 2 124 124q-24-44-124-44T4 118z" fill="#2fcdb3"/><circle cx="72" cy="4" r="26" fill="#ffffff"/><circle cx="184" cy="4" r="26" fill="#ffffff"/><circle cx="76" cy="8" r="10" fill="${INK}"/><circle cx="180" cy="8" r="10" fill="${INK}"/><path d="M26 98l14 26 18-34M82 78l14 26 16-28M146 76l14 28 16-24M200 90l16 32 14-20" fill="#ffffff"/>`);
  wear('w-helmet', `<path d="M-6 170Q-26-30 128-32t134 202q-8 24-34 18V96H28v92q-28 6-34-18z" fill="#e8ecff"/><path d="M28 96h200v40H28z" fill="#4fe0f5" fill-opacity=".45"/><path d="M106-30h44l-6 80h-32z" fill="#f0394b"/>`);
  wear('w-shades', `<path d="M42 150h82q2 52-38 52t-44-52zM136 150h82q-4 52-44 52t-38-52z" fill="#34304f"/><path d="M36 150h188" stroke-width="12"/><path d="M58 162l18 0M152 162h18" stroke="#8fa0ff"/>`);
  wear('w-star', `<path d="M84 132l14 28 32 4-23 22 6 32-29-15-29 15 6-32-23-22 32-4zM180 132l14 28 32 4-23 22 6 32-29-15-29 15 6-32-23-22 32-4z" fill="#ff6fb5" fill-opacity=".75"/>`);
  wear('w-mask', `<path d="M22 150q52-24 106 6q54-30 106-6q4 56-50 56q-40 0-56-26q-16 26-56 26q-54 0-50-56z" fill="#f0394b"/><ellipse cx="86" cy="176" rx="26" ry="20" fill="#ffffff"/><ellipse cx="174" cy="176" rx="26" ry="20" fill="#ffffff"/><circle cx="88" cy="178" r="11" fill="${INK}"/><circle cx="172" cy="178" r="11" fill="${INK}"/>`);
  wear('c-red', `<path d="M66 316q62-34 126 0q26 150 88 336q-34-14-56 14q-28-26-52 6q-20-26-44 0q-24-26-48-4q-26-34-58-8q-26-26-48-6q74-180 92-338z" fill="#f0394b"/>`);
  wear('c-rainbow', `<path d="M66 316q62-34 126 0q26 150 88 336q-34-14-56 14q-28-26-52 6q-20-26-44 0q-24-26-48-4q-26-34-58-8q-26-26-48-6q74-180 92-338z" fill="#8059bd"/><path d="M78 312q-20 180-74 344l40 8q50-160 60-356z" fill="#f0394b" stroke="none"/><path d="M104 306q-8 200-52 354l44 10q34-180 32-370z" fill="#ffc72e" stroke="none"/><path d="M128 300q4 200-24 368l40 4q14-190 8-370z" fill="#5fcf57" stroke="none"/><path d="M152 302q12 200 0 366l42-4q-4-180-20-356z" fill="#4aa8ff" stroke="none"/><path d="M66 316q62-34 126 0q26 150 88 336q-34-14-56 14q-28-26-52 6q-20-26-44 0q-24-26-48-4q-26-34-58-8q-26-26-48-6q74-180 92-338z" fill="none"/>`);
  wear('c-bat', `<path d="M66 316q62-34 126 0q70 90 140 60q-40 120-30 236q-40-40-72 20q-40-50-100 18q-60-68-100-18q-32-60-72-20q10-116-30-236q70 30 136-60z" fill="#34304f"/>`);

  /* ---------- things for his room (each one does something when tapped) ---------- */
  const obj = (n, w, h, b) => add('o-' + n, w, h, `<g ${S}>${b}</g>`);
  obj('beanbag', 220, 170, `<path d="M20 130q0-60 50-92q34-22 70 2q60 40 60 92q-6 30-90 30t-90-32z" fill="#5b8def"/><path d="M64 66q40 26 82-2M100 72q-30 40-20 86" fill="none" stroke-width="4"/><path d="M52 92q8-22 24-34" fill="none" stroke="#b8d0ff"/>`);
  obj('rug', 420, 130, `<ellipse cx="210" cy="65" rx="204" ry="58" fill="#f0394b"/><ellipse cx="210" cy="65" rx="164" ry="45" fill="#ffc72e"/><ellipse cx="210" cy="65" rx="124" ry="33" fill="#5fcf57"/><ellipse cx="210" cy="65" rx="82" ry="21" fill="#4aa8ff"/><ellipse cx="210" cy="65" rx="40" ry="10" fill="#8059bd"/>`);
  obj('plant', 130, 220, `<path d="M64 130q-60-20-56-84q50 10 56 84q-14-84 14-120q26 50-8 120q20-60 52-62q2 52-52 72z" fill="#46b956"/><path d="M28 130h76l-10 80H38z" fill="#ff8a3c"/><rect x="20" y="120" width="92" height="22" rx="6" fill="#ffab6b"/>`);
  obj('tramp', 260, 120, `<path d="M50 56L40 112M210 56l10 56M120 72v42" fill="none" stroke-width="10"/><ellipse cx="130" cy="44" rx="122" ry="38" fill="#4aa8ff"/><ellipse cx="130" cy="42" rx="94" ry="26" fill="#34304f"/>`);
  obj('robot', 160, 240, `<path d="M56 196h18v36H44q0-14 12-18zM86 196h18v18q12 4 12 18H86z" fill="#7e86a8"/><path d="M34 120q-26 10-24 44M126 120q26 10 24 44" fill="none" stroke-width="12"/><rect x="34" y="106" width="92" height="94" rx="12" fill="#ff8a3c"/><rect x="50" y="122" width="60" height="38" rx="6" fill="#34304f"/><path d="M56 142h12l6-12 10 22 8-10h12" stroke="#7bf07b" stroke-width="4" fill="none"/><circle cx="62" cy="178" r="7" fill="#f0394b"/><circle cx="84" cy="178" r="7" fill="#ffc72e"/><circle cx="104" cy="178" r="7" fill="#5fcf57"/><path d="M80 32V12" /><circle cx="80" cy="12" r="8" fill="#f0394b"/><rect x="28" y="32" width="104" height="70" rx="16" fill="#cfd6f5"/><circle cx="58" cy="62" r="14" fill="#4fe0f5"/><circle cx="102" cy="62" r="14" fill="#4fe0f5"/><path d="M60 88h40" />`);
  obj('disco', 120, 170, `<path d="M60 4v46" fill="none"/><circle cx="60" cy="102" r="50" fill="#cfd6f5"/><path d="M12 88q48 16 96 0M12 116q48 16 96 0M60 52v100M36 58q-18 44 0 88M84 58q18 44 0 88" fill="none" stroke-width="4"/><path d="M42 66l16 3v22l-20-2zM64 118l18-1-4 20-14 2z" fill="#ff6fb5" stroke-width="4"/><path d="M84 70l14 16-14 6z" fill="#ffc72e" stroke-width="4"/>`);
  obj('fish', 240, 210, `<path d="M30 176h180v28H30z" fill="#8a5a32"/><rect x="12" y="24" width="216" height="154" rx="12" fill="#8fe3ff"/><path d="M14 146q50-16 104 0t108-2v24q0 8-10 8H24q-10 0-10-8z" fill="#ffe08a"/><path d="M60 150q-16-34 2-60q14 30-2 60M184 150q14-30-4-54q-12 28 4 54" fill="#46b956"/><path d="M96 74q28-24 52 0l18-14v32l-18-12q-24 20-52-6z" fill="#ff8a3c"/><circle cx="110" cy="72" r="4" fill="${INK}"/><path d="M128 118q18-16 34 0l12-9v20l-12-8q-16 14-34-3z" fill="#ff6fb5"/><circle cx="138" cy="117" r="3" fill="${INK}"/><circle cx="82" cy="54" r="5" fill="#ffffff"/><circle cx="90" cy="40" r="4" fill="#ffffff"/>`);
  obj('drum', 250, 200, `<path d="M24 70L10 190M226 70l14 120" fill="none"/><ellipse cx="42" cy="56" rx="40" ry="11" fill="#ffc72e"/><ellipse cx="210" cy="50" rx="38" ry="11" fill="#ffc72e"/><circle cx="125" cy="130" r="62" fill="#f0394b"/><circle cx="125" cy="130" r="47" fill="#ffffff"/><path d="M112 108l34 22-34 22z" fill="#f0394b"/><path d="M62 72v34q24 14 50 0V72zM140 72v34q24 14 50 0V72z" fill="#5b8def"/><ellipse cx="87" cy="72" rx="25" ry="9" fill="#ffffff"/><ellipse cx="165" cy="72" rx="25" ry="9" fill="#ffffff"/>`);
  obj('rocket', 150, 260, `<path d="M56 216q18 50 38 0z" fill="#ffc72e"/><path d="M38 150L10 208l36-10zM112 150l28 58-36-10z" fill="#f0394b"/><path d="M75 8q46 50 40 130l-12 78H47l-12-78Q29 58 75 8z" fill="#ffffff"/><path d="M75 8q22 22 32 56H43Q53 30 75 8z" fill="#f0394b"/><circle cx="75" cy="106" r="20" fill="#4fe0f5"/><path d="M42 180h66" />`);
  obj('dino', 240, 230, `<path d="M70 196v28h26v-26M130 196v28h28v-34" fill="#ff8a3c"/><path d="M20 180q40 10 50-50q8-40 40-52V50q0-40 50-40t56 34q4 26-24 30h-20v16q14 30 4 72q-10 42-70 40q-70 6-86-22z" fill="#ff8a3c"/><path d="M112 74l-22-6 12 24-24 4 14 20-24 10 14 14" fill="#ffc72e"/><circle cx="168" cy="36" r="9" fill="#ffffff"/><circle cx="170" cy="38" r="4" fill="${INK}"/><path d="M168 74h38l-6-12M170 112q18-4 22 10" fill="none"/>`);
  obj('snack', 150, 260, `<rect x="8" y="8" width="134" height="240" rx="12" fill="#b06be0"/><rect x="22" y="44" width="84" height="150" rx="6" fill="#fff7e6"/><path d="M22 94h84M22 144h84" /><circle cx="44" cy="74" r="13" fill="#ff6f7d"/><rect x="70" y="58" width="22" height="30" rx="4" fill="#ffc72e"/><path d="M34 134l12-28 12 28z" fill="#ff8a3c"/><circle cx="82" cy="122" r="13" fill="#5fcf57"/><rect x="34" y="160" width="22" height="26" rx="4" fill="#4aa8ff"/><circle cx="84" cy="174" r="12" fill="#d99a52"/><rect x="116" y="60" width="16" height="34" rx="4" fill="#ffc72e"/><rect x="30" y="206" width="70" height="24" rx="6" fill="#34304f"/>`);
  obj('trophy', 140, 180, `<path d="M34 30H10q0 50 34 56M106 30h24q0 50-34 56" fill="none"/><path d="M30 14h80q2 90-40 96q-42-6-40-96z" fill="#ffc72e"/><path d="M58 108h24v28H58z" fill="#e0a312"/><rect x="34" y="134" width="72" height="34" rx="6" fill="#6b4a9e"/><path d="M70 34l7 14 15 2-11 11 3 16-14-8-14 8 3-16-11-11 15-2z" fill="#ffffff" stroke-width="4"/>`);
  obj('lights', 560, 90, `<path d="M6 12q90 70 182 10q92 66 182 0q92 66 184-10" fill="none"/>${[[40, 38, '#f0394b'], [92, 54, '#ffc72e'], [150, 42, '#5fcf57'], [224, 44, '#4aa8ff'], [280, 54, '#ff6fb5'], [334, 42, '#ffc72e'], [408, 44, '#5fcf57'], [464, 50, '#f0394b'], [520, 34, '#4aa8ff']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y + 12}" rx="10" ry="14" fill="${c}" stroke-width="4"/>`).join('')}`);
  obj('cube', 150, 150, `<path d="M12 40L75 8l63 32v72l-63 32-63-32z" fill="#b07a45"/><path d="M12 40l63 32 63-32L75 8z" fill="#7fd64f"/><path d="M12 40l63 32 63-32v16l-14 8-10-2-12 14-12-2-15 12-14-10-12 2-14-14-12 0-11-6z" fill="#5fb83a" stroke-width="4"/><path d="M75 72v72" fill="none"/>`);
  obj('tree', 200, 280, `<path d="M86 220h28v36H86z" fill="#8a5a32"/><path d="M100 10L34 100h28L18 166h32L8 230h184l-42-64h32l-44-66h28z" fill="#2f9f58"/><path d="M56 96q44 22 84-2M36 162q60 30 124 0" fill="none" stroke="#ffc72e"/><circle cx="82" cy="70" r="8" fill="#f0394b"/><circle cx="116" cy="136" r="9" fill="#4aa8ff"/><circle cx="70" cy="196" r="9" fill="#ff6fb5"/><circle cx="136" cy="204" r="9" fill="#ffc72e"/><path d="M100-2l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc72e" stroke-width="4"/>`);

  /* ---------- comic backgrounds, 600 x 450 ---------- */
  const bg = (n, b) => add('bg-' + n, 600, 450, b);
  const hills = (c1, c2) => `<path d="M0 300q120-90 260-20t340-40v210H0z" fill="${c1}" ${S}/><path d="M0 350q200-50 340 0t260-10v110H0z" fill="${c2}" ${S}/>`;
  const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M10 50q-14-26 16-32q12-28 42-12q32-12 38 20q22 6 10 26z" fill="#ffffff" ${S}/>`;
  bg('farm', `<rect width="600" height="450" fill="#7fd8ff"/><circle cx="510" cy="70" r="40" fill="#ffd94a" ${S}/>${cloud(80, 40)}${cloud(300, 80, .8)}${hills('#6fcf5a', '#93dd62')}<path d="M360 290v-80l50-44 50 44v80z" fill="#f0394b" ${S}/><path d="M392 290v-50h36v50M392 240l36 50M428 240l-36 50" fill="none" ${S}/>`);
  bg('city', `<rect width="600" height="450" fill="#ffd9a0"/><g ${S}><path d="M20 350V130h90v220zM120 350V70h100v280zM240 350V160h80v190zM340 350V50l60-30 40 30v300zM460 350V120h120v230z" fill="#5f6bb8"/></g>${[40, 80, 140, 180, 260, 290, 360, 400, 480, 520, 550].map((x, i) => [180, 220, 260, 300].map((y, j) => `<rect x="${x}" y="${y}" width="16" height="22" fill="${(i + j) % 3 ? '#ffe37a' : '#3f4a92'}"/>`).join('')).join('')}<rect y="350" width="600" height="100" fill="#5a5674" ${S}/><path d="M20 400h560" stroke="#ffe37a" stroke-width="8" stroke-dasharray="44 30"/>`);
  bg('space', `<rect width="600" height="450" fill="#2a2466"/>${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 137) % 600}" cy="${(i * 83) % 330}" r="${1.5 + i % 3}" fill="#fff"/>`).join('')}<circle cx="470" cy="110" r="56" fill="#ff8a3c" ${S}/><ellipse cx="470" cy="112" rx="92" ry="18" fill="none" stroke="#ffd94a" stroke-width="10"/><path d="M0 370q300-70 600 0v80H0z" fill="#b9b7d6" ${S}/><ellipse cx="150" cy="392" rx="46" ry="14" fill="#9694ba"/><ellipse cx="410" cy="404" rx="60" ry="16" fill="#9694ba"/>`);
  bg('sea', `<rect width="600" height="450" fill="#2fa8e0"/><path d="M0 0h600v60q-75 40-150 0t-150 0-150 0-150 0z" fill="#8fe3ff"/><path d="M0 380q150-40 300 0t300-10v80H0z" fill="#ffe08a" ${S}/><path d="M70 390q-30-60 6-110q28 50 0 110M520 380q36-60-4-120q-30 60 4 120" fill="#46b956" ${S}/><path d="M440 392q-10-40 20-50q30-10 40 30q-10 30-60 20z" fill="#ff6fb5" ${S}/>${[[120, 200], [140, 160], [470, 240], [450, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#fff" stroke-width="4"/>`).join('')}`);
  bg('room', `<rect width="600" height="450" fill="#ffe1a6"/><path d="M0 330h600v120H0z" fill="#c98b50" ${S}/><rect x="60" y="60" width="150" height="120" rx="6" fill="#8fe3ff" ${S}/><path d="M135 60v120M60 120h150" ${S}/><rect x="380" y="50" width="150" height="110" fill="#ffffff" ${S}/><path d="M400 140l40-54 26 30 16-18 30 42z" fill="#5fcf57"/>`);
  bg('night', `<rect width="600" height="450" fill="#27336b"/><circle cx="480" cy="86" r="44" fill="#fff3b8" ${S}/><circle cx="462" cy="76" r="8" fill="#e8d98a"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 53) % 230}" r="2.5" fill="#fff"/>`).join('')}${hills('#2f5a5e', '#274a50')}`);
  bg('volcano', `<rect width="600" height="450" fill="#ff9a62"/><path d="M130 370L250 130h100l120 240z" fill="#7a4a5a" ${S}/><path d="M250 130h100l22 44q-20 40-36 0q-16 70-34 10q-16 40-28 0q-18 26-46-10z" fill="#ff4a2e" ${S}/><path d="M270 120q-40-60 20-90q60-20 60 40q30 20 0 50z" fill="#6a5a72" ${S}/><path d="M0 360h600v90H0z" fill="#59405a" ${S}/><path d="M40 410q60-20 120 0t120 0" stroke="#ff4a2e" stroke-width="12" fill="none"/>`);
  bg('pow', `<rect width="600" height="450" fill="#ffc72e"/>${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 6.283, b = a + .2; return `<path d="M300 225L${300 + 700 * Math.cos(a)} ${225 + 700 * Math.sin(a)}L${300 + 700 * Math.cos(b)} ${225 + 700 * Math.sin(b)}z" fill="#ff8a3c"/>`; }).join('')}`);
  bg('snow', `<rect width="600" height="450" fill="#9ccfff"/>${hills('#dcebff', '#ffffff')}<path d="M110 330l40-90 40 90zM118 280l32-70 32 70z" fill="#2f9f58" ${S}/><path d="M470 330l34-80 34 80zM478 290l26-60 26 60z" fill="#2f9f58" ${S}/>${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 131) % 600}" cy="${(i * 71) % 440}" r="5" fill="#fff"/>`).join('')}`);
  bg('sky', `<rect width="600" height="450" fill="#8fdcff"/>${cloud(60, 110)}${cloud(430, 90, .8)}<path d="M0 350q150-24 300-6t300-8v114H0z" fill="#8fdc6a" ${S}/>`);
  bg('dark', `<rect width="600" height="450" fill="#8d86b8"/><path d="M0 0h600v450H0z" fill="#6a6396"/><ellipse cx="300" cy="400" rx="230" ry="190" fill="#a9a2d0"/><path d="M0 410h600v40H0z" fill="#4a4470" ${S}/>`);
  bg('lab', `<rect width="600" height="450" fill="#d5ecec"/><path d="M0 75h600M0 150h600M0 225h600M0 300h600M75 0v375M150 0v375M225 0v375M300 0v375M375 0v375M450 0v375M525 0v375" stroke="#bcdcdd" stroke-width="4"/><path d="M0 375h600v75H0z" fill="#8fb4bd" ${S}/>`);
  bg('stars', `<rect width="600" height="450" fill="#2a2466"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 137) % 600}" cy="${(i * 83) % 450}" r="${1.5 + i % 3}" fill="#fff"/>`).join('')}`);
  bg('blank', `<rect width="600" height="450" fill="#fffdf5"/>`);

  const cache = {};
  const doc = (a, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a.vb || `0 0 ${a.w} ${a.h}`}" width="${a.w}" height="${a.h}">${body}</svg>`;
  for (const k in ART) if (/^(w|c)-/.test(k)) ART[k].vb = '-80 -80 426 840', ART[k].w = 426, ART[k].h = 840;
  ART.o_tree_fix = null; delete ART.o_tree_fix;
  ART['o-tree'].vb = '0 -10 200 290';
  Object.defineProperties(ART, {
    svg: { value: n => doc(ART[n], ART[n].body) },
    url: { value: n => cache[n] || (cache[n] = 'data:image/svg+xml,' + encodeURIComponent(doc(ART[n], ART[n].body))) },
    /* the same picture with the colours taken out: a colouring page */
    line: { value: n => 'data:image/svg+xml,' + encodeURIComponent(doc(ART[n], ART[n].body.replace(new RegExp(`(fill|stroke)="(?!${INK}|none)#[0-9a-f]{3,6}"`, 'gi'), '$1="#ffffff"'))) },
    img: { value: n => { const k = 'i:' + n; if (!cache[k]) { cache[k] = new Image(); cache[k].src = /\./.test(n) ? n : ART.url(n); } return cache[k]; } },
  });
})();

/* Matt himself: his cartoon picture, cut into head, body and legs so he can walk, nod and wear things. */
function mattHTML(outfit = {}, cls = '') {
  const w = n => n ? `<img class="wear" src="${ART.url(n)}" alt="">` : '';
  return `<div class="matt ${cls}">${w(outfit.cape)}<i class="leg l"></i><i class="leg r"></i><i class="body"></i><div class="head"><i></i>${w(outfit.face)}${w(outfit.hat)}</div></div>`;
}
