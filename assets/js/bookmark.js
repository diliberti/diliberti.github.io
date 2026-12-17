// The links and drawings are rendered by Jekyll. Hover briefly opens the
// bookmark. Clicking or using the keyboard keeps it open while choosing.
(() => {
  const nav = document.querySelector('.bookmark');
  const ribbon = nav.querySelector('.bookmark__ribbon');
  const button = nav.querySelector('button');
  const list = nav.querySelector('#bookmark-links');
  const links = Array.from(list.querySelectorAll('a'));
  const coarse = matchMedia('(pointer: coarse)');
  let held = false;
  let timer;

  function position() {
    // When the top of the card scrolls away, keep the tab in the wide margin.
    const pinned = innerWidth >= 1000 && nav.parentElement.getBoundingClientRect().top < 28;
    nav.classList.toggle('pinned', pinned);
    if (list.inert) return;

    // On short screens the links scroll inside the ribbon.
    const room = Math.max(106, innerHeight - Math.max(0, ribbon.getBoundingClientRect().top) - 9);
    const trim = 42; // handle, divider and bottom padding
    const row = Math.min(coarse.matches ? 44 : 37, Math.max(31, Math.floor((room - trim) / links.length)));
    ribbon.style.setProperty('--row', row + 'px');
    ribbon.style.setProperty('--length', Math.min(room, links.length * row + trim) + 'px');
  }

  function show(open, keep = false) {
    clearTimeout(timer);
    held = open && keep;
    button.setAttribute('aria-expanded', String(open));
    list.inert = !open;
    if (open) {
      list.scrollTop = 0;
      position();
    }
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
    event.preventDefault();
    if (list.inert) show(true, true);
    const link = links[next % links.length];
    link.focus({ preventScroll: true });
    if (link.offsetTop < list.scrollTop) list.scrollTop = link.offsetTop;
    if (link.offsetTop + link.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = link.offsetTop + link.offsetHeight - list.clientHeight;
    }
  });

  nav.hidden = false;
  position();
  window.addEventListener('scroll', position, { passive: true });
  window.addEventListener('resize', position);
})();
