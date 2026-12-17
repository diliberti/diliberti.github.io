// Local SVG artwork for the four Snark cameos. Loaded only on a selected visit.
// Each scene uses 240 × 180 drawing units. Teaching extends to the picture.
// In a pose h, r counts seconds on stage, d runs from 0 to 1 during a dive,
// and x and y locate the pointer. The drawing never reads or changes the page.
const pi = Math.PI,
  mix = (x, y, v) => x + (y - x) * v;
const lim = (v, l = 0, h = 1) => Math.max(l, Math.min(v, h));
const ease = (t) => t * t * (3 - 2 * t);
function keys(t, ...frames) {
  if (t <= frames[0]) return frames[1];
  for (let i = 2; i < frames.length; i += 2)
    if (t <= frames[i])
      return frames[i - 1] + (frames[i + 1] - frames[i - 1]) * ease((t - frames[i - 2]) / (frames[i] - frames[i - 2]));
  return frames.at(-1);
}
function blink(t, ...times) {
  return Math.min(...times.map((x) => keys(t, x - 0.09, 1, x - 0.008, 0.065, x + 0.043, 0.055, x + 0.145, 1)));
}
const fr = (t, a, b) => lim((t - a) / (b - a)),
  round = (n) => +n.toFixed(3);
const group = (txt, attr) => '<g ' + attr + '>' + txt + '</g>';
const move = (txt, x = 0, y = 0, ang = 0, sx = 1, sy = sx) =>
  group(
    txt,
    'transform="translate(' +
      round(x) +
      ' ' +
      round(y) +
      ') rotate(' +
      round(ang) +
      ') scale(' +
      round(sx) +
      ' ' +
      round(sy) +
      ')"'
  );
const fade = (txt, v) => (v > 0.996 ? txt : v <= 0 ? '' : group(txt, 'opacity="' + round(v) + '"'));
const path = (d, c = 'none', s = '', w = 1) =>
  '<path d="' + d + '" fill="' + c + '"' + (s ? ' stroke="' + s + '" stroke-width="' + w + '"' : '') + '/>';
const line = (d, s, w = 2) => path(d, 'none', s, w);
const ell = (x, y, r, s, c, ink = '', w = 1) =>
  '<ellipse cx="' +
  x +
  '" cy="' +
  y +
  '" rx="' +
  Math.max(0, r) +
  '" ry="' +
  Math.max(0, s) +
  '" fill="' +
  c +
  '"' +
  (ink ? ' stroke="' + ink + '" stroke-width="' + w + '"' : '') +
  '/>';
const circ = (x, y, r, c, s = '', w = 1) => ell(x, y, r, r, c, s, w);
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const fur = '#182748',
  black = '#0c1128',
  gold = '#e7af45',
  paper = '#fff6df',
  copper = '#a7552e';
function palette(dark) {
  return {
    dark,
    skin: dark ? '#273656' : fur,
    edge: dark ? '#40506b' : fur,
    tuft: dark ? '#435476' : fur,
    eye: dark ? '#ffe098' : '#fff9e6',
    base: dark ? '#1c1815' : '#f7eedb',
    dot: dark ? '#eeddb7' : '#4a3129',
    rod: dark ? '#dca765' : '#8c4a2d',
    wire: dark ? '#ded2ba' : '#514036',
    crease: '#6e3526',
  };
}
function paw(c, x, y, ang = 0, size = 1) {
  return move(
    ell(0, 0, 9.3, 7.5, c.skin, c.edge, 1.3) +
      line('M-3.1 3.2l.6 3.2M2 3.2l.2 3.4', black, 1.48) +
      line('M-5 -3Q-3 -5 0 -5', '#425275', 1.45),
    x,
    y,
    ang,
    size
  );
}
function eye(c, x, y, px, py, wide, blinks, r = 12.4) {
  let mag = Math.max(1, Math.sqrt(px * px + py * py));
  const u = (px / mag) * 6,
    v = (py / mag) * 5;
  let eye = circ(0, 0, r, c.eye) + circ(u, v, 5.55, black) + circ(u + 1.6, v - 1.7, 1.22, '#fff');
  return move(eye, x, y, 0, wide, wide * blinks);
}
function face(
  c,
  {
    x = 0,
    y = 0,
    turn = 0,
    sx = 1,
    sy = 1,
    px = 0.8,
    py = 0,
    b = 1,
    w = 1,
    bend = 0,
    tuft = true,
    mouth = '',
    extra = '',
    shade = 1,
  } = {}
) {
  const silhouette =
    'M-48.5 0Q-48 -5 -44 -8L-49 -7Q-44 -17 -34 -22L-41 -22Q-36 -27 -28 -30L-39 -30Q-30 -38 -17 -38L-24 -43L-14 -41Q-20 -48 -28 -50Q-14 -51 -5 -45Q-9 -53 -17 -59Q-4 -57 5 -43L17 -46L12 -40Q25 -41 37 -34L28 -33Q39 -30 44 -22L37 -23Q47 -16 49 -9L45 -10Q49 -7 49 0Z';
  let sprout = move(
    path(
      'M-2 2C-.7 -22 14 -35 25 -31C36 -28 37 -17 29 -15C24 -13 20 -16 22 -21C23 -23 26 -23 26 -21C24 -17 27 -17 29 -19C34 -23 28 -31 21 -29C8 -26 4 -14 2 2Z',
      c.tuft
    ),
    5,
    -42,
    bend
  );
  let coat =
    path(silhouette, c.skin, c.edge, 1.3) +
    path('M-34 -25Q-26 -34 -13 -33L-20 -30Q-28 -29 -34 -25M-12 -51L-3 -46L-6 -46Z', '#31436a');
  const optic = eye(c, -14 + px * 2, -16.7 + py * 1.25, px, py, w, b) + eye(c, 14 + px * 2, -16.7 + py * 1.25, px, py, w, b);
  return move(fade((tuft ? sprout : '') + coat, shade) + optic + mouth + extra, x, y, turn, sx, sy);
}
// All drawing coordinates are relative to the hiding place, never to the viewport.

const ready = { research: 5.52, about: 5.34, teaching: 8.6 };
const duration = (id) => ({ about: 13.34, research: 11.6, teaching: 16.4 })[id] || 8.6;
const ramp = (t, a, b) => ease(fr(t, a, b));
function above(txt, id, y = 143) {
  return (
    '<defs><clipPath id="' +
    id +
    '"><rect x="-300" y="-300" width="800" height="' +
    (300 + y) +
    '"/></clipPath></defs>' +
    group(txt, 'clip-path="url(#' + id + ')"')
  );
}
function grip(c, x, y, angle, size, p) {
  if (p < 0.001) return '';
  // The paw rolls over the rim from behind. Only the fingertips go below it.
  const touch = keys(p, 0, 0, 0.54, 1, 0.78, 1.08, 1, 1);
  return move(
    paw(c, 0, 0, 0, size),
    x + (1 - touch) * angle * 0.45,
    y - (1 - touch) * 5,
    angle * (2 - touch),
    Math.sqrt(p),
    p
  );
}
function crease(c, mid, y, w, p) {
  if (p <= 0) return '';
  const col = c.dark ? '#f9dfad' : '#724736';
  return move(
    fade(path('M-100 0 Q0 -5 100 0 Q0 5 -100 0Z', col), 0.46) + fade(ell(0, 3, 84, 2, col), 0.12),
    mid,
    y,
    0,
    (w * p) / 200,
    Math.sqrt(p)
  );
}
function retreat(d, lag = 0) {
  const u = fr(d, lag, 1);
  return {
    sink: keys(u, 0, 0, 0.13, -2, 0.79, 91, 1, 92),
    hold: 1 - ramp(u, 0.46, 0.95),
    flinch: keys(u, 0, 0, 0.17, 1, 0.48, 0.07, 0.63, 0),
    curl: keys(u, 0, 0, 0.18, -9, 0.58, 22, 0.86, -4, 1, 0),
    clear: 1 - ramp(u, 0.66, 1),
  };
}

// Home — the lookout.
function home(c, h) {
  const r = h.r,
    d = retreat(h.d);
  const rise = keys(r, 0, 85, 1.22, 85, 2.52, 57, 3, 56, 3.8, 66, 4.2, 66, 5.75, 20, 6.45, 20, 7.44, 2, 8.35, 6);
  const side = keys(r, 0, -8, 2.68, -8, 3.96, 2, 5.28, 5, 6.61, 4, 8, -2, 8.6, 0);
  const gaze = mix(
    keys(r, 0, 0.8, 5.75, 0.87, 6.12, -0.9, 6.74, -0.87, 7.15, 0.85, 8.6, 0.89),
    lim((h.x - 120) / 60, -1, 1),
    d.flinch
  );
  const eyes = mix(
    keys(r, 0, -0.85, 5.15, -0.76, 6.11, -0.33, 6.9, -0.35, 7.92, 0.28),
    lim((h.y - 125) / 34, -1, 1),
    d.flinch
  );
  const curl = keys(r, 0, 12, 2.23, -11, 2.68, 6, 3, -4, 3.73, 15, 4.17, 10, 5.49, -8, 6.38, 4, 7.21, -11, 7.91, 4, 8.6, 0);
  const body = face(c, {
    x: 120 + side,
    y: 145 + rise + d.sink,
    turn: gaze * 2,
    px: gaze,
    py: eyes,
    b: blink(r, 6.83),
    bend: curl + d.curl,
    w: 1.04 + 0.06 * d.flinch,
    shade: c.dark ? 0.28 : 1,
  });
  const hold = ramp(r, 2.8, 3.8);
  const paws =
    grip(c, 87, 144, -8, 1, ramp(r, 0.02, 1.36) * d.hold) +
    grip(c, 153, 144 + Math.sin(hold * pi), 6, 0.96, hold * retreat(h.d, 0.13).hold);
  return above(body, 'lookout') + fade(paws, c.dark ? 0.63 : 1);
}

// Research — the fish is one of the dots in the heading.
// The line threads through the guides. They and the reel move with the bamboo.
const rad = pi / 180;
const xy = (x, y) => round(x) + ' ' + round(y);
const point = (p) => xy(p.x, p.y);
const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
const axis = (a, l = 1) => ({ x: l * Math.cos(a * rad), y: l * Math.sin(a * rad) });
const strand = (a, b, color, width) => line('M' + point(a) + 'L' + point(b), color, width);
const interpolate = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) });
function fishingRod(c, hand, bow, lift, spin) {
  // Integrate equal lengths along a cane that flexes mostly in its last third.
  const N = 32,
    L = 121,
    local = [{ x: 0, y: 0 }];
  const bend = (u) => bow * (0.12 * u + 0.88 * u * u);
  for (let j = 0; j < N; j++) local.push(add(local[j], axis(bend((j + 0.5) / N), L / N)));
  const tail = local[N];
  const theta = -Math.acos(93 / Math.hypot(tail.x, tail.y)) / rad - Math.atan2(tail.y, tail.x) / rad - lift;
  const ex = axis(theta),
    ey = axis(theta + 90);
  const p = local.map((v) => ({ x: hand.x + v.x * ex.x + v.y * ey.x, y: hand.y + v.x * ex.y + v.y * ey.y }));
  function at(i, x, y) {
    return add(p[i], add(axis(theta + bend(i / N), x), axis(theta + bend(i / N) + 90, y)));
  }
  const ink = c.dark ? '#d89357' : '#743b26',
    light = c.dark ? '#ffe6ad' : '#f3bf6b',
    metal = c.dark ? '#e7b969' : '#b37b36';
  const string = c.dark ? '#d5cbb4' : '#56443a';
  const outer = p.map((q, i) => at(i, 0, 2.52 - (i * 1.52) / N));
  const inner = p.map((q, i) => at(i, 0, -2.52 + (i * 1.52) / N));
  const strip = (pts) => pts.map(point).join('L');
  let cane =
    path('M' + strip(outer) + 'L' + strip(inner.reverse()) + 'Z', ink) +
    line('M' + strip(p.map((q, i) => at(i, 0, -0.8 + (i * 0.55) / N))), light, 0.96);
  const spool = at(4, 0, 11.3);
  let leader = 'M' + point(spool),
    rings = '',
    tip;
  for (const i of [9, 17, 24, 29, 32]) {
    const radius = 2.12 - (0.72 * i) / N;
    const guide = i === N ? add(p[N], { x: 0, y: 2.1 }) : at(i, 0, 2.3 + radius);
    tip = guide;
    leader += 'L' + point(guide);
    const collar = move(
      path('M-3.1 -2.35H2.1V2.35H-3.1Z', '#863b28') + line('M-2.35 -2.42V2.42M1.3 -2.3V2.3', light, 1.05),
      p[i].x,
      p[i].y,
      theta + bend(i / N),
      1.04 - (0.37 * i) / N
    );
    rings += collar + circ(guide.x, guide.y, radius, 'none', ink, 1.38);
  }
  const handle = move(
    path('M-16 -2.7Q-16 -4 -13 -4H15V4H-13Q-16 4 -16 2.7Z', '#c47a3e', ink, 1.7) +
      line('M-13 -2.2H14', light, 1.35) +
      line('M-14 -4.4V4.4M11 -4.4V4.4', '#562c26', 3.2) +
      line('M-15 -4V4M12 -4V4M15 -3V3', gold, 1.65) +
      line('M13 0V10H18', ink, 3.8),
    hand.x,
    hand.y,
    theta
  );
  const spokes = many(6, (i) => move(circ(0, -5.7, 1.4, '#714530'), 0, 0, i * 60));
  const reel =
    circ(0, 0, 10.1, '#482b24', metal, 1.3) +
    circ(0, 0, 8.35, '#c68641', light, 1.15) +
    move(
      spokes +
        circ(0, 0, 3.8, '#513023', '#925328', 0.8) +
        line('M0 0L6 -3', paper, 2.1) +
        circ(6.7, -3.3, 2.35, '#663322', light, 1.1) +
        circ(0, 0, 1.68, gold),
      0,
      0,
      spin
    ) +
    line('M-8.8 -1Q-8 -7 -2 -8.7', '#ffe5a0', 1.25);
  return { tip, theta, art: line(leader, string, 1.1) + cane + rings + handle + move(reel, spool.x, spool.y) };
}
function cork(c, p, angle) {
  const outline = c.dark ? '#f4cc91' : '#63332a',
    red = c.dark ? '#f57650' : '#d85239';
  const wood = line('M0 -12V10', outline, 2.2) + line('M0 -12V-9', red, 2.9);
  const bulb = path('M0 -7.5C9.4 -7.5 9.2 4.8 0 9.5C-9.2 4.8 -9.4 -7.5 0 -7.5Z', paper, outline, 1.45);
  const cap = path('M-6.15 .5C-7 -9.9 7 -9.9 6.15 .5Q0 3 -6.15 .5Z', red);
  return move(
    wood + bulb + cap + line('M-6 .5Q0 3 6 .5', outline, 1.15) + line('M-3.7 -2Q-3.2 -4.3 -.8 -5', '#fffced', 1.7),
    p.x,
    p.y,
    angle
  );
}
function ripple(c, x, power, t) {
  if (t <= 0 || t >= 1) return '';
  const w = (6 + 20 * Math.sqrt(t)) * power;
  return fade(
    ell(x, 143, w, 1.5 + 2.6 * t, 'none', c.dark ? '#a1c9ca' : '#528f91', 1.45),
    0.72 * Math.sin(pi * Math.sqrt(t))
  );
}
function research(c, h) {
  const r = h.r,
    d = retreat(h.d),
    reel = retreat(h.d, 0.07);
  const safe = 1 - ramp(h.d, 0, 0.49);
  const hide = keys(r,
    0, 86, 1.05, 86, 2.28, 56, 3.07, 63, 4.52, 20, 5.08, 21, 5.95, 6, 6.42, 3, 7.36, 0, 9.23, 1, 9.63, 9,
    10.05, 1, 10.5, 4, 11.6, 2
  );
  const up = keys(r, 0, 73.6, 1.32, 45, 2.07, 52, 3.8, 14, 4.58, 18, 5.38, 0, 5.76, 3, 6.19, 0);
  const bite = keys(r, 0, 0, 5.68, 0, 5.93, 0.7, 6.12, 0, 6.32, 0.93, 6.5, 0.4, 6.81, 1);
  const caught = keys(r,
    0, 0, 6.8, 0, 7.28, 1.07, 7.56, 0.91, 7.98, 1, 8.67, 0.97, 9.07, 0.75, 9.64, 0.54, 10.36, -0.045,
    10.67, 0.045, 10.99, -0.01, 11.4, 0
  );
  const flex = keys(r,
    0, 88, 1.3, 82, 2.15, 87, 3.9, 82, 4.6, 86, 5.47, 82, 5.72, 82, 5.94, 95, 6.12, 83, 6.36, 100,
    6.54, 92, 6.81, 106, 7.07, 91, 7.33, 58, 7.62, 74, 7.98, 64, 8.3, 70, 8.7, 67, 9.03, 76, 9.25, 57,
    9.54, 75, 9.88, 72, 10.36, 89, 10.77, 78.5, 11.16, 83.5, 11.6, 82
  );
  const lift = caught * 14 - 4 * (1 - ramp(r, 0.1, 4.1)) - h.d * 13;
  const hand = { x: 95 - 5 * caught - 9 * h.d, y: 130 + up - 10 * caught + reel.sink * 1.22 };
  const rod = fishingRod(c, hand, flex, lift, keys(r, 0, 0, 6.48, 0, 7.47, 222, 8.97, 294, 10.47, 360));
  // The line is free to swing. While loaded the dot hangs from its end.
  const pend = keys(r,
    0, 0, 6.8, 0, 7.2, 21, 7.72, -17, 8.18, 13, 8.62, -9, 9.02, 6.5, 9.37, -11, 9.72, 9.4, 10.21, -4,
    10.53, 1.5, 11.1, 0
  );
  const release = 9.0,
    land = 9.6;
  const gripLine = keys(r, 0, 0, 6.81, 0, 7.18, 1, 9.68, 1, 10.32, 0);
  const angle = pend * safe;
  const length = mix(Math.max(31, 143 - rod.tip.y), 56.4, gripLine);
  const hook = add(rod.tip, axis(90 - angle, length));
  const float = add(hook, axis(-90 - angle, 17.4 + 6.6 * gripLine - 5 * bite * (1 - ramp(r, 6.81, 7.14))));
  const drift = keys(r, 0, 0, 3.4, 0, 5.12, -4, 5.68, 0, 6.16, -2, 6.81, 0, 9.05, 0, 9.35, 5, 9.88, -1, 10.6, 1.4, 11.6, 0);
  const guide = interpolate(rod.tip, hook, 0.57);
  const thread = line('M' + point(rod.tip) + 'Q' + xy(guide.x + drift, guide.y) + ' ' + point(hook), c.wire, 1.48);
  const barb = move(
    line('M0 -5.3V-.4C0 4 -5.9 4.3 -5.7 -.35L-4.25 .7', c.wire, 1.52) + circ(0, -4, 1.36, c.rod),
    hook.x,
    hook.y,
    -angle
  );
  const cast = rod.art + thread + cork(c, float, -angle + drift * 0.85) + fade(barb, ramp(143 - hook.y, 0, 11));
  const jump = fr(r, release, land);
  const landing = { x: 188, y: 143 };
  // Position and downward velocity of the hook as its swing breaks free at 9 s.
  const drop = r < release ? hook : { x: mix(177.17, 188, jump), y: 101.85 + 11.1 * jump + 30.05 * jump * jump };
  const dot = interpolate(landing, drop, safe);
  const biteUp = ramp(r, 6.91, 7.2) * (1 - ramp(r, 9.47, 9.62)) * safe;
  const hooked = fade(circ(dot.x, dot.y, 2.2 + 3.45 * biteUp, c.dot), biteUp);
  const glance = ramp(r, 6.95, 7.42) * (1 - ramp(r, 9.12, 9.62));
  const px = mix(0.93 - 0.14 * glance, lim((h.x - 59) / 48, -1, 1), d.flinch);
  const py = mix(
    0.12 - 0.79 * glance - 0.27 * ramp(r, 5.8, 6.3) * (1 - ramp(r, 6.92, 7.05)),
    lim((h.y - 120) / 36, -1, 1),
    d.flinch
  );
  const faceY = 143 + hide + d.sink;
  const snark = face(c, {
    x: 56 - 4 * caught,
    y: faceY,
    turn: -4.4 * caught,
    px,
    py,
    b: blink(r, 5.21, 6.76, 9.63),
    bend:
      -10 * caught +
      d.curl +
      keys(r, 0, 0, 6.76, 0, 7.22, 17, 7.62, -13, 7.92, 5, 8.19, 0, 9.3, 0, 9.62, 23, 9.94, -8, 10.24, 2, 10.64, 0),
    w: 1 + 0.076 * glance + 0.06 * d.flinch,
  });
  const arm = fade(strand({ x: 83 - 4 * caught, y: 139 + hide + d.sink }, hand, c.skin, 10.5), ramp(r, 3.2, 4.9));
  const paws = grip(c, 31, 143, -8, 0.97, ramp(r, 2.59, 3.71) * d.hold);
  const splash = fr(r, land - 0.018, land + 0.57);
  const rings =
    ripple(c, 188, 0.72, fr(r, 5.87, 6.62)) +
    ripple(c, 188, 0.85, fr(r, 6.34, 7.03)) +
    ripple(c, 188, 1, fr(r, 6.94, 7.79)) +
    ripple(c, 188, 1.04, fr(r, land, 10.42)) +
    ripple(c, 188, 0.73, fr(r, land + 0.16, 10.51));
  const splashlets = fade(
    many(4, (i) => {
      const side = i % 2 ? 1 : -1,
        H = i < 2 ? 11 : 17;
      return move(
        ell(0, 0, 1.65, 2.8, c.dark ? '#acd6dc' : '#55939c'),
        188 + side * (4 + (i < 2 ? 22 : 9) * splash),
        142 - 4 * splash * (1 - splash) * H,
        side * 27
      );
    }),
    Math.sin(pi * splash)
  );
  return (
    fade(circ(188, 143, 4.35, c.base), biteUp) +
    fade(rings, safe) +
    above(snark + arm + cast + paw(c, hand.x, hand.y, rod.theta + 29, 1.06), 'fishing', 143.5) +
    paws +
    hooked +
    fade(splashlets, safe)
  );
}

// Teaching — the smallest pupil runs into the trees.
// The horizontal route is measured from the real edge of the animated picture.
// factor converts pixels of the 320 × 480 original into local drawing units.
const arrival = (g) => {
  const leap = g.edge - Math.min(47, (g.edge - 200) * 0.36);
  const land = 200 + Math.min(33, (leap - 200) * 0.44);
  const run = Math.max(0, leap - land);
  const takeoff = 10.77 + 0.52 + Math.min(1.38, run * 0.00415);
  const x = g.edge + 43 * g.factor,
    y = g.floor - 56 * g.factor;
  const touchdown = takeoff + 0.88 + Math.min(0.2, Math.max(0, 145 - y) * 0.00154);
  return { leap, land, run, x, y, takeoff, touchdown, gone: touchdown + 1.93 };
};
function runPosition(r, g) {
  const a = arrival(g),
    { takeoff, touchdown, land, leap } = a;
  const pull = fr(r, 10.06, 10.73),
    step = fr(r, 10.77, takeoff),
    jump = fr(r, takeoff, touchdown);
  const n = Math.max(2, Math.round(a.run / 47)),
    stride = step * n;
  const foot = stride % 1,
    flight = (u) => 4 * u * (1 - u);
  const lope = Math.min(11, 5 + a.run * 0.028) * flight(foot);
  const higher = 42 + Math.min(14, (a.x - leap) * 0.09);
  const arc = flight(pull) * 32 + lope + higher * flight(jump);
  const x = 200 + keys(r, 9.52, 0, 9.96, -3, 10.16, 0) + (land - 200) * pull + a.run * step + (a.x - leap) * jump;
  const floor = mix(145, a.y, jump);
  const depth = ramp(jump, 0.28, 1);
  const scale = 0.46 * mix(1, lim(0.5 + 0.13 * g.perspective, 0.61, 0.855), depth);
  const standing = ramp(r, 10.025, 10.32);
  const sink = ramp(r, touchdown - 0.17, touchdown + 0.17);
  const duck = keys(r, touchdown + 0.8, 0, touchdown + 1.13, -5, touchdown + 1.22, -5, touchdown + 1.88, 125);
  const tuck = keys(r, 9.65, 0, 10.01, 6, 10.19, 0, 10.65, 0, 10.75, 3, 10.88, 0);
  const settle = keys(r, touchdown - 0.17, 0, touchdown + 0.13, 23, touchdown + 0.39, -11, touchdown + 0.63, -5);
  const head = floor - arc + mix(0.38, -12.5, standing) + tuck + 12.5 * sink + (settle + duck) * scale;
  return {
    ...a,
    x,
    y: head - 16 * scale,
    head,
    floor,
    scale,
    pull,
    step,
    stride,
    foot,
    jump,
    arc,
    standing,
    depth,
    sink,
    duck,
  };
}
function rustle(r, g, a) {
  // A few of the blue leaves on the near bough spring back after his curl.
  const t = r - a.touchdown;
  if (t < -0.08 || t > 2.66) return '';
  const foliage = many(6, (i) => {
    const side = i % 2 ? -1 : 1;
    const q = fr(t - i * 0.021, -0.08, 0.67),
      last = fr(t - i * 0.024, 1.48, 2.52);
    const sway = 4 * q * (1 - q) + 4 * last * (1 - last);
    const tilt = side * (24 + 13 * (i % 3) + 22 * sway);
    const stem =
      path('M0 0Q-5.8 -4 0 -11Q4.6 -6.5 0 0', i % 3 === 0 ? '#4981a2' : '#285774') + line('M0 -1V-6', '#77a9bd', 0.72);
    return fade(
      move(stem, side * (3 + i * 1.94 + 4.25 * sway), i * 0.7 - 4 * sway, tilt, 0.75 + 0.07 * (i % 3)),
      sway * 0.93
    );
  });
  return move(foliage, a.x, a.y + 3, 0, lim(g.factor, 0.8, 1.63));
}
function tiny(c, h, g, p, d) {
  const r = h.r,
    { x, scale, standing, jump, touchdown: down, step, foot, stride, pull, depth } = p;
  const a = arrival(g);
  if (r >= p.gone) return fade(rustle(r, g, a), d.clear);
  const rhythm = Math.sin(stride * pi),
    lift = Math.sin(foot * pi);
  const inFlight = Math.sin(jump * pi),
    climb = Math.sin(pull * pi);
  const extend = standing * (1 - p.sink);
  const swing = rhythm * 0.9 + inFlight + climb;
  const forward = keys(r,
    8.52, -0.91, 8.94, 0.97, 9.26, 0.98, 9.48, -0.77, 9.77, 0.98, down - 0.15, 0.98, down + 0.18, 0.63,
    down + 0.39, -0.98, down + 1.34, -0.99
  );
  const overhead = keys(r,
    8.55, 0.15, 9.02, -0.59, 9.26, -0.59, 9.44, -0.14, 9.84, -0.38, 10.55, 0.19, p.takeoff - 0.18, -0.34,
    p.takeoff + 0.15, -0.72, down - 0.17, 0.67, down + 0.32, -0.06, down + 1.32, -0.16
  );
  const px = mix(forward, lim((h.x - x) / 50, -1, 1), d.flinch);
  const py = mix(overhead, lim((h.y - p.y) / 45, -1, 1), d.flinch);
  const tilt = keys(r,
    8.54, 0, 9.15, -7, 9.53, 1, 9.96, 9, 10.28, -7, 10.65, 7, 10.85, 5, p.takeoff, 8,
    p.takeoff + 0.25, -14, down - 0.14, 14, down + 0.17, -3, down + 0.51, -4, down + 0.83, 1
  );
  const spring = keys(r,
    8.67, 0, 9.11, -9, 9.61, 4, 9.99, 17, 10.32, -31, 10.76, 13, 10.98, -10, p.takeoff, -15,
    p.takeoff + 0.25, -41, down - 0.19, 5, down + 0.11, 32, down + 0.28, -16, down + 0.48, 8,
    down + 0.79, 0, down + 1.2, -4, down + 1.48, 19
  );
  const squash = keys(r,
    9.61, 0, 10.01, 0.16, 10.28, -0.085, 10.6, 0, 10.73, 0.11, 10.82, 0, p.takeoff - 0.07, 0.055,
    p.takeoff + 0.12, -0.07, down - 0.14, 0, down + 0.08, 0.14, down + 0.33, -0.04, down + 0.6, 0
  );
  const stretch = squash - 0.07 * lift;
  const sun = ramp(x, g.edge - 27, g.edge + 7);
  const rim = (hex, target) =>
    sun <= 0
      ? hex
      : 'rgb(' + target.map((n, i) => Math.round(mix(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16), n, sun))).join(',') + ')';
  const coat = {
    ...c,
    skin: rim(c.skin, [36, 54, 85]),
    edge: rim(c.edge, [99, 130, 154]),
    tuft: rim(c.tuft, [152, 181, 189]),
  };
  const head = face(coat, {
    px,
    py,
    turn: tilt,
    b: blink(r, 9.45, 9.98, down + 0.09, down + 0.89),
    bend: spring - 21 * lift + d.curl,
    w: 1.01 + 0.08 * d.flinch + 0.09 * depth,
    sx: 1 + stretch * 0.53,
    sy: 1 - stretch,
  });
  const light = fade(
    line('M-44 -11Q-41 -17 -34 -21M-37 -29Q-32 -36 -18 -37M12 -40Q27 -39 34 -35M35 -30Q39 -27 43 -22', '#b7ced0', 2.4),
    sun * 0.84
  );
  // The feet pass each other while the belly is up, then meet the ground.
  const legs = many(2, (k) => {
    const sign = k === 0 ? -1 : 1,
      dx = sign * (10 + (15 + 9 * sign * rhythm) * lift + 23 * inFlight + 19 * climb);
    const y = 20 - 9 * Math.max(0, -sign * swing) - 3 * lift;
    const thigh = strand({ x: sign * 12, y: 4 }, { x: dx, y }, coat.skin, 10);
    return thigh + paw(coat, dx, y, sign * 36 * swing, 0.95);
  });
  const underside = path('M-48.5 -1Q-43 7 -33 6L-36 10L-24 10Q-6 18 19 12L27 14L25 10Q43 10 49 -1L31 -9L-34 -11Z', coat.skin);
  const hands = move(
    paw(coat, -33 - 6 * swing, -0.7 - 10 * swing, -16 - 47 * swing, 0.97) +
      paw(coat, 33 + 5 * swing, -1 + 4 * rhythm - 15 * inFlight, 18 + 23 * swing, 0.97),
    0,
    0
  );
  const leap = fade(legs + underside, standing) + head + light + fade(hands, extend);
  const shadow = fade(
    ell(x, 149 - p.depth * 4, scale * (42 - 18 * lim(p.arc / 42)), 1.9, c.dot),
    0.15 * (1 - ramp(jump, 0, 0.4)) * d.hold * (1 - 0.69 * lim(p.arc / 45))
  );
  const slip = crease(c, x, 145, 54, ramp(r, 10.61, 10.99) * (1 - ramp(jump, 0.08, 0.51)) * ramp(h.d, 0.07, 0.45) * d.clear);
  const arms = move(
    grip(c, -32, 1, -10, 1, d.hold * (1 - ramp(r, 9.98, 10.18))) +
      grip(c, 32, 1, 10, 1, d.hold * (1 - ramp(r, 10.03, 10.24))),
    x,
    144,
    0,
    0.46
  );
  // If startled at the apex, fall the full distance to the hiding place.
  const lip = jump > 0.69 ? a.y + 7 * g.factor : 145.5;
  const fall = Math.max(92 * scale, lip + 92 * scale - p.head);
  const body = move(leap, x, p.head + d.sink * (d.sink < 0 ? scale : fall / 92), 0, scale);
  // The moving figure passes behind a tracing of the foreground leaves.
  const leafY = a.y + 6.6 * g.factor,
    f = g.factor;
  const mask =
    jump > 0.69
      ? 'M-100 -400H1600V' +
        leafY +
        'H' +
        (a.x + 27 * f) +
        'l' +
        xy(-12 * f, 1 * f) +
        'l' +
        xy(-4 * f, -5 * f) +
        'l' +
        xy(-4 * f, 2 * f) +
        'l' +
        xy(-2 * f, -5 * f) +
        'l' +
        xy(-4 * f, 2 * f) +
        'l' +
        xy(-4 * f, -4 * f) +
        'l' +
        xy(-4 * f, 4 * f) +
        'l' +
        xy(-6 * f, -3 * f) +
        'l' +
        xy(-9 * f, 5 * f) +
        'H-100Z'
      : 'M-100 -400H1600V145.5H-100Z';
  const boundary = '<defs><clipPath id="away">' + path(mask, 'white') + '</clipPath></defs>';
  return shadow + slip + boundary + group(body, 'clip-path="url(#away)"') + arms + fade(rustle(r, g, a), d.clear);
}
function teaching(c, h) {
  const r = h.r,
    g = h.route,
    a = arrival(g),
    depart = ramp(r, 10.18, 11);
  let result = crease(c, 119 - 32 * depart, 145, 232 - 64 * depart, ramp(r, 0, 0.92) * retreat(h.d, 0.28).clear);
  for (let i = 0; i < 3; i++) {
    const scale = [0.89, 0.59, 0.46][i],
      x = [54, 136, 200][i],
      u = r - [0.15, 2.25, 4.35][i];
    const d = retreat(h.d, Math.min(0.33, Math.abs(h.x - x) / 510));
    if (i === 2 && r > 8.48) {
      const p = runPosition(r, g);
      result += tiny(c, h, g, p, retreat(h.d, Math.min(0.33, Math.abs(h.x - p.x) / 510)));
      continue;
    }
    const hide = scale * keys(u, 0, 83, 1.15, 58, 1.59, 61, 2.67, 16, 3.54, 1, 3.87, 3);
    const notice = ramp(r, 9.69 + i * 0.24, 10.36 + i * 0.13),
      look = ramp(r, a.gone - 0.3 + i * 0.25, a.gone + 0.2 + i * 0.2);
    const watching = notice * (1 - look);
    const glance =
      i === 0
        ? 0.92
        : i === 1
          ? keys(r,
              0, -0.91, 5.87, -0.91, 6.52, 0.98, 7.88, 0.97, 8.48, -0.91, 9.59, -0.91, 9.94, 1,
              a.gone - 0.34, 1, a.gone - 0.05, -0.97
            )
          : -0.91;
    const px = mix(glance, lim((h.x - x) / 50, -1, 1), d.flinch);
    const py = mix(
      0.15 - watching * (0.19 + 0.44 * Math.sin(fr(r, a.takeoff, a.touchdown) * pi)) + 0.24 * look * (i === 0 ? 1 : -1),
      lim((h.y - 127) / 49, -1, 1),
      d.flinch
    );
    const shadow = fade(ell(x, 149, 42 * scale, 3.6 * scale, c.dot), 0.15 * ramp(u, 0.5, 2.5) * d.hold);
    const head = face(c, {
      px,
      py,
      b: blink(u, 3.16, 6.8, a.gone + 0.24 - i * 0.26 - [0.15, 2.25, 4.35][i]),
      bend: d.curl - watching * 9,
      w: 1.01 + 0.08 * d.flinch + 0.06 * watching,
      turn: look * (i ? 5 : -4) - 4 * watching,
    });
    const arms = grip(c, -32, 1, -10, 1, ramp(u, 0.23, 1.12) * d.hold) + grip(c, 32, 1, 10, 1, ramp(u, 1.42, 2.36) * d.hold);
    result +=
      shadow +
      above(move(head, x + 3 * watching, 144 + hide + scale * (d.sink - 2 * watching), 0, scale), 'pupil' + i, 145.5) +
      move(arms, x, 144, 0, scale);
  }
  return result;
}

// About — one breath, from 5.34 to 13.34 seconds, repeats seamlessly.
// Soap film. Keep the centre clear so the page shows through.
function enamel(c) {
  function stops(colors) {
    return colors
      .map(([t, hue, alpha]) => '<stop offset="' + t + '%" stop-color="' + hue + '" stop-opacity="' + alpha + '"/>')
      .join('');
  }
  const lens = [
    [0, '#96ede7', 0.015],
    [55, '#abdcf0', 0.045],
    [76, '#b3acfb', 0.13],
    [87, '#aadfe4', 0.29],
    [95, '#d7fafd', 0.55],
    [100, '#fcfff5', 0.82],
  ];
  const edge = c.dark
    ? ['#a9f5ec', '#8ac7f2', '#af98ec', '#ed82be', '#ffd987', '#83d9d4']
    : ['#267f85', '#3d9bb2', '#6169a1', '#b75288', '#d57636', '#40918a'];
  return (
    '<defs><radialGradient id="glass" cx="47%" cy="49%" r="53%">' +
    stops(lens) +
    '</radialGradient>' +
    '<linearGradient id="rim" x1="20%" y1="0%" x2="70%" y2="100%">' +
    stops(edge.map((v, i) => [i * 20, v, 1])) +
    '</linearGradient>' +
    '<linearGradient id="film" x1="60%" y1="0%" x2="30%" y2="100%">' +
    stops([
      [0, '#fef5a5', 0.35],
      [13, '#ed85c6', 0.37],
      [30, '#acc4ed', 0.2],
      [51, '#ffffff', 0],
      [77, '#82ded0', 0.16],
      [92, '#ffb578', 0.37],
      [100, '#ec77b2', 0.58],
    ]) +
    '</linearGradient></defs>'
  );
}
function globe(c, pos, rx, ry, tilt, phase = 0, glintsOnly = false) {
  if (rx < 0.06 || ry < 0.06) return '';
  const edge = 1.36 + 0.84 * lim((20 - rx) / 14);
  const a = 5 * Math.sin(phase * 3.1),
    sz = 1 + 0.1 * Math.cos(phase * 4.8);
  let glass = glintsOnly ? '' : circ(0, 0, 23.2, 'url(#glass)', 'url(#rim)', edge) + circ(0, 0, 22.64, 'url(#film)');
  const band =
    path('M-20 1C-17 19 -3 25 12 16Q-2 21 -12 12Q-19 6 -20 1Z', '#fffaf0') +
    line('M-16 12Q-9 22 3 21', '#ed8daf', 2.45) +
    line('M-8 16Q1 21 9 17', '#f8c770', 1.72) +
    line('M7 20Q16 17 20 8', '#50cabc', 2.75) +
    line('M15 14L18 10', '#f8fff8', 1.7) +
    line('M16 -13Q20 -9 21 -3', '#efd7ff', 2.6) +
    line('M-6 -20Q4 -23 12 -17', '#77d3ea', 2.45);
  const shine =
    path('M-19 -5C-18 -14 -10 -19 -5 -18L-6 -14C-12 -13 -14 -9 -16 -4Z', '#fff') +
    path('M-3 -18Q2 -19 6 -16Q1 -17 -4 -14Z', '#fff') +
    circ(-18, 1, 1.95, '#fff') +
    circ(14, 8, 1.15, '#fff');
  glass += move(band, 0, 0, a) + move(shine, 0, 0, -tilt + a * 0.7, sz, sz);
  return move(glass, pos.x, pos.y, tilt, rx / 24, ry / 24);
}
function droplets(c, pos, r, t) {
  if (t <= 0 || t >= 1) return '';
  const hues = c.dark ? ['#ffb5c8', '#a7efe8', '#ffce7e', '#b6c4ff'] : ['#ce7290', '#389d9c', '#c78c34', '#798cc1'];
  const rim = fade(
    move(
      line('M-22 -8C-16 -23 4 -29 18 -15M18 15Q1 34 -19 15', 'url(#rim)', 2.35),
      pos.x,
      pos.y,
      0,
      ((1 + t * 0.9) * r) / 24
    ),
    1 - ramp(t, 0, 0.24)
  );
  return (
    rim +
    many(11, (j) => {
      const f = lim(t * (1 + 0.1 * (j % 3))),
        phi = (360 * j) / 11 + 8 * Math.sin(13 * j);
      const p = add(pos, axis(phi, r * (0.79 + (1 - Math.pow(1 - f, 3)) * (0.63 + 0.43 * Math.cos(j * 2.7)))));
      const w = 2.28 * (0.77 + 0.19 * Math.sin(2 * j)) * (1 - f * f);
      const drop = ell(0, 0, w * (1.64 - 0.6 * f), w, hues[j % 4]) + circ(0.18, -0.34 * w, 0.4 * w, '#fff');
      return fade(move(drop, p.x, p.y + f * f * 15, phi + 48 * f), ramp(f, 0, 0.075) * (1 - ramp(f, 0.5, 1)));
    })
  );
}
function cubic(a, b, c, d, s) {
  return interpolate(
    interpolate(interpolate(a, b, s), interpolate(b, c, s), s),
    interpolate(interpolate(b, c, s), interpolate(c, d, s), s),
    s
  );
}
function wandAt(r, h) {
  const dive = retreat(h.d, 0.105);
  const flourish = keys(r,
    0, 75, 2.52, 75, 3.83, 21, 4.59, 26, 5.34, 0, 6.41, -2, 7.18, 0, 7.55, 3, 8.38, 4, 9.63, 4, 9.93, 9,
    10.15, 3, 10.78, 1, 11.85, 4, 12.41, 4, 13.34, 0
  );
  const theta = keys(r,
    0, 10, 3.87, 14, 4.64, 8, 5.34, -6, 6.51, -4, 7.18, -3, 7.46, 7, 8.44, 24, 9.55, 19, 9.92, 31,
    10.24, 15, 10.72, 7, 11.92, 16, 12.41, 16, 13.34, -6
  );
  const turn = theta + 14 * h.d;
  const hand = {
    x: 121 + keys(r, 0, 0, 5.34, 0, 6.65, 2, 7.18, 0, 8.53, -3, 9.68, -3, 10.53, 0) - 7 * h.d,
    y: 134 + flourish + dive.sink,
  };
  const ring = add(hand, add(axis(turn, 19), axis(turn - 90, 45)));
  return { hand, ring, turn, tilt: turn - 8 };
}
function soapWand(c, w) {
  const brass = c.dark ? '#ffc272' : '#bf7335',
    ink = c.dark ? '#996335' : '#603329',
    gleam = '#ffe2a0';
  const stem = 'M0 0L16.5 -24Q21.8 -31 21 -33';
  const neck = line(stem, ink, 5.4) + line(stem, brass, 3.44) + line('M13.5 -22Q19 -28 19.8 -32', gleam, 1.25);
  const enamel =
    path('M-14 -3Q-15 -4 -13 -4H19Q21 -4 21 -2V2Q21 4 19 4H-13Q-16 3 -14 -3Z', c.dark ? '#529da1' : '#215664', ink, 1.56) +
    line('M-12 -2H18', '#8ad2bf', 1.28) +
    line('M-12 -4.4V4.4M13 -4.45V4.45M18 -4.3V4.3', brass, 2.92) +
    line('M14 -4V3M19 -4V3', gleam, 1.1) +
    circ(-14.3, 0, 3.18, brass, ink, 0.96) +
    circ(-14.8, -1.1, 1.15, gleam);
  const handle = move(neck + move(enamel, 0, 0, -55), w.hand.x, w.hand.y, w.turn);
  const hoop =
    ell(0, 0, 9.35, 14, 'url(#film)', ink, 3.95) +
    ell(0, 0, 9.35, 14, 'none', brass, 2.2) +
    line('M-8 5C-10 -5 -5 -14 0 -14Q4 -14 6.5 -10', gleam, 1.34) +
    path('M-7.3 2Q-4 16 6.7 5Q0 21 -7.3 2Z', '#67c7c7') +
    line('M-5 -7Q-4 -10 0 -11', '#fff', 1.65) +
    ell(0, 14.4, 3.25, 2.7, brass, ink, 0.95) +
    circ(-0.8, 13.66, 0.97, gleam);
  return handle + move(hoop, w.ring.x, w.ring.y, w.tilt);
}
function blowingFilm(c, w, p) {
  if (p <= 0) return '';
  // Trace the membrane from one lip of the hoop to the other. The point of
  // tangency travels around the bladder as the waist closes behind it.
  const inflation = ramp(p, 0, 0.81),
    split = ramp(p, 0.39, 1);
  const a = 7.08 + 16.42 * inflation,
    b = 12.4 + 11.1 * inflation;
  const centre = 43 * ramp(p, 0.02, 1);
  const theta = 89.7 * rad * ramp(p, 0.21, 1);
  const u = Math.max(0.01, centre - a * Math.sin(theta)),
    v = b * Math.cos(theta);
  const wx = u * 0.46,
    wy = 12.4 * Math.pow(1 - split, 1.31);
  const tx = Math.min(u * 0.29, 4.1) * Math.cos(theta),
    ty = Math.min(5.1, Math.max(0, v - wy) * 0.8) * Math.sin(theta);
  const arc = ' A' + xy(a, b) + ' 0 0 1 ';
  const film =
    'M0 -12.4 C' +
    xy(wx * 0.38, -12.4) +
    ' ' +
    xy(wx * 0.57, -wy) +
    ' ' +
    xy(wx, -wy) +
    ' C' +
    xy(wx + 0.25 * u, -wy) +
    ' ' +
    xy(u - tx, -v + ty) +
    ' ' +
    xy(u, -v) +
    arc +
    xy(centre + a, 0) +
    arc +
    xy(u, v) +
    ' C' +
    xy(u - tx, v - ty) +
    ' ' +
    xy(wx + 0.25 * u, wy) +
    ' ' +
    xy(wx, wy) +
    ' C' +
    xy(wx * 0.57, wy) +
    ' ' +
    xy(wx * 0.38, 12.4) +
    ' 0 12.4';
  const surface = film + 'C-8.8 12.4 -8.8 -12.4 0 -12.4Z';
  const glints = globe(c, { x: centre, y: 0 }, a, b, 0, 2 * p, true);
  const clip = '<defs><clipPath id="soapCap">' + path(surface, 'white') + '</clipPath></defs>';
  const sheet = path(surface, 'url(#glass)') + path(surface, 'url(#film)') + line(film, 'url(#rim)', 1.55);
  return move(fade(sheet + clip + group(glints, 'clip-path="url(#soapCap)"'), ramp(p, 0, 0.19)), w.ring.x, w.ring.y, w.tilt);
}
function about(c, h) {
  const r = h.r,
    d = retreat(h.d),
    wand = wandAt(r, h);
  const behind = keys(r,
    0, 86, 1.36, 86, 2.81, 49, 3.42, 57, 4.74, 16, 5.34, 1, 6.27, -1, 7.13, 0, 7.62, 5, 8.69, 2, 9.52, 0,
    9.91, 13, 10.19, -1, 10.51, 3, 11.46, 0, 12.49, 3, 13.34, 1
  );
  const jet = ramp(r, 5.44, 6.27) * (1 - ramp(r, 6.99, 7.44));
  const puff = fr(r, 5.35, 7.18),
    inflating = r < 7.18;
  const release = wandAt(7.18, { d: 0 });
  const first = add(release.ring, axis(release.tilt, 43));
  const flight = fr(r, 7.18, 8.71),
    land = fr(r, 8.71, 9.76);
  const high = { x: 148, y: 29 };
  const pos =
    r < 8.71
      ? cubic(first, { x: 199, y: 76 }, { x: 187, y: 21 }, high, flight)
      : cubic(high, { x: 121.24, y: 34.5 }, { x: 114, y: 41 }, { x: 110, y: 51.55 }, land);
  const shake = keys(r, 0, 0, 9.755, 0, 9.92, 28, 10.14, -18, 10.38, 10, 10.61, -4, 10.92, 0);
  const chin = keys(r,
    0, 0, 4.87, 0, 5.34, -2, 5.72, -2.7, 6.72, -4, 7.34, -2.9, 8.41, -4.7, 9.63, 0, 9.91, 4, 10.34, -2,
    11.4, -3.6, 12.32, -3.6, 12.69, 1.3, 13.34, -2
  );
  const px = mix(
    keys(r,
      0, 0.64, 2.3, 0.51, 3.68, 0.78, 5.34, 0.9, 5.91, 0.96, 7.89, 0.94, 8.75, 0.65, 9.58, 0.26,
      10.36, 0.28, 10.68, 0.96, 12.47, 0.84, 13.34, 0.9
    ),
    lim((h.x - 80) / 44, -1, 1),
    d.flinch
  );
  const py = mix(
    keys(r,
      0, -0.8, 3.48, -0.93, 4.81, -0.43, 5.34, -0.42, 6.98, -0.38, 7.98, -0.62, 8.97, -0.94, 10.41, -0.98,
      10.88, -0.58, 12.25, -0.84, 12.59, -0.84, 13.05, -0.42
    ),
    lim((h.y - 126) / 40, -1, 1),
    d.flinch
  );
  const headX = 82 + 3.1 * jet,
    headY = 148 + behind + d.sink;
  const body = face(c, {
    x: headX,
    y: headY,
    turn: chin,
    px,
    py,
    b: blink(r, 4.28, 5.66, 9.865, 10.262, 12.68),
    w: 1 + 0.07 * land * (1 - ramp(r, 9.86, 10.2)) + 0.06 * d.flinch,
    bend: d.curl + shake - 8 * jet,
    sx: 1 + 0.038 * jet,
    sy: 1 - 0.055 * jet,
  });
  const arm = fade(strand({ x: 108, y: headY - 6 }, wand.hand, c.skin, 10), ramp(r, 3.33, 4.92));
  const hand = paw(c, wand.hand.x, wand.hand.y, wand.turn - 23, 1.03);
  const paws = grip(c, 54, 148, -4, 1, ramp(r, 2.02, 3.13) * d.hold);
  const whiff = fr(r, 0.04, 3.87),
    whisp = { x: 141 + 19 * Math.sin(whiff * 6.28), y: 147 - 105 * whiff };
  const hint = globe(c, whisp, 10.6 * ramp(whiff, 0, 0.32), 10.6 * ramp(whiff, 0, 0.32), 0, whiff);
  const lead = r < 3.87 ? hint : droplets(c, whisp, 10.6, fr(r, 3.87, 4.43));
  const shy = 1 - ramp(h.d, 0.05, 0.5);
  const back =
    crease(c, 102, 148, 149, ramp(r, 0, 1.3) * d.clear) + above(arm + body + soapWand(c, wand) + hand, 'verse', 148) + paws;
  const skin = inflating ? blowingFilm(c, wand, puff * shy) : '';
  const wobble = 0.084 * Math.sin(19 * (r - 7.18)) * Math.exp(-3.3 * Math.max(0, r - 7.18));
  const R = 23.5 * (1 - ramp(h.d, 0.15, 0.65));
  const free =
    r < 9.76
      ? globe(c, pos, R * (1 + wobble), R * (1 - wobble), -11 * (1 - flight), r - 7.18 + 2)
      : droplets(c, pos, R, fr(r, 9.76, 10.47));
  const twin = fr(r, 7.28, 12.26);
  const companion = cubic({ x: 151, y: 92 }, { x: 218, y: 107 }, { x: 223, y: 40 }, { x: 182, y: 25 }, twin);
  const size = 11.55 * ramp(twin, 0, 0.159) * (1 - ramp(h.d, 0.28, 0.8));
  const small = r < 12.26 ? globe(c, companion, size, size * 0.99, 0, r) : droplets(c, companion, size, fr(r, 12.26, 12.85));
  return enamel(c) + back + fade(lead, shy) + skin + (inflating ? '' : free) + small;
}
const views = { home, research, teaching, about };

export { duration, ready, arrival, runPosition };

export function frame(scene, dark, pose) {
  if (pose.r <= 0 || pose.d >= 1) return '';
  return views[scene](palette(dark), pose);
}
