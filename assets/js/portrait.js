(() => {
  const image = document.getElementById('beast');
  const night = image.closest('picture').querySelector('source');
  const dayStill = image.getAttribute('src');
  const nightStill = night.srcset;
  image.addEventListener('mouseenter', () => {
    night.srcset = night.dataset.hover || image.dataset.hover;
    image.src = image.dataset.hover;
  });
  image.addEventListener('mouseleave', () => {
    night.srcset = nightStill;
    image.src = dayStill;
  });
  image.addEventListener('error', () => {
    const hover = night.dataset.hover;
    if (hover && hover !== image.dataset.hover &&
        image.currentSrc === new URL(hover, document.baseURI).href) {
      night.dataset.hover = image.dataset.hover;
      night.srcset = image.matches(':hover') ? image.dataset.hover : nightStill;
    }
  });
})();
