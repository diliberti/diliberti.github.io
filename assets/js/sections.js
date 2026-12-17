// The native details groups work without JS. Keep a single open path
// in older browsers too, and clear nested topics when changing sections.
const sections = Array.from(document.querySelectorAll('main details'));
const button = document.querySelector('.reading-tools button');

function closeOutside(target) {
  for (const section of sections) {
    if (section.open && !section.contains(target)) section.open = false;
  }
}

if (button) {
  const updateButton = () => { button.disabled = !sections.some(section => section.open); };
  for (const section of sections) section.addEventListener('toggle', updateButton);
  button.addEventListener('click', () => {
    closeOutside(null);
    sections[0].querySelector('summary').focus({ preventScroll: true });
  });
  button.hidden = false;
  updateButton();
}

function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  let section = target.closest('details');
  if (section) closeOutside(target);
  while (section) {
    section.open = true;
    section = section.parentElement.closest('details');
  }
  target.scrollIntoView();
}

document.addEventListener('click', event => {
  const summary = event.target.closest('main details > summary');
  if (summary) {
    closeOutside(summary);
    // Closing a long list above can move the selected heading off screen.
    requestAnimationFrame(() => {
      if (summary.getBoundingClientRect().top < 0) summary.scrollIntoView();
    });
    return;
  }
  // Following the same bookmark twice does not trigger hashchange.
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) revealSection();
});
window.addEventListener('hashchange', revealSection);
revealSection();
