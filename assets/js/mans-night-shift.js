// The Night Shift. All times are in seconds from the start of the scene.
import { clamp, mix, smooth, wave, puff, brushes } from './mans-drawing.js';

export const duration = 11.2;
export const still = 6.43; // Asleep beside the lantern, under the crescent moon.

const { sin, cos, PI, min, max } = Math;

function arc(t, a, b) {
  const u = clamp((t - a) / (b - a));
  return 4 * u * (1 - u);
}

// The two parts of the approach share a velocity where they join.
function approach(t, start, landing, h, screen) {
  if (t <= 0.076) return start;
  if (t >= 1.144) return landing;
  const glide = landing + 0.62 * h;
  const [a, b, x, y, v, z] =
    t < 0.788 ? [0.076, 0.788, start, glide, -0.47 * screen, -2.36 * h] : [0.788, 1.144, glide, landing, -2.36 * h, 0];
  const d = b - a,
    u = (t - a) / d;
  return mix(x, y, u * u * (3 - 2 * u)) + d * u * (1 - u) * ((1 - u) * v - u * z);
}

// Apply the head and body rotations to the beak so the handle stays in place.

function turn(x, y, X, Y, r) {
  const u = x - X,
    v = y - Y;
  return [X + u * cos(r) - v * sin(r), Y + u * sin(r) + v * cos(r)];
}

function beak({ x, y, h, nod, lean, sit }) {
  const s = h / 528;
  const [u, v] = turn(78, 304, 244, 297, nod);
  const [X, Y] = turn(u, v, 325, 495, lean);
  return [x + (X - 325) * s, y + (Y - 626 + sit) * s];
}

function gleam(p, x, y, r, alpha, colour, spin = 0) {
  if (alpha < 0.001) return;
  const { c, fill, fade } = p;
  c.save();
  c.translate(x, y);
  c.rotate(spin);
  c.scale(r, r);
  fade(alpha);
  fill('M0 -1.14 Q.07 -.172 .78 0 Q.074 .11 0 1.14 Q-.105 .14 -.78 0 Q-.115 -.13 0 -1.14Z', colour, null);
  c.restore();
}

function shade(p, x, y, h, strength) {
  if (strength <= 0) return;
  const { c, oval, fade } = p;
  c.save();
  fade(strength);
  oval(x, y + 1, h * 0.393, h * 0.042, '#02010187');
  oval(x + h * 0.045, y + 0.5, h * 0.247, h * 0.023, '#070405b9');
  c.restore();
}

function gull(p, t, pose) {
  const { c, ink, white, stroke, fill, oval, breast, wing, collar, ribbon, foot, bill, cap, pivot, fade } = p;
  const { x, y, h, nod, lean, sit, pace, walk, fly, wind, flap, blink, eye, look, sleep, raise, hatKick, fold } = pose;
  const s = h / 528;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.translate(-325, -626);
  for (const near of [false, true]) {
    const ph = (((pace / PI + (near ? 0 : 1)) % 2) + 2) % 2;
    const stride = ph < 1 ? cos(PI * ph) : 2 * ph - 3;
    const swing = ph < 1 ? sin(PI * ph) : 0;
    const X =
      325 + mix(mix(near ? 54 : -46, 88 * stride, walk), near ? 122 + 17 * sin(17 * t) : -51 + 37 * sin(17 * t), fly);
    const Y = 602 - mix(walk * swing * (43 + 12 * ph), near ? 57 + 8 * cos(17 * t) : 26 + 12 * sin(17 * t), fly);
    const pitch = mix(
      ph < 1 ? walk * (0.74 * wave(ph, 0.32, 0.6, 0.77, 1) - 0.37 * puff(ph, 0.17, 0.1)) : 0,
      near ? -0.78 : 0.59,
      fly
    );
    foot(near, X, Y, pitch, sit);
  }
  c.translate(0, sit);
  pivot(325, 495, lean);
  // Opposite wings fold at slightly different times.
  if (fly > 0.005) {
    c.save();
    c.translate(-51 * fly, 7);
    pivot(310, 370, -0.1 * fly);
    wing(-0.045 + (0.32 - 1.645 * flap) * fly);
    c.restore();
  }
  const tilt = -0.098 + 0.025 * sin(5.41 * t) - 0.026 * walk * sin(pace * 2) - 0.09 * fly + hatKick - 0.16 * sleep;
  breast();
  const cloth = (u, k) => {
    const breeze = (0.19 + 0.26 * wind) * sin((10.4 + 3 * k) * t - 6.5 * u + 1.6 * k);
    return (
      mix((k ? 1.32 : 1) + 0.27 * sin(PI * u - 0.5) + 0.07 * sin(5 * t - 3 * u), k ? 0.075 : -0.245, wind) +
      breeze * (0.24 + 0.76 * u) * (0.29 + 0.71 * wind) -
      lean
    );
  };
  ribbon(t, false, 342, 274, 236 + 42 * wind, u => cloth(u, 0));
  const wingAngle =
    -0.046 + 0.041 * walk * sin(pace) + fold + 0.055 * sleep - 0.11 * raise + fly * (0.36 - 1.97 * flap);
  wing(wingAngle);
  ribbon(t, true, 343, 305, 267 + 48 * wind, u => cloth(u, 1));
  c.save();
  pivot(244, 297, nod);
  fill(
    'M155 351 C121 299 110 244 155 196 Q187 158 242 164 Q267 151 289 153 L277 168 Q300 161 323 166 Q316 180 303 186 Q349 212 345 286 Q250 342 155 351Z',
    white
  );
  fill('M137 242 Q208 208 319 280 L337 249 Q252 189 148 225Z', '#e7d4be', null);
  bill();
  c.save();
  c.translate(199 - 7 * look, 260 + sleep * 3 - 4 * eye);
  const shut = max(blink, sleep);
  if (shut < 0.79) {
    oval(0, 0, 11.3 + 3 * eye, max(1.7, (12.4 + 3 * eye) * (1 - shut)), ink);
    if (shut < 0.45) oval(-3.1, -3.3, 2.7, 2.7, '#fffefa');
  } else stroke('M-14 -1Q1 12 14 -3', ink, 7);
  if (eye > 0.43) {
    c.save();
    fade(smooth(0.43, 0.88, eye));
    stroke('M-13 -24 Q-4 -29 12 -23', ink, 5.5);
    c.restore();
  }
  c.restore();
  c.translate(0, -2 * sleep);
  cap(
    tilt,
    0.11 * sin(8 * t) + 0.18 * walk * sin(2 * pace - 1.6) + 0.38 * fly * sin(23 * t) + 0.24 * raise + 0.12 * sleep
  );
  c.restore();
  collar();
  c.restore();
}

function glow(c, x, y, rx, ry, colour, alpha = 1) {
  if (alpha < 0.001) return;
  c.save();
  c.translate(x, y);
  c.scale(rx, ry);
  c.globalAlpha *= clamp(alpha);
  const a = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  for (const [u, w] of [
    [0, 1],
    [0.22, 0.65],
    [0.53, 0.22],
    [0.81, 0.046],
    [1, 0],
  ])
    a.addColorStop(
      u,
      colour +
        Math.round(w * 255)
          .toString(16)
          .padStart(2, '0')
    );
  c.fillStyle = a;
  c.fillRect(-1, -1, 2, 2);
  c.restore();
}

function lantern(p, t, x, y, h, swing, heat) {
  const { c, fill, stroke, oval } = p;
  const iron = '#131528',
    brass = '#d6984e',
    rim = '#ffe7a7',
    edge = '#693b27';
  c.save();
  c.translate(x, y);
  c.rotate(swing);
  c.scale(h / 200, h / 200);
  stroke('M-34 75 C-68 29 -15 2 0 0 Q64 24 33 75', iron, 12);
  stroke('M-34 75 C-68 29 -15 2 0 0 Q64 24 33 75', brass, 6.6);
  stroke('M-40 47Q-40 27 -12 11', rim, 3.8);
  const glass = c.createLinearGradient(0, 76, 0, 185);
  glass.addColorStop(0, '#ffb045');
  glass.addColorStop(0.38, '#ffe187');
  glass.addColorStop(0.83, '#ffce55');
  glass.addColorStop(1, '#e88829');
  fill('M-38 78L38 78 Q53 143 37 181 L-38 181 Q-53 138 -38 78Z', glass, edge, 6);
  glow(c, 0, 136, 99, 102, '#ffd144', 0.44 * heat);
  stroke('M-26 107Q-34 124 -31 139', '#fffaaf', 5.3);
  const k = sin(t * 12) + 0.52 * cos(t * 18.6);
  fill(
    `M0 166 Q-24 164 -18 143 Q-13 128 ${3 + k * 7} ${110 + 7 * k} Q9 128 15 139 C25 158 11 166 0 166Z`,
    '#ffffe8',
    null
  );
  oval(0, 158, 14, 9, '#fff');
  for (const sign of [-1, 1]) {
    c.save();
    c.scale(sign, 1);
    stroke('M44 85Q58 139 42 184', iron, 14);
    stroke('M39 88Q53 146 37 184', '#9a5c32', 5);
    c.restore();
  }
  fill('M-49 90Q-54 85 -49 81Q-42 77 -27 65 L-26 53Q-20 45 21 51Q29 53 26 65Q43 73 50 83L50 90Z', brass, iron, 8);
  fill('M-19 57L-19 65L13 65L20 56Z', edge, null);
  stroke('M-38 82 L26 82', rim, 5);
  fill('M-50 183 Q-43 174 -24 175 L24 175 Q43 176 50 183 L51 193 Q2 201 -51 193Z', brass, iron, 8);
  stroke('M-32 185 L16 185', rim, 4.7);
  c.restore();
}

function stars(p, t, layout, env) {
  const { c, oval, fade, fill } = p;
  const { x0, w, h } = layout;
  if (env < 0.001) return;
  c.save();
  fade(env);
  for (const [u, v, r, phase] of [
    [0.065, 0.6, 0.046, 1],
    [0.172, 1.08, 0.023, 4],
    [0.245, 0.66, 0.019, 3],
    [0.315, 0.96, 0.073, 1.04],
    [0.353, 0.37, 0.025, 2.1],
    [0.405, 0.85, 0.024, 5],
    [0.675, 0.985, 0.06, 2.76],
    [0.775, 0.489, 0.033, 2.48],
    [0.89, 0.94, 0.037, 5.2],
    [0.97, 0.545, 0.018, 1.2],
  ]) {
    const phi = sin(t * 3.1 + phase),
      x = x0 + w * u,
      y = -v * h;
    if (r > 0.032) gleam(p, x, y, h * r * (0.84 + 0.24 * phi), 0.74 + 0.26 * phi, '#ffdf95', 0.12 * sin(t + phase));
    else {
      c.save();
      fade(0.55 + 0.35 * phi);
      oval(x, y, r * h * 0.74, r * h * 0.74, '#ffe7ba');
      c.restore();
    }
  }
  // The moon and the tiny moving stars stay well clear of the card.
  c.save();
  c.translate(x0 + 0.108 * w, -h * 0.924);
  c.scale(h * 0.146, h * 0.146);
  glow(c, 0, 0, 2.6, 2.6, '#ffe299', 0.12);
  c.rotate(-0.16);
  fill('M.27 -.958A1 1 0 1 0 .99 .33Q.13 .6 -.105 -.21Q-.184 -.604 .27 -.958Z', '#ffe0a2', null);
  c.restore();
  const u = clamp((t - 7.066) / 0.943);
  if (u > 0 && u < 1) {
    c.save();
    fade(wave(u, 0, 0.098, 0.83, 1));
    const at = v => [x0 + w * (0.965 - 0.77 * v), h * (-1.09 + 0.25 * v - 0.16 * sin(PI * v))];
    const [x, y] = at(u);
    const [xt, yt] = at(u - 0.204);
    const sheen = c.createLinearGradient(x, y, xt, yt);
    sheen.addColorStop(0, '#ffecb3');
    sheen.addColorStop(0.6, '#ffd57b88');
    sheen.addColorStop(1, '#ffbf6a00');
    c.beginPath();
    for (let edge of [-1, 1])
      for (let i = 0; i <= 22; i++) {
        const v = edge < 0 ? i / 22 : 1 - i / 22;
        const [xs, ys] = at(u - 0.204 * v);
        c.lineTo(xs, ys + edge * 0.021 * h * (1 - v));
      }
    c.closePath();
    c.fillStyle = sheen;
    c.fill();
    glow(c, x, y, 0.37 * h, 0.37 * h, '#faca69', 0.48);
    gleam(p, x, y, h * 0.116, 1, '#fff6d8', 0.8 + u * 1.6);
    c.restore();
  }
  c.restore();
}

function snooze(p, t, x, y, h) {
  const { c, stroke, fade } = p;
  for (let i = 0; i < 4; i++) {
    const u = (t - 5.323 - 0.494 * i) / 1.13;
    if (u < 0 || u >= 1) continue;
    const alpha = wave(u, 0, 0.18, 0.7, 1) * (1 - smooth(7.46, 7.665, t));
    if (alpha <= 0.005) continue;
    c.save();
    fade(alpha);
    c.translate(x - h * (0.47 + 0.86 * u + 0.094 * sin(PI * 2 * u + i * 0.42)), y - h * (0.534 + 0.56 * u));
    c.rotate(-0.04 - 0.216 * sin(u * 4 + i * 0.75));
    const size = h * (0.064 + 0.117 * u);
    c.scale(size, size);
    stroke('M-.38 -.33 Q-.19 -.47 .35 -.4 Q-.06 -.03 -.4 .38 Q.13 .27 .42 .41', '#ffe3aa', 0.166);
    c.restore();
  }
}

export function paint(c, t, layout) {
  if (t < 0.025 || t > 11.184) return;
  const p = brushes(c, true);
  const { h, w, x0, screen } = layout;
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';
  stars(p, t, layout, wave(t, 0.072, 1.34, 10.06, 11.099));
  // Land on the right, take seven steps, then set the lamp down.
  const stop = x0 + w * 0.568;
  const walkDist = min(w * 0.261, 2.34 * h);
  const landingX = stop + walkDist;
  const progress = smooth(1.151, 3.72, t);
  const walk = wave(t, 1.151, 1.65, 3.284, 3.72);
  const pace = PI * 7 * progress;
  const leave = smooth(9.347, 10.998, t);
  const back = wave(t, 4.504, 4.875, 8.05, 8.29);
  const x =
    approach(t, screen + 1.348 * h, landingX, h, screen) -
    walkDist * progress -
    (stop + 1.31 * h) * leave +
    back * h * 0.144;
  const fly = 1 - smooth(0.74, 1.137, t) + smooth(9.294, 9.698, t);
  const lift = 1 - smooth(0.387, 1.144, t) + smooth(9.35, 9.78, t);
  const give = wave(t, 3.817, 4.333, 4.377, 4.891);
  const grab = wave(t, 8.315, 8.805, 8.931, 9.251);
  const dip = give + grab;
  // A passing star wakes him just before he picks the lamp back up.
  const slow = wave(t, 4.64, 5.69, 7.495, 7.79);
  const sleep = wave(t, 4.96, 5.68, 7.51, 7.724);
  const alarm = wave(t, 7.509, 7.747, 8.113, 8.285);
  const jump = arc(t, 7.644, 8.09);
  const drop = puff(t, 1.182, 0.087) + puff(t, 8.114, 0.06);
  const hop = arc(t, 4.504, 4.875) + arc(t, 8.05, 8.29);
  const liftOff = jump * 0.118 * h + h * 0.062 * hop;
  const y = -h * lift * (0.148 + 0.041 * sin(13 * t)) - liftOff;
  const idle = 1 - dip;
  const step = sin(pace);
  const sit =
    idle *
      (4.5 * sin(5 * t) -
        14.1 * walk * step * step +
        25 * drop +
        52 * slow +
        12 * sin(5 * t - 1.6) * sleep +
        26 * puff(t, 9.29, 0.046)) +
    16 * dip;
  const lean = idle * (0.067 - 0.036 * walk * step + 0.04 * alarm - 0.094 * slow) - 0.144 * dip;
  const nod =
    idle *
      (-0.044 +
        0.061 * walk * sin(pace + 0.6) -
        0.371 * slow +
        0.052 * sin(4.946 * t) * sleep +
        0.31 * alarm +
        0.07 * fly) -
    0.428 * dip;
  const blink = [1.195, 2.233, 3.507, 4.344, 4.902, 8.115, 8.522, 8.88, 9.68].reduce(
    (a, b) => max(a, puff(t, b, 0.053)),
    0
  );
  const pose = {
    x,
    y,
    h,
    lean,
    nod,
    sit,
    walk,
    pace,
    blink,
    eye: alarm,
    look: 0.72 * dip,
    sleep,
    hatKick: -0.065 * slow + 0.135 * alarm + 0.046 * drop,
    fly: fly + jump * 0.437 + 0.149 * hop,
    flap: 0.5 + 0.5 * sin(21.3 * t - 0.414),
    wind: 0.13 + 0.284 * walk + 0.844 * fly + 0.215 * jump,
    raise: alarm + 0.25 * drop,
    fold: 0.094 * slow,
  };
  // Keep the handle fixed at the point where his beak releases it.
  const resting = t >= 4.337 && t <= 8.867;
  const fixed = beak({ x: stop, y: 0, h, sit: 16, lean: -0.144, nod: -0.428 });
  const [a, b] = resting ? fixed : beak(pose);
  const lightH = -fixed[1] + 0.5;
  const swing = resting
    ? 0
    : idle *
      (0.151 * walk * sin(pace - 0.77) +
        fly * (0.23 + 0.082 * sin(t * 11)) +
        0.072 * puff(t, 1.42, 0.297) * sin(15 * t) +
        0.047 * puff(t, 3.746, 0.191) * sin(13 * t));
  const glowX = a - lightH * 0.673 * sin(swing);
  const glowY = b + lightH * 0.673 * cos(swing);
  const heat = 0.865 + 0.102 * sin(11 * t) + 0.058 * sin(24.4 * t) - 0.18 * sleep + 0.134 * alarm;
  const onCard = smooth(x0, x0 + h * 0.31, x) * (1 - smooth(x0 + w - h * 0.31, x0 + w, x));
  shade(p, x, 0, h, (1 - 0.79 * fly) * onCard * (1 - 0.63 * jump));
  glow(c, glowX, glowY, 1.14 * h, 1.08 * h, '#ff9b35', 0.347 * heat);
  glow(c, glowX, glowY, 0.57 * h, 0.64 * h, '#ffb337', 0.43 * heat);
  c.save();
  c.beginPath();
  c.rect(x0 + h * 0.2, -0.35, w - h * 0.4, h * 0.417);
  c.clip();
  glow(c, glowX, 0, h * 1.084, h * 0.297, '#ffa74e', 0.643 * heat * (1 - 0.612 * fly));
  glow(c, glowX, 0, h * 0.591, h * 0.042, '#ffdb86', 0.8 * heat * (1 - 0.64 * fly));
  c.restore();
  lantern(p, t, a, b, lightH, swing, heat);
  gull(p, t, pose);
  glow(c, glowX, glowY, 0.707 * h, 0.735 * h, '#ffae43', 0.249 * heat);
  glow(c, glowX, glowY, 0.274 * h, 0.269 * h, '#ffde84', 0.28 * heat);
  snooze(p, t, x, y, h);
  c.restore();
}
