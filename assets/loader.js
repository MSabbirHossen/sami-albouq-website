/* The page loader: writes the logo in one stroke, right to left, as the page
   arrives, then folds up into the header.

   It shows on the first page of a visit, and after that only when a page takes
   longer than SLOW to answer. A click, a key or a scroll skips it.
   Loader.play() shows it again. */
(() => {
  const SLOW = 300;       // ms to wait after a click before showing it
  const WRITE = 750;      // ms the stroke needs at its fastest
  const LIMIT = 3000;     // ms before the page is shown whatever is missing
  const GIVE_UP = 10000;  // ms before a click that led nowhere is forgotten
  const SEEN = 'sami-albouq-loader';
  const PATH = 'M58 12V30A7 7 0 0 1 44 30V18V30A7 7 0 0 1 30 30V24V40A13 13 0 0 1 4 40V34';
  const SKIP = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let now = null;         // the loader on screen
  let timer = 0;

  let fontsReady = false;
  document.fonts.ready.then(() => { fontsReady = true; });
  const arrived = ms => {
    if (ms > LIMIT) return 1;
    if (document.readyState === 'loading') return 0.4;
    if (document.readyState === 'interactive') return 0.8;
    return fontsReady ? 1 : 0.9;
  };

  function show(goal) {
    if (now) return;
    const box = document.createElement('div');
    box.className = 'loader';
    box.setAttribute('role', 'progressbar');
    box.setAttribute('aria-label', 'Loading page');
    box.innerHTML = `<svg class="mark" viewBox="0 8 62 49" aria-hidden="true"><path class="track" d="${PATH}"/><path class="ink" pathLength="1" d="${PATH}"/></svg>`;
    document.documentElement.append(box);
    const me = now = { box, done: false };
    const ink = box.querySelector('.ink');
    const start = performance.now();
    let last = start;
    let drawn = 0;
    const step = time => {
      if (me.done) return;
      const target = goal(time - start);
      drawn = Math.min(Math.max(target, drawn), drawn + Math.max(0, time - last) / WRITE);
      last = time;
      ink.style.strokeDasharray = `${still.matches ? 1 : drawn} 2`;
      box.setAttribute('aria-valuenow', Math.round(drawn * 100));
      if (drawn >= 1) fold();
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    SKIP.forEach(type => addEventListener(type, fade, { passive: true }));
  }

  function remove() {
    clearTimeout(timer);
    if (!now) return;
    now.done = true;
    if (now.logo) now.logo.style.visibility = '';
    now.box.remove();
    now = null;
    SKIP.forEach(type => removeEventListener(type, fade));
  }

  function leave(animations) {
    now.done = true;
    const { box } = now;
    Promise.allSettled(animations.map(a => a.finished)).then(() => { if (now?.box === box) remove(); });
  }

  function fade() {
    if (!now || now.done) return;
    if (still.matches) return remove();
    now.box.style.pointerEvents = 'none';
    leave([now.box.animate({ opacity: [1, 0] }, { duration: 200, easing: 'ease-out', fill: 'forwards' })]);
  }

  // The green sheet shrinks to the page's own green area and the mark lands on the logo there.
  function fold() {
    const logo = [...document.querySelectorAll('[data-logo] .mark')].find(m => m.getClientRects().length);
    const area = logo?.closest('[data-logo-area]')?.getBoundingClientRect();
    const to = logo?.getBoundingClientRect();
    if (still.matches || !area || to.top < 0 || to.bottom > innerHeight) return fade();
    const { box } = now;
    const mark = box.querySelector('.mark');
    const from = mark.getBoundingClientRect();
    const sheet = box.getBoundingClientRect();
    const inset = [area.top, sheet.width - area.right, sheet.height - area.bottom, area.left].map(n => `${Math.max(0, n)}px`).join(' ');
    const how = { duration: 520, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' };
    box.style.pointerEvents = 'none';
    box.querySelector('.track').remove();
    now.logo = logo; // hidden until the moving mark lands on it
    logo.style.visibility = 'hidden';
    leave([
      box.animate({ clipPath: ['inset(0px 0px 0px 0px)', `inset(${inset})`] }, how),
      // The page's own green is under the sheet by now, so the name beside the logo fades in.
      box.animate([{ backgroundColor: '#0B4F3F' }, { backgroundColor: '#0B4F3F', offset: 0.7 }, { backgroundColor: 'transparent' }], { duration: how.duration, fill: 'forwards' }),
      mark.animate({ transform: ['none', `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`] }, how)
    ]);
  }

  window.Loader = { play: () => { clearTimeout(timer); show(() => 1); }, hide: remove };

  // First page of a visit.
  let seen = true;
  try {
    seen = sessionStorage.getItem(SEEN);
    sessionStorage.setItem(SEEN, '1');
  } catch { /* Storage is blocked: skip the loader. */ }
  if (!seen && !still.matches && !document.hidden) {
    show(arrived);
    timer = setTimeout(remove, LIMIT * 2); // whatever happens, the page is never left covered
  }

  // A page that is slow to answer. The stroke slows down as it waits and never claims to be finished.
  const waiting = ms => 0.92 * (1 - Math.exp(-ms / 2500));
  addEventListener('click', e => {
    const link = e.target.closest?.('a[href]');
    if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname + url.search === location.pathname + location.search) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      show(waiting);
      timer = setTimeout(remove, GIVE_UP);
    }, SLOW);
  });
  // Coming back with the Back button.
  addEventListener('pageshow', e => { if (e.persisted) remove(); });
})();
