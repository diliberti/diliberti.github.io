// Four optional visitors. All sizes below are relative to the original drawings.
(() => {
  const scale = 0.8;
  const chance = 1 / 10;
  const wait = { home: [12, 18], research: [15, 15], teaching: [16, 22], about: [12, 18] };
  const scene = document.currentScript.dataset.snark;
  const [min, max] = wait[scene];
  const key = 'diliberti.snarks';
  const night = matchMedia('(prefers-color-scheme: dark)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const contrast = matchMedia('(forced-colors: active)');

  // Draw once per page and allow just one actual sighting per tab visit.
  // Leaving during the wait still gives the next page a chance.
  const read = () => {
    try {
      const v = JSON.parse(sessionStorage.getItem(key));
      if (Array.isArray(v?.tried) && Date.now() - v.last < 30 * 60 * 1000) return v;
    } catch { /* Storage is optional. */ }
    return { tried: [], seen: false };
  };
  function save(visit) {
    visit.last = Date.now();
    try { sessionStorage.setItem(key, JSON.stringify(visit)); } catch { /* Private browsing. */ }
  }

  if (contrast.matches) return;
  const visit = read();
  const tried = visit.tried.includes(scene);
  if (!tried) visit.tried.push(scene);
  save(visit);
  if (tried || visit.seen || Math.random() >= chance) return;

  // Fetch the drawings only on the rare visits that use them.
  const drawing = import('./snark-art.js');
  const picture = document.querySelector('.card__image img');
  const loaded = picture && !picture.complete
    ? new Promise(resolve => {
        picture.addEventListener('load', resolve, { once: true });
        picture.addEventListener('error', resolve, { once: true });
      })
    : null;
  Promise.all([drawing, loaded, document.fonts.ready]).then(([art]) => {
    if (picture && !picture.naturalWidth) return;
    const anchor = {
      home: picture,
      teaching: picture,
      research: document.querySelector('main details > summary'),
      about: document.querySelector('main p.centred')
    }[scene];
    if (anchor) play(art, anchor);
  }).catch(() => { /* An unavailable decoration must never interrupt the page. */ });

  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  function bounds(node) {
    const range = document.createRange();
    range.selectNodeContents(node);
    return range.getBoundingClientRect();
  }

  // Shrink the drawing around its point of contact, not around the SVG centre.
  function measure(anchor) {
    const small = document.documentElement.clientWidth <= 700;
    const box = anchor.getBoundingClientRect();
    let x, y, unit, route;
    let pinX = 120, pinY = 143;
    if (scene === 'home') {
      const last = document.querySelector('.card__info nav li:last-child');
      const room = last ? box.top - last.getBoundingClientRect().bottom - 4 : 0;
      unit = scale * (small ? clamp(room / 145, .256, .43) : .525);
      x = box.left + box.width * .63;
      y = box.top + .8;
    } else if (scene === 'teaching') {
      const card = anchor.closest('.card__wrapper').getBoundingClientRect();
      const start = card.left + (small ? 5 : 0);
      const space = box.left - start - (small ? 4 : 18);
      unit = scale * clamp(space / 240, .18, .49);
      x = start + pinX * unit;
      y = card.bottom - (small ? 9 : 0);
      pinY = 145;
      // The image stays full size. The last jump ends at pixel (43, 424)
      // of the existing 320 × 480 picture, even on a narrow phone.
      const edge = (box.left - start) / unit;
      const factor = box.width / (320 * unit);
      const floor = pinY + (box.bottom - y) / unit;
      route = { edge, factor, floor, perspective: factor * scale };
    } else if (scene === 'research') {
      const count = anchor.querySelector('.section-count');
      if (!count || !anchor.firstChild) return null;
      const gap = parseFloat(getComputedStyle(anchor).columnGap);
      const dot = bounds(anchor.firstChild).right + gap + 2;
      const room = count.getBoundingClientRect().left - gap - dot;
      if (room < 43) return null;
      unit = scale * clamp(room / 245, .22, .379);
      pinX = 188;
      // Match the five-pixel repeat and four-pixel offset of summary::before.
      x = dot + 5 * Math.floor(clamp(room * .675, 186 * unit, room - 44 * unit) / 5);
      y = box.top + box.height / 2 + 4;
    } else {
      const right = bounds(anchor).right;
      const gap = box.right - right;
      const beside = gap > 86;
      unit = scale * (beside ? .465 : Math.min(.315, box.width * .00108));
      x = beside ? right + gap * .49 : box.left + box.width * .815;
      y = beside ? box.bottom - 5 : box.top - 7;
      pinY = 148;
    }
    const top = route ? Math.min(-28, Math.floor(route.floor - 56 * route.factor - 100)) : 0;
    const width = route ? route.edge + 90 * route.factor + 32 : 240;
    return { left: scrollX + x - pinX * unit, baseline: scrollY + y, pinY, top, width, unit, route };
  }

  function play(art, anchor) {
    const stage = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    stage.setAttribute('class', 'snark-cameo');
    stage.setAttribute('aria-hidden', 'true');
    stage.setAttribute('focusable', 'false');
    stage.setAttribute('fill', 'none');
    stage.setAttribute('stroke-linecap', 'round');
    stage.setAttribute('stroke-linejoin', 'round');

    const duration = art.duration(scene);
    const ready = art.ready[scene];
    const pose = { r: 0, d: 0, x: 120, y: 110 };
    let delay = min + Math.random() * (max - min);
    let elapsed = 0, hold = 18, exit = 0;
    let near = false, returnDelay = 0, shown = false;
    let box, visible = false, stopped = false;
    let frame = 0, timer = 0, touch = 0, last = 0;

    function draw() {
      if (shown) stage.innerHTML = art.frame(scene, night.matches, pose);
    }

    // Keep his place in the run across orientation and layout changes.
    function adaptRun(from, to) {
      if (!from || !to || elapsed <= 10.77 || elapsed >= duration) return;
      const a = art.arrival(from), b = art.arrival(to);
      if (elapsed >= a.touchdown) elapsed = Math.min(duration, b.touchdown + elapsed - a.touchdown);
      else if (elapsed >= a.takeoff) {
        elapsed = b.takeoff + (elapsed - a.takeoff) * (b.touchdown - b.takeoff) / (a.touchdown - a.takeoff);
      } else elapsed = 10.77 + (elapsed - 10.77) * (b.takeoff - 10.77) / (a.takeoff - 10.77);
      pose.r = elapsed;
    }

    function place() {
      box = measure(anchor);
      if (!box || !box.unit) return stop();
      const { left, baseline, unit, top, width, pinY, route } = box;
      adaptRun(pose.route, route);
      pose.route = route;
      stage.setAttribute('viewBox', [0, top, width, 180 - top].join(' '));
      Object.assign(stage.style, {
        left: left + 'px', top: baseline + (top - pinY) * unit + 'px',
        width: width * unit + 'px', height: (180 - top) * unit + 'px'
      });
      draw();
      visibility();
    }

    function visibility() {
      const base = box.baseline - scrollY;
      const inView = base - (box.pinY - 65) * box.unit >= 0 && base + 3 * box.unit <= innerHeight;
      const active = inView && !document.hidden && !contrast.matches;
      if (active === visible) return;
      visible = active;
      if (visible) wake();
      else {
        leave();
        cancelAnimationFrame(frame);
        clearTimeout(timer);
        frame = timer = 0;
      }
    }

    function advance(dt) {
      const still = reduced.matches;
      if (exit) {
        exit += dt / 3.5;
        if (exit >= 1 || still) return stop();
        pose.d = exit;
      } else if (near || pose.d > 0 || returnDelay > 0) {
        // Even a very short pass should finish the dive. Wait below the edge.
        if (near || (returnDelay > 0 && pose.d < 1)) {
          pose.d = still ? 1 : Math.min(1, pose.d + dt / .475);
        } else if (returnDelay > 0) {
          returnDelay = Math.max(0, returnDelay - dt);
        } else {
          if (!still && pose.d === 1 && elapsed > ready) {
            const escaped = pose.route && elapsed >= art.arrival(pose.route).touchdown;
            elapsed = pose.r = escaped ? duration : ready;
          }
          pose.d = still ? 0 : Math.max(0, pose.d - dt / 2.05);
        }
      } else if (still) {
        pose.r = scene === 'teaching' ? ready : scene === 'about' ? 6.89 : duration;
        if (scene !== 'about' && (hold -= dt) <= 0) return stop();
      } else if (elapsed < duration) {
        elapsed += dt;
        // Only the breaths repeat. Carry the last fraction of a frame over the join.
        if (scene === 'about' && elapsed >= duration) elapsed -= duration - ready;
        else elapsed = Math.min(elapsed, duration);
        pose.r = elapsed;
      } else {
        hold -= dt;
        if (hold <= 0) exit = .001;
      }
    }

    function tick(now) {
      frame = timer = 0;
      if (!visible || stopped) return;
      const dt = Math.min(.35, (now - last) / 1000);
      if (dt < 1 / 45 && !reduced.matches) {
        frame = requestAnimationFrame(tick);
        return;
      }
      last = now;
      if (!shown) {
        delay -= dt;
        if (delay > 0) return later(Math.min(180, 1000 * delay));
        const latest = read();
        if (latest.seen) return stop();
        latest.seen = true;
        save(latest);
        shown = true;
      }
      const { r, d } = pose;
      advance(dt);
      if (stopped) return;
      if (pose.r !== r || pose.d !== d) draw();
      if (near && pose.d === 1) return;
      if (!near && pose.d === 1 && returnDelay > 0) return later(90);
      if (!near && pose.d === 0 && !exit) {
        if (reduced.matches && scene === 'about') return;
        if (reduced.matches || elapsed === duration) return later(200);
      }
      frame = requestAnimationFrame(tick);
    }

    function later(ms) {
      timer = setTimeout(() => { frame = requestAnimationFrame(tick); }, ms);
    }

    function wake() {
      if (stopped || !visible) return;
      clearTimeout(timer);
      timer = 0;
      last = performance.now();
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function leave() {
      if (!near) return;
      near = false;
      returnDelay = .72;
      wake();
    }

    function pointer(event) {
      if (!shown || exit || !visible || (event.type === 'pointermove' && event.pointerType === 'touch')) return;
      const x = (event.pageX - box.left) / box.unit;
      const y = (event.pageY - box.baseline) / box.unit + box.pinY;
      const pad = Math.min(62, 12 / box.unit) + (near ? 22 : 0);
      const close = (u, v, w, h) => Math.hypot((x - u) / (w + pad), (y - v) / (h + pad)) <= 1;
      function hit() {
        if (scene === 'teaching') {
          const runner = art.runPosition(pose.r, pose.route);
          return close(49, 117, 51, 39) || close(135, 123, 36, 29) ||
            (pose.r < runner.gone && close(runner.x, runner.y, 27, 24));
        }
        if (scene === 'research') return close(62, 113, 60, 46) || close(149, 103, 63, 45);
        if (scene === 'about') return close(90, 116, 59, 46) || close(156, 102, 24, 28);
        return close(120, 116, 56, 41);
      }
      if (!hit()) return leave();
      if (!near) {
        pose.x = x;
        pose.y = y;
        near = true;
        returnDelay = 0;
        wake();
      }
      clearTimeout(touch);
      if (event.pointerType !== 'mouse') touch = setTimeout(leave, 950);
    }

    const observer = new ResizeObserver(place);
    const handlers = new AbortController();
    function on(target, type, fn) {
      target.addEventListener(type, fn, { passive: true, signal: handlers.signal });
    }

    function stop() {
      stopped = true;
      observer.disconnect();
      handlers.abort();
      cancelAnimationFrame(frame);
      clearTimeout(touch);
      clearTimeout(timer);
      stage.remove();
    }

    document.body.append(stage);
    observer.observe(document.querySelector('main'));
    observer.observe(anchor);
    on(window, 'resize', place);
    on(window, 'scroll', () => { leave(); visibility(); });
    on(window, 'blur', leave);
    on(document, 'visibilitychange', visibility);
    on(document, 'pointermove', pointer);
    on(document, 'pointerdown', pointer);
    on(document.documentElement, 'pointerleave', leave);
    on(night, 'change', draw);
    on(contrast, 'change', visibility);
    on(reduced, 'change', wake);
    place();
  }
})();
