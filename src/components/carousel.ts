const reader = document.querySelector<HTMLDialogElement>('.reader')!;
const reading = reader.querySelector<HTMLElement>('.reading')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let readerMotion: Animation | undefined;

function expandFrom(source: Element, target: HTMLElement) {
  if (reduced.matches) return;
  const start = source.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const x = start.left + start.width / 2 - end.left - end.width / 2;
  const y = start.top + start.height / 2 - end.top - end.height / 2;
  const scale = Math.min(start.width / end.width, start.height / end.height, 1);
  return target.animate([
    { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 0.35 },
    { transform: 'none', opacity: 1 },
  ], { duration: 320, easing: 'cubic-bezier(.3,0,.2,1)' });
}

function closeReader() {
  if (!readerMotion || reduced.matches) return reader.close();
  if (readerMotion.playbackRate < 0) return;
  readerMotion.onfinish = () => reader.close();
  readerMotion.reverse();
}

reader.querySelector('.back-to-cards')!.addEventListener('click', closeReader);
reader.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeReader();
});

function bindNavigation(dialog: HTMLDialogElement, move: (direction: number) => void) {
  dialog.querySelector<HTMLButtonElement>('.previous')!.onclick = () => move(-1);
  dialog.querySelector<HTMLButtonElement>('.next')!.onclick = () => move(1);
  dialog.onkeydown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  };
}

let swipeStart: Touch | undefined;
reader.addEventListener('touchstart', (event) => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : undefined;
});
reader.addEventListener('touchend', (event) => {
  if (!swipeStart) return;
  const dx = event.changedTouches[0].clientX - swipeStart.clientX;
  const dy = event.changedTouches[0].clientY - swipeStart.clientY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    reader.querySelector<HTMLButtonElement>(dx < 0 ? '.next' : '.previous')!.click();
  }
});

function cardRange(start: number, end: number) {
  return start === end ? String(start) : `${start}–${end}`;
}

for (const collection of document.querySelectorAll<HTMLElement>('.collection')) {
  const folder = collection.querySelector<HTMLButtonElement>('.folder')!;
  const dialog = collection.querySelector('dialog')!;
  const track = dialog.querySelector<HTMLElement>('.track')!;
  const cards = Array.from(track.querySelectorAll<HTMLElement>('.card'));
  const range = dialog.querySelector('.range')!;
  const wrap = (index: number) => (index + cards.length) % cards.length;
  let current: number;
  let first = 0;
  let step = 0;
  let pending = 0;
  let timer: number;
  let scrollTimer: number;

  function scheduleSlide() {
    clearTimeout(timer);
    const hovering = matchMedia('(hover: hover)').matches && track.matches(':hover');
    const paused = reduced.matches || reader.open || document.hidden || hovering || track.matches(':focus-within');
    range.setAttribute('aria-live', paused ? 'polite' : 'off');
    if (!dialog.open || paused) return;
    timer = window.setTimeout(() => slide(1), 6500);
  }

  function read(index: number) {
    current = wrap(index);
    const card = cards[current];
    if (reading.contains(document.activeElement)) reading.focus();
    reading.replaceChildren(...Array.from(card.children, child => child.cloneNode(true)));
    reading.querySelector('h3')!.id = 'reading-title';
    reading.querySelector('.more')!.remove();
    reader.querySelector('.range')!.textContent = `${current + 1} of ${cards.length}`;
    reading.scrollTop = 0;
  }

  // Leave one card before the visible row so either arrow can cross the loop.
  function position(index: number) {
    first = wrap(index);
    pending = 0;
    const visible = Math.round(track.clientWidth / step);
    cards.forEach((card, i) => {
      const slot = wrap(i - first + 1);
      card.style.order = String(slot);
      card.inert = slot === 0 || slot > visible;
    });
    track.scrollTo({ left: step, behavior: 'instant' });
    const end = first + visible;
    const shown = cardRange(first + 1, Math.min(end, cards.length));
    const wrapped = end > cards.length ? `, ${cardRange(1, end - cards.length)}` : '';
    range.textContent = `${shown}${wrapped} of ${cards.length}`;
  }

  function resize() {
    if (!dialog.open) return;
    step = cards[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    position(first + pending);
  }

  function slide(direction: number) {
    if (pending) position(first + pending);
    pending = direction;
    track.scrollTo({ left: (1 + direction) * step });
    scheduleSlide();
  }

  folder.addEventListener('click', () => {
    folder.setAttribute('aria-expanded', 'true');
    dialog.showModal();
    first = pending = 0;
    resize();
    scheduleSlide();
    for (const selector of ['.previous', '.next']) {
      reader.querySelector(selector)!.ariaLabel = dialog.querySelector(selector)!.ariaLabel;
    }
    bindNavigation(reader, (direction) => {
      position(first + direction);
      read(current + direction);
    });
    expandFrom(folder.querySelector('.preview')!, track);
  });

  track.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || event.target.closest('a')) return;
    const card = event.target.closest<HTMLElement>('.card');
    if (!card) return;
    const selection = window.getSelection();
    if (event.detail && selection?.type === 'Range' && card.contains(selection.anchorNode)) return;
    clearTimeout(timer);
    read(cards.indexOf(card));
    reader.showModal();
    readerMotion = expandFrom(card, reader);
  });

  bindNavigation(dialog, slide);
  reduced.addEventListener('change', scheduleSlide);
  document.addEventListener('visibilitychange', scheduleSlide);
  reader.addEventListener('close', () => {
    if (!dialog.open) return;
    if (cards[current].inert) position(current);
    cards[current].querySelector<HTMLButtonElement>('.more')!.focus({ preventScroll: true });
    scheduleSlide();
  });
  for (const event of ['pointerenter', 'pointerleave', 'pointerup', 'pointercancel', 'focusin']) {
    track.addEventListener(event, scheduleSlide);
  }
  track.addEventListener('pointerdown', () => clearTimeout(timer));
  track.addEventListener('focusout', () => queueMicrotask(scheduleSlide));
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      if (!dialog.open) return;
      const moved = Math.round(track.scrollLeft / step) - 1;
      if (moved) position(first + moved);
      pending = 0;
    }, 90);
  });
  new ResizeObserver(resize).observe(track);

  dialog.querySelector('.close')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    clearTimeout(timer);
    folder.setAttribute('aria-expanded', 'false');
    folder.focus({ preventScroll: true });
  });
}
