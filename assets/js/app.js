const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');

document.addEventListener('click', event => {
  const open = menu.contains(event.target) && !nav.classList.contains('open');
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menu.click();
    menu.focus();
  }
});

for (const gallery of document.querySelectorAll('.videos')) {
  const cards = Array.from(gallery.children);
  let hovered = false;
  let previousTime = 0;
  let position = 0;
  let lastWritten = gallery.scrollLeft;
  let visible = false;

  for (const card of cards) {
    const duplicate = card.cloneNode(true);
    duplicate.tabIndex = -1;
    duplicate.setAttribute('aria-hidden', 'true');
    gallery.append(duplicate);
  }

  const firstDuplicate = gallery.children[cards.length];
  gallery.addEventListener('pointerenter', event => {
    hovered = event.pointerType === 'mouse' || event.pointerType === 'pen';
  });
  gallery.addEventListener('pointerleave', () => { hovered = false; });

  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  observer.observe(gallery);

  function animate(time) {
    const elapsed = Math.min(time - previousTime, 50);
    previousTime = time;

    if (!hovered && visible) {
      const loopWidth = firstDuplicate.getBoundingClientRect().left
        - cards[0].getBoundingClientRect().left;
      if (loopWidth > 0) {
        if (gallery.scrollLeft !== lastWritten) position = gallery.scrollLeft;
        position = (position + elapsed * 0.045) % loopWidth;
        gallery.scrollLeft = position;
        lastWritten = gallery.scrollLeft;
      }
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}
