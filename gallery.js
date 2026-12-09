(() => {
  const viewer = document.querySelector('#viewer');
  const links = [...document.querySelectorAll('[data-gallery]')];
  if (!viewer || typeof viewer.showModal !== 'function' || !links.length) return;

  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('#viewer-caption');
  const count = viewer.querySelector('#viewer-count');
  const close = viewer.querySelector('[data-close]');
  let index = 0;
  let opener;

  function show(next) {
    index = (next + links.length) % links.length;
    const link = links[index];
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    caption.textContent = link.dataset.viewTitle;
    count.textContent = `${index + 1} / ${links.length}`;
  }

  links.forEach((link, position) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      show(position);
      viewer.showModal();
    });
  });
  close.addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
  viewer.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
  viewer.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('click', (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => opener?.focus({ preventScroll: true }));
})();
