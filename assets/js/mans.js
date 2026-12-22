// Home has a single optional visitor. Record the draw even on a quiet visit.
(() => {
  const chance = 0.30;
  const wait = 2; // Seconds with the perch in view.
  const key = 'diliberti.mans';
  const idle = 30 * 60 * 1000;
  const contrast = matchMedia('(forced-colors: active)');
  const picture = document.querySelector('.card__image img');
  if (contrast.matches || !picture) return;

  const now = Date.now();
  try {
    const last = Number(sessionStorage.getItem(key));
    sessionStorage.setItem(key, String(now));
    if (last > 0 && now - last < idle) return;
  } catch { /* Without storage, each page load gets one draw. */ }
  // Reuse the visit's draw. Each available scene has an equal share.
  const draw = Math.random();
  if (draw >= chance) return;
  const night = matchMedia('(prefers-color-scheme: dark)');
  const choice = Math.floor((draw / chance) * (night.matches ? 3 : 2));
  const nightShift = choice === 2;
  const scene = nightShift ? import('./mans-night-shift.js')
    : choice === 0 ? import('./mans-art.js') : import('./mans-lost-hat.js');

  const loaded = picture.complete ? null : new Promise(resolve => {
    picture.addEventListener('load', resolve, { once: true });
    picture.addEventListener('error', resolve, { once: true });
  });
  Promise.all([scene, loaded, document.fonts.ready]).then(([art]) => {
    if (picture.naturalWidth) play(art);
  }).catch(() => { /* An unavailable decoration must never interrupt the page. */ });

  function play(art) {
    const card = picture.closest('.card__wrapper');
    const lastLink = card.querySelector('.card__info nav li:last-child');
    const narrow = matchMedia('(max-width: 700px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.className = 'mans-cameo';
    canvas.setAttribute('aria-hidden', 'true');

    const observer = new ResizeObserver(place);
    const handlers = new AbortController();
    const options = { passive: true, signal: handlers.signal };
    let layout, baseline, above, ratio;
    let elapsed = -wait, since = null, frame = 0, timer = 0;

    // The card border is a pseudo-element. On phones use the gap above the
    // portrait instead, leaving the page layout and the links undisturbed.
    function place() {
      if (nightShift && !night.matches) return stop();
      pause();
      const small = narrow.matches;
      const box = (small ? picture : card).getBoundingClientRect();
      const inset = small ? 0 : parseFloat(getComputedStyle(card, '::before').top);
      baseline = scrollY + box.top + inset + (small ? .6 : .9);
      const screen = document.documentElement.clientWidth;
      const w = box.width - 2 * inset;
      const room = small ? box.top - lastLink.getBoundingClientRect().bottom : baseline;
      // Allow for the shooting star above Måns and the lantern glow below him.
      const h = Math.min(small ? 43 : 72, (room - 2) / (nightShift ? 1.39 : 1.27), w * .174);
      if (!(h > 0)) return stop();
      layout = { x0: box.left + scrollX + inset, w, h, screen, small };
      above = Math.ceil(nightShift ? Math.min(room - (small ? 1 : 0), h * 1.72) : h * 1.35);
      const height = above + Math.ceil(h * (nightShift ? 1.11 : .17));
      ratio = Math.max(2, Math.min(3, devicePixelRatio));
      canvas.width = Math.round(screen * ratio);
      canvas.height = Math.round(height * ratio);
      Object.assign(canvas.style, {
        left: '0', top: baseline - above + 'px', width: screen + 'px', height: height + 'px'
      });
      visibility();
    }

    function draw() {
      if (since === null) return;
      const t = elapsed + (performance.now() - since) / 1000;
      if (t >= art.duration) return stop();
      if (t < 0) return later(-t);
      if (!canvas.isConnected) document.body.append(canvas);
      ctx.resetTransform();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(ratio, 0, 0, ratio, 0, above * ratio);
      art.paint(ctx, reduced.matches ? art.still : t, { ...layout, dark: night.matches });
      if (reduced.matches) later(art.duration - t);
      else frame = requestAnimationFrame(draw);
    }

    function later(seconds) {
      timer = setTimeout(draw, seconds * 1000);
    }

    function pause() {
      if (since === null) return;
      elapsed += (performance.now() - since) / 1000;
      since = null;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    }

    function visibility() {
      const y = baseline - scrollY;
      if (document.hidden || y < layout.h * (nightShift ? 1.34 : 1) || y + 3 > innerHeight) return pause();
      if (since !== null || handlers.signal.aborted) return;
      since = performance.now();
      draw();
    }

    function stop() {
      pause();
      observer.disconnect();
      handlers.abort();
      canvas.remove();
    }

    observer.observe(card);
    observer.observe(picture);
    window.addEventListener('resize', place, options);
    window.addEventListener('scroll', visibility, options);
    window.addEventListener('pagehide', stop, options);
    document.addEventListener('visibilitychange', visibility, options);
    night.addEventListener('change', place, options);
    narrow.addEventListener('change', place, options);
    reduced.addEventListener('change', place, options);
    contrast.addEventListener('change', stop, options);
    place();
  }
})();
