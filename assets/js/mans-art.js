/* Måns. Local drawing units are measured from the tip of his pom-pom to his soles.
   An absolute clock keeps the performance independent of display refresh rate. */
export const duration = 10;
export const still = 4.646; // Holding his hat against the wind.

const { sin, cos, PI, min, max, pow } = Math,
  TAU = 2 * PI;
const clamp = x => Math.max(0, Math.min(1, x));
const mix = (a, b, t) => a + (b - a) * t;
function smooth(a, b, t) {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}
function wave(t, a, b, c, d) {
  return smooth(a, b, t) * (1 - smooth(c, d, t));
}
function puff(t, c, w) {
  const u = (t - c) / w;
  return Math.exp(-u * u);
}
function windAt(t) {
  return (
    0.94 * wave(t, 3.37, 3.86, 7.9, 8.35) -
    0.23 * puff(t, 4.36, 0.33) -
    0.28 * puff(t, 5.26, 0.24) +
    0.11 * puff(t, 5.93, 0.32) +
    0.23 * puff(t, 6.91, 0.37)
  );
}
// Start, finish and number of steps for each walk.
const spans = [
  [1.97, 3.25, 4],
  [4.32, 5.17, 2],
  [5.41, 6.98, 7],
];
function poseAt(t, layout) {
  const { w, x0, h, screen } = layout;
  const wind = windAt(t),
    brace = wave(t, 3.76, 4.31, 7.93, 8.23);
  const grip = wave(t, 3.68, 4.2, 7.96, 8.28);
  let x = x0 + 0.555 * w,
    lift = 0;
  const behind = t < 1.46 || t > 8.08;
  let motion = 0,
    pace = 0;
  for (const [a, b, n] of spans) {
    if (t >= a && t < b) {
      pace = ((t - a) / (b - a)) * n * PI;
      motion = wave(t, a, a + 0.11, b - 0.105, b);
    }
  }
  const takeoff = smooth(6.96, 7.33, t);
  if (t < 1.235) {
    lift = -560 + 230 * smooth(0.12, 0.62, t) + 6 * sin(6 * t) - 43 * smooth(1.055, 1.235, t);
  } else if (t < 1.68) {
    const u = clamp((t - 1.235) / 0.445);
    lift = -367 * (1 - u) + 780 * u * (1 - u);
  }
  if (t > 8.08) {
    x = x0 + w * 0.746;
    lift = -565 + 238 * wave(t, 8.32, 8.825, 9.43, 9.88) - 10 * puff(t, 9.14, 0.11);
    return { x, lift, behind: true, wind: 0, grip: 0, brace: 0, motion: 0, pace: 0, takeoff: 0 };
  }
  x -= h * (0.27 * smooth(1.235, 1.68, t) + 1.32 * clamp((t - 1.97) / 1.28));
  x -= h * 0.18 * smooth(4.32, 4.93, t);
  x += h * 0.41 * smooth(4.94, 5.41, t);
  x -= h * 0.08 * smooth(5.41, 5.62, t);
  x += h * 0.87 * smooth(5.56, 6.38, t);
  x += h * 0.42 * clamp((t - 6.02) / 1.06);
  x += h * 1.04 * pow(clamp((t - 6.25) / 0.87), 2);
  const flight = clamp((t - 6.83) / 1.18);
  x += (screen + 1.6 * h - x0 - w * 0.555 - h * 1.09) * pow(flight, 2.44);
  const float = clamp((t - 6.97) / 1.02);
  lift += sin(PI * float) * 94 + float * float * 7;
  return { x, lift, behind, wind, grip, brace, motion, pace, takeoff };
}
// Stroke each gust as an independent, tapered run along a bent streamline.
function windLines(c, t, layout) {
  const { h, w, x0, screen, dark, small } = layout;
  if (t < 2.88 || t > 8.2) return;
  c.save();
  const ink = dark ? '#ded9bb' : small ? '#a14337' : '#ffedd2';
  const tracks = [
    [2.91, 1.12, -0.63, 1.05, 0.48, 0.105, 0],
    [3.06, 1.03, -0.39, 0.68, 0.39, 0.07, 0],
    [3.33, 1.06, -0.88, 1.4, 0.51, 0.035, 0],
    [3.84, 1.28, -0.48, 1.08, 0.4, 0.081, 1],
    [4.13, 0.97, -0.2, 0.83, 0.37, 0.025, 0],
    [4.66, 1.0, -0.8, 1.41, 0.56, 0.052, 0],
    [4.75, 0.97, -0.68, 0.64, 0.36, 0.065, 0],
    [5.15, 1.22, -0.39, 1.35, 0.49, 0.11, 1],
    [5.57, 0.98, -0.84, 1.46, 0.57, 0.062, 0],
    [5.68, 0.89, -0.67, 0.62, 0.48, 0.062, 0],
    [6.12, 1.18, -0.34, 1.26, 0.44, 0.038, 0],
    [6.32, 0.94, -0.83, 1.35, 0.56, 0.081, 1],
    [6.56, 1.03, -0.61, 1.31, 0.57, 0.073, 0],
    [6.7, 1.02, -0.91, 1.89, 0.63, 0.083, 0],
    [6.88, 1.06, -0.33, 1.65, 0.53, 0.04, 0],
    [7.03, 1.09, -0.73, 1.41, 0.44, 0.075, 0],
  ];
  for (const [a, dt, y, span, alpha, amp, curl] of tracks) {
    const u = (t - a) / dt;
    if (u <= 0 || u >= 1) continue;
    c.globalAlpha = alpha * wave(u, 0, 0.24, 0.7, 1);
    const H = h * (small ? 1.06 : 1),
      reach = min(w * 0.47, H * 3.1);
    const start = a < 5 ? x0 + 0.55 * w - h * 1.58 : x0 + 0.55 * w - h * 1.33 + h * max(0, a - 5.3) * 0.84;
    const left = start - reach,
      right = a > 6.54 ? screen + h * 1.5 : start + reach * 1.38;
    const len = span * H * (0.4 + 0.68 * sin(u * PI));
    const head = mix(left, right, u);
    const pt = r => {
      const q = (head - (1 - r) * len - start) / h;
      let X = start + q * h,
        Y = H * (y + amp * sin(q * 2.35 + a * 3) - 0.033 * q);
      if (curl) {
        const v = clamp((q + 1.91) / 1.21);
        X += H * 0.217 * sin(TAU * v);
        Y += H * 0.135 * (cos(TAU * v) - 1);
      }
      return [X, Y];
    };
    c.fillStyle = ink;
    c.beginPath();
    for (let edge of [1, -1])
      for (let i = 0; i <= 36; i++) {
        const r = edge > 0 ? i / 36 : 1 - i / 36,
          [X, Y] = pt(r);
        c.lineTo(X, Y + edge * max(0.73, H * 0.011) * pow(max(0, sin(PI * r)), 0.58));
      }
    c.closePath();
    c.fill();
  }
  c.restore();
}

export function paint(c, t, layout) {
  const p = poseAt(t, layout),
    { h, dark } = layout,
    s = h / 528;
  const { x, lift, behind, wind, grip, brace, motion, pace, takeoff } = p;
  const ink = dark ? '#131a34' : '#191a32';
  const white = dark ? '#efe6d6' : '#fff6e2';
  const wool = dark ? '#e4decb' : '#fff3da';
  const sea = dark ? '#37769a' : '#28698b';
  const steel = dark ? '#b9bac6' : '#cbcbd0';
  const navy = dark ? '#324d7b' : '#233e6a';
  const blue = dark ? '#52779e' : '#334f7d';
  const yellow = '#ffb329';
  const fill = (d, col, line = ink, width = 8) => {
    const q = typeof d == 'string' ? new Path2D(d) : d;
    if (col) {
      c.fillStyle = col;
      c.fill(q);
    }
    if (line && width) {
      c.strokeStyle = line;
      c.lineWidth = width;
      c.stroke(q);
    }
    return q;
  };
  const stroke = (d, col = ink, width = 6) => fill(d, null, col, width);
  function oval(X, Y, rx, ry, col, angle = 0) {
    c.beginPath();
    c.ellipse(X, Y, rx, ry, angle, 0, TAU);
    c.fillStyle = col;
    c.fill();
  }
  function pivot(X, Y, angle) {
    c.translate(X, Y);
    c.rotate(angle);
    c.translate(-X, -Y);
  }
  function fade(a) {
    c.globalAlpha *= clamp(a);
  }
  function vecPath(points) {
    const q = new Path2D();
    q.moveTo(...points[0]);
    for (const v of points.slice(1)) q.lineTo(...v);
    q.closePath();
    return q;
  }
  const bob = 18 * motion * pow(sin(pace), 2);
  const landing = 36 * puff(t, 1.718, 0.066) - 9 * puff(t, 1.853, 0.067);
  const inhale = 5 * sin(5 * t) + 4 * sin(t * 2.3);
  const alarm = puff(t, 3.66, 0.118),
    press = puff(t, 4.21, 0.19),
    squish = puff(t, 6.89, 0.11);
  const crouch = landing + 16 * brace + 11 * press - 20 * alarm + 18 * squish - bob - inhale;
  const lean =
    0.131 -
    0.108 * brace -
    0.087 * wind +
    0.032 * motion * sin(pace + 0.16) +
    0.035 * puff(t, 3.67, 0.18) +
    0.115 * takeoff -
    0.019 * brace * sin(14 * t);
  const peek = 1 - wave(t, 1.26, 1.59, 8.07, 8.25);
  const headNod =
    -0.094 +
    0.12 * brace -
    0.16 * peek +
    0.032 * motion * sin(2 * pace - 0.82) -
    0.152 * puff(t, 0.99, 0.14) +
    0.13 * alarm -
    0.09 * press -
    0.14 * puff(t, 9.07, 0.16) +
    0.045 * brace * sin(11 * t) -
    0.075 * puff(t, 1.74, 0.11) +
    0.145 * puff(t, 2.93, 0.32);
  const billow = 0.21 * wind + 0.11 * puff(t, 3.82, 0.129);
  const hatAngle =
    0.05 * sin(5.5 * t - 0.57) - 0.075 - 0.044 * brace + billow * (1 - grip) + 0.045 * motion * sin(2 * pace - 1.4);
  const blink = [0.815, 1.726, 3.26, 4.08, 5.305, 6.81, 8.988, 9.216].reduce((v, k) => max(v, puff(t, k, 0.045)), 0);
  const eyelid = clamp(0.63 * brace + 1.1 * blink + 0.24 * press + 0.3 * takeoff);
  const hop = wave(t, 1.245, 1.489, 1.55, 1.672);
  if (t <= 0.1 || t >= 9.915) return;
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';
  windLines(c, t, layout);
  if (behind) {
    c.beginPath();
    c.rect(0, -h * 1.65, layout.screen, h * 1.65);
    c.clip();
  } else {
    c.save();
    const f = clamp((layout.x0 + layout.w - x) / (0.5 * h));
    fade(f * (1 - 0.79 * clamp(lift / 92)) * smooth(1.45, 1.7, t));
    oval(x, 1.15, h * 0.307, Math.max(1.3, h * 0.026), dark ? '#0008' : '#80342340');
    oval(x + 0.03 * h, 0.65, h * 0.196, Math.max(0.7, h * 0.015), dark ? '#000b' : '#60352b47');
    c.restore();
  }
  c.translate(x, -lift * s);
  c.scale(s, s);
  c.translate(-325, -626);

  // Two alternating weight-bearing feet. During a stride the planted foot moves
  // backwards in local coordinates by the full length of that stride.
  function foot(near) {
    const a = pace + (near ? 0 : PI);
    const ph = (a / PI + 2) % 2;
    const swing = ph < 1 ? sin(PI * ph) * (0.59 + 0.63 * ph) : 0;
    const along = ph < 1 ? cos(PI * ph) : 2 * ph - 3;
    let X = 325 + (near ? 53 : -46) * (1 - motion * 0.77) + motion * (along * (87 + 18 * brace));
    let Y = 607 - motion * swing * (38 + brace * 18);
    let pitch = motion * (ph < 1 ? 0.83 * wave(ph, 0.27, 0.68, 0.75, 1) - 0.37 * puff(ph, 0.2, 0.11) : 0);
    if (hop > 0 || takeoff > 0) {
      const air = max(hop, takeoff);
      X = mix(X, 325 + (near ? 107 : -136) + 22 * sin(t * 23), air);
      Y = mix(Y, near ? 582 + 18 * cos(t * 22) : 567 + 12 * cos(t * 22 + PI), air);
      pitch = mix(pitch, near ? -0.6 + 0.32 * cos(t * 25) : 0.69 + 0.31 * sin(t * 25), air);
    }
    const root = near ? 364 : 287,
      top = 489 + crouch,
      kneeX = mix(root, X, 0.48) + 9,
      kneeY = (top + Y) / 2;
    const footColor = near ? yellow : '#f29c1c';
    const stem = `M${root - 11} ${top} Q${kneeX - 9} ${kneeY} ${X - 10} ${Y} L${X + 10} ${Y} Q${kneeX + 11} ${kneeY} ${root + 10} ${top}Z`;
    fill(stem, footColor, ink, 8);
    c.save();
    c.translate(X, Y);
    c.rotate(pitch);
    fill(
      'M-10 -6 Q-10 -1 -26 2 Q-66 10 -71 23 Q-67 27 -53 24 Q-34 19 -23 28 Q-19 30 -11 26 Q8 19 34 22 C52 23 43 12 27 5 Q10 -3 10 -8',
      footColor,
      ink,
      8
    );
    fill('M-56 20 Q-14 3 -8 5 L-22 22 Q-28 15 -56 20 M-11 20 L6 6 33 17 Q14 14 -11 20', '#d7771a', null);
    c.restore();
  }
  foot(false);
  foot(true);
  c.save();
  c.translate(0, crouch);
  pivot(325, 495, lean);
  c.translate(0, 515);
  c.scale(1 + landing * 0.0009, 1 - landing * 0.0011);
  c.translate(0, -515);

  // Far wing, turning from a folded wing behind the back to a hand on the cap.
  function raisedWing(tips) {
    c.save();
    const angle = -1.42 * (1 - grip) - 0.047 * puff(t, 4.18, 0.065);
    const reach = 0.122 + 0.878 * Math.sqrt(grip);
    c.translate(215, 399);
    c.scale(reach, reach);
    c.translate(-215, -399);
    pivot(200, 414, angle);
    if (tips) {
      if (grip < 0.88) {
        c.restore();
        return;
      }
      fade(smooth(0.88, 0.994, grip));
      c.beginPath();
      c.rect(-30, 60, 350, 145);
      c.clip();
    }
    fill(
      'M207 430 C109 408 26 321 31 246 C32 181 126 116 189 127 Q223 128 232 147 Q227 164 192 159 Q212 181 158 184 Q177 200 118 211 C84 250 128 307 219 323 Z',
      steel
    );
    fill(
      'M39 255 C40 193 141 117 197 132 Q228 138 226 149 L184 157 Q207 173 151 180 Q173 197 98 215 Q60 227 39 255',
      white,
      null
    );
    fill(
      'M196 131 Q214 144 202 154 L224 153 229 144Z M150 150 Q178 154 182 172 L204 166 Q198 151 150 150 M122 178 Q147 181 139 201 L161 193 Q162 182 122 178',
      ink,
      null
    );
    stroke('M52 248 Q72 218 117 210 M124 178 Q156 176 177 181 M158 149 Q186 148 193 159', ink, 5);
    c.restore();
  }
  raisedWing(false);
  // Wing tips, far tail and a plump breast.
  fill('M350 392 Q474 376 577 468 Q576 477 524 469 L427 469Z', '#998e88');
  fill('M359 397 Q496 380 568 461 L519 451Z', ink, null);
  fill('M503 419 Q543 437 521 441 Q507 442 503 419 M538 447 L558 459 L540 455Z', white, null);
  fill(
    'M183 299 Q156 341 157 397 C152 458 201 524 278 537 L271 541 Q316 546 368 549 L380 553 L381 547 L396 554 L398 546 Q422 552 425 541 L421 537 Q448 526 468 514 L465 511 Q506 510 541 492 C476 457 434 366 361 322 Q316 270 183 299Z',
    white
  );
  fill(
    'M183 368 C151 419 185 492 258 516 Q342 550 415 531 Q477 502 489 499 Q399 525 333 517 C245 503 183 451 183 368Z',
    dark ? '#d8cbb9' : '#f4e3c9',
    null
  );
  fill('M160 398 Q156 339 200 326 L351 308 L427 371 Q300 369 243 392 Q192 410 160 398Z', '#decdb7', null);
  c.save();
  pivot(295, 357, -0.12 * hop - 0.058 * motion * sin(pace) - 0.33 * takeoff - 0.07 * brace * (1 + sin(11 * t)));
  fill(
    'M273 332 C331 270 404 335 465 388 Q490 410 525 434 Q567 469 582 484 Q588 504 476 492 C383 481 298 451 276 389 C266 363 259 352 273 332Z',
    steel
  );
  fill('M274 334 Q354 283 452 384 Q378 337 318 340 Q292 342 278 373Z', '#e7e5df', null);
  fill(
    'M279 386 Q315 436 380 449 C335 414 355 404 402 429 L459 438 Q423 410 395 397 Q446 413 483 430 L529 458 C466 492 301 465 279 386Z',
    '#b6b7c1',
    null
  );
  fill(
    'M350 448 Q381 466 407 467 L376 446 Q429 478 447 465 L410 437 Q454 466 472 450 L429 413 Q485 450 489 431 L461 389 Q507 418 553 461 Q587 482 577 490 Q506 504 422 481Z',
    ink,
    null
  );
  fill(
    'M477 484 Q481 467 507 480 Q520 494 494 488Z M501 453 Q519 453 532 469 Q529 482 511 468Z M506 421 Q535 439 527 443 Q514 446 506 421Z',
    white,
    null
  );
  stroke('M282 387 Q295 414 320 429 M407 353 Q431 367 464 391 M418 363 L451 383', ink, 4.2);
  c.restore();
  // Scarf ends. Integrating a changing tangent keeps every stripe the same
  // length as the breeze travels from the knot out to the fringes.
  function ribbon(front) {
    const delayed = windAt(t - 0.05),
      phase = front ? 0 : 1.55;
    const len = (front ? 277 : 250) + clamp(delayed) * (front ? 25 : 16),
      count = 42;
    const strand = front ? 305 : 274,
      left = [],
      right = [],
      mid = [];
    let X = 343,
      Y = strand,
      lastAngle;
    for (let j = 0; j <= count; j++) {
      const u = j / count;
      const gust = clamp(windAt(t - u * 0.14));
      const waveAngle = 0.42 * sin(16.1 * t - 8.6 * u + phase) + 0.19 * sin(24.4 * t - 7.5 * u + 0.7 * phase);
      const fall =
        (front ? 1.27 : 0.89) +
        0.34 * sin(u * 3.1 - 0.72) +
        0.135 * sin(t * 4.77 - 3 * u) -
        0.12 * motion * sin(pace - u * 2);
      let direction =
        mix(fall, front ? 0.12 : -0.224, gust) +
        gust * (0.25 + 0.75 * u) * waveAngle -
        0.34 * puff(t - 0.16 * u, 3.83, 0.21) +
        0.16 * hop * sin(t * 15 - u * 3) -
        0.14 * brace * sin(10.1 * t - 5 * u);
      direction -= lean;
      const r = (front ? 24 : 21) + u * 3 + 1.5 * sin(6.6 * u);
      const dx = -sin(direction) * r,
        dy = cos(direction) * r;
      left.push([X + dx, Y + dy]);
      right.push([X - dx, Y - dy]);
      mid.push([X, Y]);
      lastAngle = direction;
      if (j < count) {
        X += (len / count) * cos(direction);
        Y += (len / count) * sin(direction);
      }
    }
    const border = vecPath(left.concat(right.slice().reverse()));
    const dk = front ? sea : '#215679';
    const lt = front ? wool : '#f0dfc0';
    fill(border, dk, null);
    c.save();
    c.clip(border);
    for (let i = 5; i < count; i += 11) {
      const end = min(i + 5, count);
      fill(vecPath(left.slice(i, end + 1).concat(right.slice(i, end + 1).reverse())), lt, null);
    }
    fill(vecPath(left.concat(mid.slice().reverse())), '#14163715', null);
    c.restore();
    fill(border, null, ink, 7.5);
    c.save();
    c.translate(X, Y);
    c.rotate(lastAngle);
    for (let i = -2; i <= 2; i++) {
      const d = 10 * i,
        tail = 25 + 5 * cos(16 * t + i) + 4 * cos(2 * i);
      const fringe = `M-2 ${d} Q10 ${d * 1.14} ${tail} ${d * 1.34 + 5 * sin(t * 17 + i)}`;
      stroke(fringe, ink, 11);
      stroke(fringe, dk, 5);
    }
    c.restore();
  }
  ribbon(false);
  ribbon(true);

  // Bill, cheek and expression.
  c.save();
  pivot(244, 297, headNod);
  fill('M150 345 Q110 287 148 221 Q181 177 327 216 L345 271 Q316 333 248 351Z', white);
  fill('M137 242 Q208 208 319 280 L337 249 Q252 189 148 225Z', '#e7d4be', null);
  fill(
    'M154 259 Q97 264 77 284 Q65 298 69 311 Q72 315 86 305 Q126 293 153 300 Q165 289 192 286 Q171 281 154 259Z',
    yellow,
    ink,
    8
  );
  fill('M81 287 Q119 267 154 268 L164 276 Q119 273 81 287', '#ffdc78', null);
  fill('M91 300 Q89 275 72 298 L71 309Z', '#e65428', null);
  stroke('M108 281l4 -3 M153 299l7 4', ink, 4.5);
  c.save();
  c.translate(199, 260 + eyelid * 4 - 4 * alarm);
  if (blink < 0.79) {
    oval(0, 0, 10.7 + 2 * alarm, max(1.7, (12 + 3 * alarm - 3 * brace) * (1 - blink)), ink);
    if (eyelid < 0.49) oval(-3.1, -3.3, 2.4, 2.4, '#fffefa');
  }
  if (eyelid > 0.05) {
    c.save();
    fade(eyelid * 1.44);
    stroke(blink > 0.73 ? 'M-12 -1 Q-2 7 12 -3' : 'M-14 -2 Q-6 -3 16 -9', ink, 6.6);
    c.restore();
  }
  c.restore();
  // Ribbed navy cap and pom-pom.
  c.save();
  pivot(252, 236, hatAngle);
  fill('M141 223 C153 125 266 106 316 147 Q349 179 347 234 L329 245Z', navy, ink, 9);
  fill('M155 188 Q198 114 299 140 Q224 139 190 190Z', blue, null);
  for (let i = 0; i < 8; i++) {
    const u = i / 7,
      x1 = 153 + u * 191;
    stroke(
      `M${x1} ${200 + u * u * 35} Q${153 + u * 193} ${166 - 14 * sin(PI * u)} ${275 + u * 33} ${134 + 8 * u}`,
      '#101f42',
      5
    );
  }
  c.save();
  c.translate(303, 151);
  c.rotate(0.08 * sin(10 * t) + 0.21 * motion * sin(2 * pace - 1.6) + 0.25 * wind + 0.1 * brace * sin(18 * t));
  c.translate(16, -17);
  const tuft = new Path2D();
  for (let k = 0; k <= 54; k++) {
    const u = (k * TAU) / 54,
      r = 34 + 3.1 * cos(19 * u) + 2 * cos(7 * u);
    tuft.lineTo(cos(u) * r, sin(u) * r * 0.94);
  }
  tuft.closePath();
  fill(tuft, blue, ink, 7.2);
  for (let i = 0; i < 11; i++) {
    const u = (i * TAU) / 11;
    stroke(
      `M${cos(u) * 27} ${sin(u) * 27} Q${cos(u - 0.5) * 12} ${sin(u - 0.5) * 14} -5 16`,
      i > 4 && i < 9 ? '#4b6591' : navy,
      5
    );
  }
  c.restore();
  const cuff = fill(
    'M137 232 Q129 209 149 185 C182 176 267 187 337 212 Q364 222 354 255 Q350 268 331 268 Q245 221 152 232 Q142 238 137 232Z',
    navy,
    ink,
    9
  );
  c.save();
  c.clip(cuff);
  for (let i = 0; i <= 10; i++) {
    const X = 145 + 20 * i,
      Y = 171 + i * 1.05 + i * i * 0.31;
    stroke(`M${X + 9} ${Y} q-2 46 -20 77`, '#111f3d', 6.9);
    stroke(`M${X + 15} ${Y} q-1 35 -11 56`, blue, 4.4);
  }
  c.restore();
  fill(cuff, null, ink, 8);
  if (dark) stroke('M157 175 Q216 112 287 135 M320 147 Q348 172 348 221', '#6587a7', 4);
  c.restore();
  c.restore();

  // Loops around the neck. The wing's feather tips sit on the cap.
  const wrap = fill(
    'M147 332 Q183 339 260 296 Q308 271 341 266 C356 263 369 275 363 288 Q384 304 369 316 Q338 325 274 357 Q217 387 160 392 Q140 388 145 367 Q128 351 147 332Z',
    sea,
    ink,
    8
  );
  c.save();
  c.clip(wrap);
  fill(
    'M157 321 Q163 373 185 405 L221 397 Q193 356 191 308Z M221 296 Q225 335 252 378 L289 368 Q266 324 256 289Z M288 273 Q292 301 319 348 L353 330 Q326 285 323 256Z',
    wool,
    null
  );
  fill('M133 344 Q160 370 261 323 Q352 273 365 296 L391 301 Q382 364 148 400Z', '#0a2e5116', null);
  c.restore();
  fill(wrap, null, ink, 8.5);
  raisedWing(true);
  c.restore();
  c.restore();
}
