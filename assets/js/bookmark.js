// The links and drawings are rendered by Jekyll. Hover briefly opens the
// bookmark. Clicking or using the keyboard keeps it open while choosing.
(() => {
  const nav = document.querySelector('.bookmark');
  const ribbon = nav.querySelector('.bookmark__ribbon');
  const button = nav.querySelector('button');
  const handle = button.querySelector('span');
  const list = nav.querySelector('#bookmark-links');
  const links = Array.from(list.querySelectorAll('a'));
  const coarse = matchMedia('(pointer: coarse)');
  let held = false;
  let timer;

  function fitRibbon() {
    const top = ribbon.getBoundingClientRect().top;
    // Once the semicircle is off screen, close the links below it too.
    if (top + handle.offsetHeight <= 0) return false;

    // On short screens the links scroll inside the ribbon.
    const room = Math.max(106, innerHeight - Math.max(0, top) - 9);
    const trim = 42; // handle, divider and bottom padding
    const row = Math.min(coarse.matches ? 44 : 37, Math.max(31, Math.floor((room - trim) / links.length)));
    ribbon.style.setProperty('--row', row + 'px');
    ribbon.style.setProperty('--length', Math.min(room, links.length * row + trim) + 'px');
    return true;
  }

  function show(open, keep = false) {
    clearTimeout(timer);
    if (open) open = fitRibbon();
    held = open && keep;
    button.setAttribute('aria-expanded', String(open));
    list.inert = !open;
    if (open) list.scrollTop = 0;
    nav.classList.toggle('open', open);
  }

  ribbon.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch' || event.buttons) return;
    clearTimeout(timer);
    if (list.inert) show(true);
  });
  ribbon.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch' && !held) timer = setTimeout(() => show(false), 230);
  });
  button.addEventListener('click', () => show(!held, true));
  list.addEventListener('focusin', () => {
    clearTimeout(timer);
    held = true;
  });

  function dismiss(event) {
    if (!list.inert && !nav.contains(event.target)) show(false);
  }
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !list.inert) {
      if (nav.contains(document.activeElement)) button.focus({ preventScroll: true });
      show(false);
    }
  });

  nav.addEventListener('keydown', event => {
    const index = links.indexOf(event.target);
    let next;
    switch (event.key) {
      case 'ArrowDown': next = index + 1; break;
      case 'ArrowUp': next = index <= 0 ? links.length - 1 : index - 1; break;
      case 'Home': next = 0; break;
      case 'End': next = links.length - 1; break;
      default: return;
    }
    if (list.inert) show(true, true);
    if (list.inert) return; // Let the page handle the key when the tab is out of view.
    event.preventDefault();
    const link = links[next % links.length];
    link.focus({ preventScroll: true });
    if (link.offsetTop < list.scrollTop) list.scrollTop = link.offsetTop;
    if (link.offsetTop + link.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = link.offsetTop + link.offsetHeight - list.clientHeight;
    }
  });

  function refit() {
    if (!list.inert && !fitRibbon()) show(false);
  }

  nav.hidden = false;
  window.addEventListener('scroll', refit, { passive: true });
  window.addEventListener('resize', refit);
})();
