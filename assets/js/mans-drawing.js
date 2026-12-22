// Shared drawing tools for Måns. Each scene supplies the poses and timing.
const { sin, cos, PI, min } = Math;
export const TAU = 2 * PI;
export { clamp, mix, smooth, wave, puff };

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
export function brushes(c, dark) {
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

  function foot(near, X, Y, pitch, crouch) {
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

  function breast() {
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
  }

  function wing(angle) {
    c.save();
    pivot(295, 357, angle);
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
  }
  // Scarf ends. Integrating a changing tangent keeps every stripe the same
  // length as the breeze travels from the knot out to the fringes.

  function ribbon(t, front, X, Y, len, angle) {
    const left = [],
      right = [],
      mid = [],
      count = 42;
    let lastAngle;
    for (let j = 0; j <= count; j++) {
      const u = j / count;
      const direction = angle(u);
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

  function bill() {
    fill(
      'M154 259 Q97 264 77 284 Q65 298 69 311 Q72 315 86 305 Q126 293 153 300 Q165 289 192 286 Q171 281 154 259Z',
      yellow,
      ink,
      8
    );
    fill('M81 287 Q119 267 154 268 L164 276 Q119 273 81 287', '#ffdc78', null);
    fill('M91 300 Q89 275 72 298 L71 309Z', '#e65428', null);
    stroke('M108 281l4 -3 M153 299l7 4', ink, 4.5);
  }
  // Ribbed navy cap and pom-pom.

  function cap(hatAngle, bounce) {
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
    c.rotate(bounce);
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
  }

  function collar() {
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
  }
  return {
    c,
    dark,
    ink,
    white,
    wool,
    sea,
    steel,
    yellow,
    fill,
    stroke,
    oval,
    pivot,
    fade,
    foot,
    breast,
    wing,
    ribbon,
    bill,
    cap,
    collar,
  };
}
