// Keep links to individual projects and old bookmarks inside the reading guide usable.
function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  // A bookmarked topic can be inside a closed subject.
  let section = target.closest('details');
  while (section) {
    section.open = true;
    section = section.parentElement.closest('details');
  }
  target.scrollIntoView();
}

const readings = Array.from(document.querySelectorAll('details.reading, details.reading-topic'));
const button = document.querySelector('.reading-tools button');
if (button && readings.length) {
  function updateButton() {
    button.textContent = readings.every(section => section.open)
      ? 'Collapse all sections' : 'Expand all sections';
  }
  for (const section of readings) {
    section.addEventListener('toggle', updateButton);
  }
  button.hidden = false;
  updateButton();
  button.addEventListener('click', () => {
    const expand = readings.some(section => !section.open);
    for (const section of readings) section.open = expand;
    updateButton();
  });
}

// The same link can be followed again after manually closing its section.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) revealSection();
});
window.addEventListener('hashchange', revealSection);
revealSection();
