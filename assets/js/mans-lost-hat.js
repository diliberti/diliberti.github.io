// The Lost Hat. Times are in seconds, relative to the first visible frame.
import { TAU, clamp, mix, smooth, wave, puff, brushes } from './mans-drawing.js';

export const duration = 7.8;
export const still = 2.46; // Mid-stride with the hat tumbling just ahead.

const { sin, cos, PI, max } = Math;

function blinkAt(t, ...targets) {
  return targets.reduce((a, b) => max(a, puff(t, b, 0.053)), 0);
}

function arc(t, a, b) {
  const u = clamp((t - a) / (b - a));
  return 4 * u * (1 - u);
}

function key(t, points) {
  let [start, v] = points[0];
  for (let n = 1; n < points.length; n++) {
    const [end, w] = points[n];
    if (t < end) return mix(v, w, smooth(start, end, t));
    start = end;
    v = w;
  }
  return v;
}

function shadow(p, layout, x, opacity, size = 1) {
  const { c, oval } = p;
  const { h, dark } = layout;
  c.save();
  c.globalAlpha = clamp(opacity) * clamp((x - layout.x0) / (0.35 * h)) * clamp((layout.x0 + layout.w - x) / (0.35 * h));
  oval(x, 1.25, h * 0.316 * size, max(1.3, h * 0.026) * size, dark ? '#0008' : '#80342340');
  oval(x + 0.018 * h, 0.63, h * 0.187 * size, max(0.7, h * 0.015) * size, dark ? '#000b' : '#60352b47');
  c.restore();
}

// The recovered cap slips over both eyes before he shakes it back into place.
function face(p, t, { roll, capSlip, blink, wobble }) {
  const { c, ink, white, yellow, fill, oval, stroke, cap, dark } = p;
  c.save();
  c.rotate(roll);
  c.translate(0, -172);
  c.save();
  if (capSlip > 0) {
    c.beginPath();
    c.rect(-180, 68 + capSlip * 0.81, 360, 260);
    c.clip();
  }
  const faceLine = fill(
    'M-100 225 C-138 189 -101 75 -48 60 C36 45 105 85 109 155 C117 215 85 254 26 266 Q-14 275 -59 255 C-78 248 -97 234 -100 225Z',
    white
  );
  c.save();
  if (capSlip !== 0) c.clip(faceLine);
  c.translate(0, capSlip * 0.91);
  fill('M-106 137 Q-9 101 106 138 L107 164 Q-4 139 -109 165Z', dark ? '#d4c3ae' : '#eddac3', null);
  c.restore();
  c.restore();
  for (const side of [-1, 1]) {
    c.save();
    c.translate(side * 57, 183);
    if (blink > 0.77) stroke('M-11 0 Q0 8 11 0', ink, 6.6);
    else {
      oval(0, 0, 12.52, max(1.7, 14.02 * (1 - blink)), ink);
      oval(-3, -4 * (1 - blink), 2.95, 2.95 * (1 - blink), '#fffdf2');
    }
    c.restore();
  }
  c.save();
  c.translate(0, 196);
  fill('M-30 9 C-28 -8 19 -12 29 6 C31 20 17 42 5 54 Q1 59 -5 54 Q-28 29 -30 9Z', yellow, ink, 7.5);
  fill('M-23 5 Q-11 -7 18 2 Q-6 3 -18 13Z', '#ffe297', null);
  fill('M-7 46 Q-4 31 12 39 L0 52Z', '#e65928', null);
  stroke('M-17 11l3 2M17 11l-3 2', '#86411f', 3.3);
  c.restore();
  c.save();
  c.translate(1, 137 + capSlip);
  c.scale(1.15 + 0.065 * clamp(capSlip / 80), 1 + 0.38 * clamp(capSlip / 85));
  c.translate(-245, -236);
  cap(-0.169 + 0.018 * sin(6.7 * t) + 0.118 * clamp(capSlip / 80) + 0.022 * wobble, 0.1 * sin(6 * t) + 0.38 * wobble);
  c.restore();
  c.restore();
}

// Only the head and shoulders rise above the edge of the card.
function peek(p, t, layout, pose) {
  const { c, fill, stroke, ribbon, ink, steel, sea, white, wool } = p;
  const { x, dy } = pose;
  const s = layout.h / 528;
  c.save();
  c.beginPath();
  c.rect(0, -layout.h * 1.65, layout.screen, layout.h * 1.65);
  c.clip();
  c.translate(x, (dy - 528) * s);
  c.scale(s, s);
  const breathing = 3.5 * sin(5 * t);
  c.translate(0, -breathing);
  // Retain the torso pivot for the same subpixel placement as the preview.
  p.pivot(0, 385, 0);
  for (const z of [-1, 1]) {
    c.save();
    c.scale(z, 1);
    c.translate(88, 260);
    c.rotate(-0.22);
    fill('M-14 -7 C22 -11 61 24 65 84 Q75 157 19 193 Q2 200 4 175 Q-24 202 -15 160 C-24 95 -57 39 -14 -7Z', steel);
    stroke('M14 31 Q55 62 47 103', '#9c9ead', 5.8);
    c.restore();
  }
  fill(
    'M-94 224 Q-161 278 -130 386 Q-113 430 -68 441 L-70 447 Q-53 449 -48 448 Q-15 459 21 452 L27 457 L31 450 C140 444 169 308 97 226 Q47 161 -94 224Z',
    white
  );
  fill('M-104 269 Q-19 334 113 284 L114 243 L-64 231Z', '#dfcfba', null);
  const flutter = 0.08 * sin(4 * t);
  ribbon(t, false, 97, 253, 173, u => 0.67 + 0.55 * u + 0.21 * sin(5 * t - 4 * u) - flutter);
  ribbon(t, true, 92, 266, 196, u => 1.27 + 0.33 * u + 0.16 * sin(5 * t - 3 * u) - flutter);
  const scarf = fill(
    'M-104 220 Q-14 255 103 215 Q133 211 125 248 Q136 273 111 282 C51 303 -48 309 -112 272 Q-129 268 -123 249 Q-131 225 -104 220Z',
    sea
  );
  c.save();
  c.clip(scarf);
  for (let j = -2; j < 2; j++) {
    const u = j * 70 - 8;
    fill(`M${u} 195 q-13 57 2 114 h34 q-11 -58 5 -114Z`, wool, null);
  }
  fill('M-130 257 Q-16 295 130 247 L135 314 L-126 311Z', '#10385a26', null);
  c.restore();
  fill(scarf, null, ink);
  c.translate(0, 175 + breathing * 0.32);
  face(p, t, pose);
  c.restore();
}

// Hermite interpolation for paths with a prescribed velocity at contact.
function slide(t, points) {
  let [a, x, v] = points[0];
  if (t <= a) return x;
  for (let i = 1; i < points.length; i++) {
    const [b, y, z] = points[i],
      d = b - a;
    if (t < b) {
      const u = (t - a) / d;
      return mix(x, y, u * u * (3 - 2 * u)) + d * u * (1 - u) * ((1 - u) * v - u * z);
    }
    a = b;
    x = y;
    v = z;
  }
  return x;
}

function drift(p, t, x, y, h, strength, phase = 0) {
  if (strength < 0.001) return;
  const { c, stroke, white, fade } = p;
  c.save();
  c.translate(x, y);
  c.scale(h / 100, h / 100);
  fade(strength);
  for (let k = 0; k < 3; k++) {
    const u = (k / 3 + t * 2.85 + phase) % 1;
    c.save();
    fade(0.82 * sin(PI * u));
    const a = -49 * u - 17 * k,
      b = 13 * k - 14,
      span = 19 + 14 * sin(PI * u);
    stroke(`M${a} ${b} q${-span * 0.55} ${1.5 * sin(6 * t + k)} ${-span} ${k === 1 ? 4 : -2}`, white, 1.8);
    c.restore();
  }
  c.restore();
}

function tumbling(p, t, layout, hatX) {
  const { c, cap, ink, oval } = p;
  const { h } = layout;
  const roll = slide(t, [
    [0.06, -10.65, 7.3],
    [1.65, -0.13, 5.87],
    [2.37, TAU - 0.08, 6.1],
    [2.54, TAU + 0.39, 0],
    [2.79, TAU + 0.045, -2.36],
    [2.9, TAU - 0.036, 0],
    [3.02, TAU, 0],
    [3.29, TAU - 0.01, 0],
    [3.54, TAU + 1.67, 9.1],
    [4.66, TAU * 3 + 0.4, 9.7],
  ]);
  const fall = clamp((t - 0.06) / 1.59);
  const height =
    0.14 +
    0.31 * (1 - fall) +
    0.57 * arc(t, 0.06, 1.65) +
    0.445 * arc(t, 1.65, 2.37) +
    0.167 * arc(t, 2.37, 2.79) +
    0.026 * arc(t, 2.79, 2.96) +
    0.6 * smooth(3.29, 3.69, t) +
    0.172 * wave(t, 3.44, 3.83, 3.85, 4.27) -
    0.12 * wave(t, 4.09, 4.39, 4.41, 4.75);
  const squeeze = 0.19 * puff(t, 1.673, 0.044) + 0.125 * puff(t, 2.392, 0.041) + 0.071 * puff(t, 2.81, 0.034);
  const y = -height * h;
  shadow(p, layout, hatX, 0.83 - 0.78 * clamp((height - 0.14) / 0.48), 0.62);
  const wind = wave(t, 0.17, 0.42, 1.16, 1.6) + wave(t, 3.39, 3.69, 4.44, 4.77);
  drift(p, t, hatX - 0.23 * h, y, h, wind * 0.84);
  const unit = (h * 1.11) / 528;
  c.save();
  c.translate(hatX, y + squeeze * h * 0.13);
  c.rotate(roll);
  c.scale(unit * (1 + squeeze * 0.55), unit * (1 - squeeze));
  c.translate(-245, -190);
  oval(245, 248, 103, 10 + 10 * (1 - cos(roll)), ink);
  cap(-0.169, 0.43 * sin(14 * t) + 0.64 * squeeze);
  c.restore();
}

function bareHead(p, t, nod, open, blink, alarm) {
  const { c, fill, bill, oval, stroke, pivot, ink, yellow, white, dark } = p;
  c.save();
  pivot(244, 297, nod);
  const tuft = 9 * sin(25 * t) + 7 * alarm;
  fill(
    `M155 351 C116 298 117 236 155 196 Q187 158 247 164 Q269 150 293 ${148 + tuft} L279 168 C304 156 326 166 345 ${161 + tuft * 0.8} Q334 181 306 189 Q351 211 345 286 Q250 342 155 351Z`,
    white
  );
  fill('M147 317 Q182 348 309 285 Q226 351 155 345Z', dark ? '#d8cbb9' : '#f4e3c9', null);
  stroke('M318 225 L306 219 M315 242 l-12 -6', '#deccaf', 4);
  // Open beak with a small lower mandible hinged below the red spot.
  const gap = 41 * open;
  fill(`M162 281 L160 303 Q147 323 104 ${307 + gap} L99 291Z`, '#702827', null);
  fill(
    `M150 306 L135 ${308 + gap * 0.54} Q107 ${297 + gap * 0.74} 111 ${307 + gap * 0.73} L110 ${302 + gap * 0.33}Z`,
    '#f77b60',
    null
  );
  fill(
    `M162 293 Q149 ${315 + gap * 0.46} 90 ${297 + gap} Q94 ${311 + gap} 116 ${314 + gap} Q146 ${314 + gap * 0.66} 168 301Z`,
    yellow,
    ink,
    7
  );
  bill();
  stroke(`M179 ${221 - 5 * alarm} Q191 ${211 - 9 * alarm} 206 ${220 - 6 * alarm}`, ink, 6);
  if (blink > 0.77) stroke('M181 250 Q193 261 207 251', ink, 7);
  else {
    oval(191, 252, 13.3 + 2 * alarm, max(1.5, (15.8 + alarm) * (1 - blink)), ink);
    oval(187, 247 + 4 * blink, 3.55, 3.55 * (1 - blink), '#fff');
  }
  c.restore();
}

function sprint(p, t, layout, hatX) {
  const { c, pivot, foot, breast, wing, collar, ribbon, stroke, white } = p;
  const { h, w, x0, screen } = layout;
  const s = h / 528;
  const start = -0.66 * h,
    end = screen + 1.68 * h;
  const almost = hatX - 0.867 * h;
  const perch = x0 + 0.115 * w,
    speed = (almost - perch) / 1.26;
  const x = slide(t, [
    [1.085, start, (perch - start) * 1.13],
    [2.045, perch, speed],
    [3.04, hatX - 1.42 * h, speed * 0.87],
    [3.325, almost, 0.028 * h],
    [3.48, almost - 0.092 * h, 0],
    [3.76, almost + 0.132 * h, 2.06 * h],
    [4.24, x0 + 0.91 * w, 0.54 * w],
    [5.19, end, (end - x0 - 0.91 * w) * 1.24],
  ]);
  const u = wave(t, 1.92, 2.047, 3.955, 4.23),
    air = 1 - u;
  const grab = wave(t, 2.98, 3.312, 3.35, 3.54);
  const shock = wave(t, 3.345, 3.532, 3.66, 3.88);
  const brake = wave(t, 3.082, 3.26, 3.62, 3.95);
  const effort = 1 - brake;
  const land = puff(t, 2.084, 0.062),
    launch = puff(t, 4.046, 0.093);
  const dy =
    89 * (1 - smooth(1.38, 2.045, t)) +
    ((0.093 * h) / s) * arc(t, 1.12, 2.045) +
    smooth(4.05, 4.46, t) * (86 + 19 * sin(t * 11.7));
  // The distance travelled sets the stride phase so planted feet stay still.
  const dist = (x - perch) / s;
  const pace = PI * (dist / 236 + 0.052);
  const bouncing = 18 * Math.abs(sin(pace)) * (1 - air) * effort;
  const crouch = 13 - bouncing + 23 * land + 36 * launch + 24 * grab - 12 * shock;
  const lean = -0.235 + 0.14 * air - 0.567 * grab + 0.33 * shock + 0.036 * sin(2 * pace) * u * effort;
  const nod = 0.077 + 0.25 * shock - 0.098 * grab + 0.084 * air + 0.048 * sin(20 * t);
  const wingbeat = 0.5 + 0.5 * sin(t * (TAU * 3.86) + 0.36);
  const wingA = -0.165 - 0.508 * wingbeat - (0.22 + 0.56 * wingbeat) * air - 0.365 * shock + 0.17 * grab;
  shadow(p, layout, x, 0.97 - 0.73 * clamp(dy / 100), 1.22);
  drift(p, t, x - 0.64 * h, -dy * s - 0.32 * h, h, (0.57 + 0.26 * air) * effort * (1 - smooth(4.79, 5.13, t)), 0.26);
  c.save();
  c.translate(x, -dy * s);
  c.scale(-s, s);
  c.translate(-325, -626);
  for (const near of [false, true]) {
    const ph = (((pace / PI + (near ? 0 : 1)) % 2) + 2) % 2;
    const airborne = ph < 1 ? sin(PI * ph) : 0;
    const stride = ph < 1 ? cos(PI * ph) : 2 * ph - 3;
    const X =
      325 +
      mix(mix(near ? 82 : -75, stride * 118, effort), near ? 119 + 25 * cos(21 * t) : -68 + 41 * sin(21 * t), air);
    const Y = 601 - mix(airborne * (60 + 17 * ph) * effort, near ? 57 + 13 * cos(19 * t) : 19 + 18 * sin(20 * t), air);
    const pitch = mix(
      ph < 1 ? (0.87 * wave(ph, 0.18, 0.51, 0.64, 1) - 0.51 * puff(ph, 0.17, 0.11)) * effort : 0,
      near ? -0.78 : 0.58,
      air
    );
    foot(near, X, Y, pitch, crouch);
  }
  c.save();
  c.translate(0, crouch);
  pivot(325, 495, lean);
  c.save();
  c.translate(-30, 20);
  pivot(295, 357, -0.09);
  wing(wingA - 0.066);
  c.restore();
  breast();
  const wavelet = (u, dt) => 0.28 * sin(t * 19 - 6 * u + dt) * (u + 0.23) + 0.1 * sin(t * 12 - 3 * u) - lean;
  ribbon(t, false, 336, 281, 262, u => -0.334 + wavelet(u, 2.3) + brake * u * 0.72);
  wing(wingA);
  ribbon(t, true, 332, 306, 330, u => -0.056 + wavelet(u, 0.31) + brake * u * 1.2);
  const blink = blinkAt(t, 2.087, 2.838, 3.323, 3.788, 4.632);
  bareHead(p, t, nod, (0.88 + 0.12 * sin(24 * t)) * (1 - 0.83 * grab), blink, shock);
  collar();
  c.restore();
  c.restore();
  if (shock > 0.05) {
    c.save();
    c.translate(x + h * 0.45, -h * 0.83);
    c.scale(h / 100, h / 100);
    c.globalAlpha *= shock;
    stroke('M-3 -4l5 -12M3 -1l12 -7M7 5l8 1', white, 2.7);
    c.restore();
  }
  c.restore();
}

export function paint(c, t, layout) {
  if (t < 0.05 || t > 7.72) return;
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const p = brushes(c, layout.dark),
    { x0, w, h, screen } = layout;
  // The hat rests here just long enough for his bill to nearly touch it.
  const stop = x0 + 0.69 * w;
  if (t < 4.64) {
    const hatX = slide(t, [
      [0.06, -0.31 * h, 0.53 * w],
      [1.65, x0 + 0.42 * w, 0.267 * w],
      [2.37, x0 + 0.601 * w, 0.204 * w],
      [2.79, stop - 0.007 * w, 0.105 * w],
      [2.96, stop, 0],
      [3.3, stop, 0],
      [3.83, stop + 0.156 * w, 0.454 * w],
      [4.61, screen + 0.36 * h, 0.61 * w],
    ]);
    tumbling(p, t, layout, hatX);
  }
  if (t > 1.085 && t < 5.2) sprint(p, t, layout, stop);
  if (t > 5.47) {
    const wobble = wave(t, 6.136, 6.28, 6.47, 6.635);
    const roll = key(t, [
      [5.47, 0.05],
      [5.88, -0.04],
      [6.092, -0.304],
      [6.273, 0.34],
      [6.365, -0.192],
      [6.465, 0.12],
      [6.57, -0.075],
      [6.656, 0.024],
      [6.92, -0.022],
      [7.164, -0.27],
    ]);
    const capSlip = key(t, [
      [5.47, 74],
      [6.235, 74],
      [6.314, 92],
      [6.507, -18],
      [6.626, 9],
      [6.71, 0],
    ]);
    const dy = key(t, [
      [5.47, 549],
      [5.906, 240],
      [6.03, 251],
      [6.227, 251],
      [6.337, 274],
      [6.505, 221],
      [6.684, 250],
      [7.19, 253],
      [7.721, 560],
    ]);
    peek(p, t, layout, {
      x: x0 + 0.773 * w,
      dy,
      roll,
      capSlip,
      blink: blinkAt(t, 6.49, 6.91, 7.303),
      wobble: sin(t * 19) * 0.28 + sin(28 * t) * wobble * 1.2,
    });
  }
  c.restore();
}
