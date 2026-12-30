import { haptic } from './haptic';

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
  const range = dialog.querySelector<HTMLElement>('.range')!;
  const scrub = dialog.querySelector<HTMLElement>('.scrub')!;
  const scale = scrub.querySelector<HTMLElement>('.scale')!;
  const last = cards.length - 1;
  const perCard = Math.max(1, Math.round(36 / last));
  const ticks = Array.from({ length: last * perCard + 1 }, (_, i) => {
    const tick = document.createElement('i');
    tick.style.left = `${i / (last * perCard) * 100}%`;
    return tick;
  });
  scale.replaceChildren(...ticks);
  const wrap = (index: number) => (index + cards.length) % cards.length;
  let current: number;
  let first = 0;
  let step = 0;
  let pending = 0;
  let timer: number;
  let scrollTimer: number;
  let glideFrame = 0;
  let marked = 0;
  let drag: { from: number; moved: boolean } | undefined;
  let pressed: EventTarget | null;

  function scheduleSlide() {
    clearTimeout(timer);
    const hovering = matchMedia('(hover: hover)').matches && track.matches(':hover');
    const paused = reduced.matches || reader.open || document.hidden || hovering || scrubbing() || track.matches(':focus-within');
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

  const scrubbing = () => track.classList.contains('scrubbing');
  const where = () => first + track.scrollLeft / step - 1;

  function mark() {
    const at = Math.min(last, Math.max(0, where()));
    const half = range.offsetWidth / 2 + 8;
    scrub.style.setProperty('--at', String(at / last));
    ticks.forEach((tick, i) => {
      // Leave a gap for the range, and raise the ticks on either side of it.
      const distance = Math.abs(i / perCard - at) / last * scale.clientWidth - half;
      tick.hidden = distance < 0;
      tick.style.setProperty('--near', Math.exp(-((distance / 16) ** 2)).toFixed(3));
    });
    const nearest = Math.round(at);
    if (drag?.moved && nearest !== marked) haptic(8);
    marked = nearest;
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
    scale.ariaValueNow = String(first + 1);
    scale.ariaValueText = range.textContent;
    mark();
  }

  // Show any point between two cards while the ruler is dragged.
  function scrubTo(at: number) {
    track.classList.add('scrubbing');
    const base = Math.floor(at);
    if (base !== first || pending) position(base);
    track.scrollTo({ left: (1 + at - base) * step, behavior: 'instant' });
  }

  function stopScrub() {
    if (!scrubbing()) return;
    cancelAnimationFrame(glideFrame);
    const nearest = Math.round(where());
    track.classList.remove('scrubbing');
    position(nearest);
  }

  function glide(to: number) {
    clearTimeout(timer);
    cancelAnimationFrame(glideFrame);
    const from = Math.min(last, Math.max(0, where()));
    const start = performance.now();
    const duration = reduced.matches ? 0 : Math.min(600, 180 + 60 * Math.abs(to - from));
    function frame(now: number) {
      const progress = duration ? Math.min(1, Math.max(0, now - start) / duration) : 1;
      scrubTo(from + (to - from) * (1 - (1 - progress) ** 3));
      if (progress < 1) glideFrame = requestAnimationFrame(frame);
      else {
        stopScrub();
        scheduleSlide();
      }
    }
    frame(start);
  }

  function pointerCard(event: PointerEvent) {
    const rect = scale.getBoundingClientRect();
    return Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) * last;
  }

  function resize() {
    if (!dialog.open) return;
    step = cards[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    position(first + pending);
  }

  function slide(direction: number) {
    stopScrub();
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
  scrub.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    scrub.setPointerCapture(event.pointerId);
    drag = { from: event.clientX, moved: false };
    clearTimeout(timer);
  });
  scrub.addEventListener('pointermove', (event) => {
    if (!drag) return;
    drag.moved ||= Math.abs(event.clientX - drag.from) > 4;
    if (!drag.moved) return;
    cancelAnimationFrame(glideFrame);
    scrubTo(pointerCard(event));
  });
  scrub.addEventListener('pointerup', (event) => {
    if (drag && !drag.moved) glide(Math.round(pointerCard(event)));
  });
  scrub.addEventListener('lostpointercapture', () => {
    if (drag?.moved) glide(Math.round(where()));
    drag = undefined;
  });
  scale.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') slide(1);
    else if (event.key === 'ArrowDown') slide(-1);
    else if (event.key === 'Home') glide(0);
    else if (event.key === 'End') glide(last);
    else return;
    event.preventDefault();
  });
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
    mark();
    clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      if (!dialog.open || scrubbing()) return;
      const moved = Math.round(track.scrollLeft / step) - 1;
      if (moved) position(first + moved);
      pending = 0;
    }, 90);
  });
  new ResizeObserver(resize).observe(track);

  dialog.querySelector('.close')!.addEventListener('click', () => dialog.close());
  // Releasing a drag outside the dialog must not count as a click on the backdrop.
  dialog.addEventListener('pointerdown', (event) => { pressed = event.target; });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog || pressed !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    stopScrub();
    clearTimeout(timer);
    folder.setAttribute('aria-expanded', 'false');
    folder.focus({ preventScroll: true });
  });
}
