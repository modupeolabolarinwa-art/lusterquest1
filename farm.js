// The 250-year farm: drag through ten generations of oil palms.
const FARM_TEXT = [
  [0, 'This year. How many gallons can we sell? There are workers to pay, rent due and diesel to buy.'],
  [20, 'The first trees are nearly spent. Who will replant, and will the soil still give?'],
  [50, 'The founder has handed over. What is written down for those who lead now?'],
  [90, 'The farm now presses its own oil and trains its own people. Is the river still clean?'],
  [140, 'A town has grown beside it. Do the families nearby share in what the land earns?'],
  [200, 'Nobody alive remembers the first harvest. The way the business is run has outlived every leader.'],
  [250, 'Ten generations of trees. A business your great-grandchildren’s great-grandchildren can thank you for.']
];
function Farm(box, n) {
  box.innerHTML = `<svg viewBox="0 0 1400 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label="An oil palm farm that grows into a town over 250 years"></svg>
  <div class="farmCtl"><output id="yr${n}" for="farm${n}"></output><input id="farm${n}" type="range" min="0" max="250" step="1" value="40" aria-label="Years from now"><p></p></div>`;
  const svg = box.querySelector('svg'), inp = box.querySelector('input'), out = box.querySelector('output'), p = box.querySelector('p');
  const palm = (x, y, s, age, c) => {
    const h = s * (28 + 122 * Math.min(1, age / 20)), top = y - h, lean = s * 10 * Math.sin(x), r = s * (30 + 44 * Math.min(1, age / 8)); let o = `<path d="M${x} ${y}Q${x} ${y - h / 2} ${x + lean} ${top}" stroke="${c[0]}" stroke-width="${s * 11}" fill="none"/>`;
    for (let i = 0; i < 11; i++) { const a = Math.PI * (1.08 - i * .116) , ex = x + lean + Math.cos(a) * r * 1.25, ey = top - Math.sin(a) * r * .75 + r * .5, mx = x + lean + Math.cos(a) * r * .75, my = top - Math.sin(a) * r - r * .22; o += `<path d="M${x + lean} ${top}Q${mx} ${my} ${ex} ${ey}Q${mx} ${my + r * .3} ${x + lean} ${top}" fill="${c[1 + i % 2]}"/>`; }
    return o + (age > 4 ? `<circle cx="${x + lean - 5 * s}" cy="${top + 7 * s}" r="${7 * s}" fill="#c4512c"/><circle cx="${x + lean + 6 * s}" cy="${top + 8 * s}" r="${6 * s}" fill="#9c3a1f"/>` : '');
  };
  const house = (x, y, w, h, c, roof) => `<path d="M${x} ${y}V${y - h}H${x + w}V${y}Z" fill="${c}"/><path d="M${x + w * .62} ${y - h}H${x + w}V${y}H${x + w * .62}Z" fill="#0002"/><path d="M${x - 8} ${y - h}L${x + w * .3} ${y - h - w * .3}H${x + w * .7}L${x + w + 8} ${y - h}Z" fill="${roof}"/><path d="M${x + w * .2} ${y}v${-h * .5}h${w * .18}v${h * .5}z" fill="#3b2a20"/>`;
  function draw() {
    const y = +inp.value, age = y === 250 ? 24 : y % 25, gen = Math.min(10, Math.floor(y / 25) + 1);
    let o = `<defs><linearGradient id="sky${n}" x2="0" y2="1"><stop stop-color="#ede8de"/><stop offset=".62" stop-color="#e6c892"/><stop offset="1" stop-color="#d99b62"/></linearGradient></defs><rect width="1400" height="560" fill="url(#sky${n})"/><circle cx="${240 + y * 3.6}" cy="${250 - Math.sin(y / 250 * Math.PI) * 130}" r="58" fill="#fff6e0"/>
    <path d="M0 330Q240 250 520 312T1020 290T1400 316V560H0Z" fill="#7f9c86"/><path d="M0 372Q340 320 720 366T1400 350V560H0Z" fill="#4c7d6d"/>`;
    if (y >= 140) for (let i = 0; i < 9; i++) if (y >= 140 + i * 9) o += house(905 + i * 50, 372 - (i % 3) * 5, 38, 24 + (i * 7) % 26, ['#ede8de', '#b99a61', '#dccdb0'][i % 3], ['#a3512f', '#356b68', '#7c3c24'][i % 3]);
    for (let i = 0; i < 15; i++) o += palm(20 + i * 98, 408, .5, age + 3, ['#54614f', '#356b68', '#2b5a57']);
    o += '<path d="M0 408Q420 376 860 414T1400 402V560H0Z" fill="#2c6655"/><path d="M1400 424C1180 420 1090 470 860 486S560 530 470 560H760C860 520 1010 520 1130 498S1290 462 1400 458Z" fill="#8fc7c0"/><path d="M1400 434C1220 432 1120 482 940 500" stroke="#d6efe9" stroke-width="3" fill="none"/>';
    o += house(120, 476, 92, 46, '#ede8de', '#a3512f'); if (y >= 60) o += house(238, 480, 170, 74, '#b99a61', '#7c3c24') + '<path d="M370 384v-46h18v46z" fill="#7c3c24"/>'; if (y >= 95) o += house(440, 474, 130, 54, '#dccdb0', '#356b68');
    for (let i = 0; i < 7; i++) o += palm(690 + i * 112 + (i % 2) * 20, 474 - i * 8, .86, age + 1, ['#5b4634', '#1c7a57', '#125640']);
    o += '<path d="M0 500Q240 472 470 512T640 560H0Z" fill="#174a3a"/>'; for (const [x, yy, s] of [[52, 548, 1.5], [1230, 560, 1.75], [1376, 552, 1.35]]) o += palm(x, yy, s, age, ['#3b2a20', '#0f5a3f', '#0a3f2d']);
    svg.innerHTML = o; out.textContent = y ? 'Year ' + y : 'Today'; p.textContent = [...FARM_TEXT].reverse().find(e => y >= e[0])[1]; inp.setAttribute('aria-valuetext', `Year ${y}, palm generation ${gen}`);
  }
  inp.addEventListener('input', draw); draw();
}
