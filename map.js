const dialog = document.querySelector('#map');
if (dialog && typeof dialog.showModal === 'function') {
  const frame = dialog.querySelector('iframe');
  for (const link of document.querySelectorAll('[data-map]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
      if (!frame.hasAttribute('src')) frame.src = frame.dataset.src;
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
}
