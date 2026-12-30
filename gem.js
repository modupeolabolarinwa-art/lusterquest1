// The stone. t = 0 is rough rock, t = 1 is a cut emerald with the outline of the LusterQuest diamond.
function Gem(canvas, start = 0) {
  const N = 9, levels = [1, .8, .44, .03, -.03, -.44, -.8, -1], P = [], F = [];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  levels.forEach((y, r) => { for (let i = 0; i < N; i++) {
    const a = (i + (r % 2) / 2) / N * Math.PI * 2, rad = (1 - Math.abs(y)) * (Math.abs(y) > .5 ? 1.25 : 1.1);
    const cut = [Math.cos(a) * rad, y, Math.sin(a) * rad];
    const phi = (r % 7 ? (r + .5) / 8 : r ? .97 : .03) * Math.PI, k = r % 7 ? .62 + rnd() * .36 : .8;
    P.push({ cut, rough: [Math.sin(phi) * Math.cos(a) * k * 1.08, Math.cos(phi) * k * .82, Math.sin(phi) * Math.sin(a) * k * .9], lag: r % 7 ? rnd() * .5 : .2 });
  } });
  for (let r = 0; r < 7; r++) for (let i = 0; i < N; i++) { const a = r * N + i, b = r * N + (i + 1) % N, c = a + N, d = b + N; r % 2 ? F.push([a, b, d], [a, d, c]) : F.push([a, b, c], [b, d, c]); }
  F.push(Array.from({ length: N }, (_, i) => N - 1 - i), Array.from({ length: N }, (_, i) => 7 * N + i));
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, ctx = canvas.getContext('2d');
  let t = start, goal = start, rot = .5, px = 0, py = 0, on = true, raf = 0;
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), ease = x => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x));
  const ramp = (stops, v) => { const x = Math.max(0, Math.min(.999, v)) * (stops.length - 1), i = Math.floor(x); return mix(stops[i], stops[i + 1], x - i); };
  const ROCK = [[25, 26, 25], [66, 62, 55], [118, 108, 92], [172, 158, 134]], EMERALD = [[3, 34, 26], [11, 84, 60], [36, 175, 121], [112, 226, 180], [240, 255, 248]];
  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!w || !h) return;
    if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    const s = Math.min(w, h) * .43, cy = h / 2, tilt = -.16 + py * .3, ry = rot + px * .7;
    const cr = Math.cos(ry), sr = Math.sin(ry), ct = Math.cos(tilt), st = Math.sin(tilt);
    const V = P.map(p => { const k = ease((t * 1.5 - p.lag)), [x, y, z] = mix(p.rough, p.cut, k), X = x * cr + z * sr, Z = -x * sr + z * cr; return [X, y * ct - Z * st, y * st + Z * ct]; });
    ctx.fillStyle = '#0004'; ctx.beginPath(); ctx.ellipse(w / 2, cy + s * 1.02, s * .55, s * .06, 0, 0, 7); ctx.fill();
    const faces = F.map(f => {
      const [a, b, c] = [V[f[0]], V[f[1]], V[f[2]]], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map(q => q / l);
      const m = f.reduce((q, i) => q.map((e, j) => e + V[i][j] / f.length), [0, 0, 0]); if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) n = n.map(q => -q);
      return { f, n, z: m[2] };
    }).filter(q => q.n[2] > -.02 || t < .9).sort((a, b) => a.z - b.z);
    const col = ease(t * 1.35 - .3);
    for (const { f, n } of faces) {
      const lit = (n[0] * -.45 + n[1] * .65 + n[2] * .6) * .5 + .42, flash = .5 + .5 * Math.sin(n[0] * 9 + n[1] * 7 + ry * 5), v = lit * (1 - .6 * col) + flash * .62 * col;
      const c = mix(ramp(ROCK, lit), ramp(EMERALD, v), col).map(Math.round);
      ctx.beginPath(); f.forEach((i, k) => ctx[k ? 'lineTo' : 'moveTo'](w / 2 + V[i][0] * s, cy - V[i][1] * s)); ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle = `rgb(${c})`; ctx.lineWidth = 1; ctx.fill(); ctx.stroke();
      if (col > .2) { ctx.strokeStyle = `rgba(222,255,240,${.32 * col})`; ctx.lineWidth = .7; ctx.stroke(); }
    }
  }
  function loop() { raf = 0; const before = t; t += (goal - t) * .12; if (Math.abs(goal - t) < .001) t = goal; if (!still) rot += .0032 + t * .0016; draw(); if (on && (!still || t !== before)) raf = requestAnimationFrame(loop); }
  const wake = () => { if (!raf && on) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(e => { on = e[0].isIntersecting; wake(); }).observe(canvas);
  new ResizeObserver(() => { draw(); wake(); }).observe(canvas);
  canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5; wake(); });
  return { set(v) { goal = v; wake(); } };
}
