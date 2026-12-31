/* Review comments on any page.
   The Comment button turns the cursor into a comment icon. A click then puts a
   numbered pin on that spot. Comments are kept in this browser (localStorage)
   until the reviewer sends them with WhatsApp or email. */
(() => {
  const VERSION = 'v1.1';
  const EMAIL = 'mshossen724@gmail.com';
  const WHATSAPP = '966533806052';
  const KEY = 'albouq-review-comments';
  const root = new URL('..', document.currentScript.src);
  const here = location.pathname.startsWith(root.pathname)
    ? location.pathname.slice(root.pathname.length).replace(/index\.html$/, '') : location.pathname;
  const pageTitle = document.title.split(' | ')[0];

  // ---- storage ----
  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || { name: '', list: [] }; }
    catch { return { name: '', list: [] }; }
  };
  const write = data => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch { return false; }
  };

  // ---- where a comment points ----
  const pathTo = el => {
    const steps = [];
    for (; el && el !== document.body; el = el.parentElement) {
      const same = [...el.parentElement.children].filter(x => x.localName === el.localName);
      steps.unshift(`${el.localName}:nth-of-type(${same.indexOf(el) + 1})`);
    }
    return ['body', ...steps].join('>');
  };
  const find = c => {
    try { return c.path ? document.querySelector(c.path) : null; } catch { return null; }
  };
  const shown = el => el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
  const about = el => {
    const label = el.closest('label')?.textContent || el.labels?.[0]?.textContent || el.getAttribute('aria-label');
    return (label || el.innerText || el.closest('section,main,header')?.querySelector('h1,h2')?.textContent || '')
      .replace(/\s+/g, ' ').trim().slice(0, 80);
  };

  // ---- interface, kept apart from the page styles ----
  const BUBBLE = 'M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-6 5v-5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z';
  const cursor = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 26"><path d="${BUBBLE}" fill="#F2B33D" stroke="#12241E" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 7.5v7M8.5 11h7" stroke="#12241E" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const pageStyle = document.createElement('style');
  pageStyle.textContent = `html.commenting,html.commenting *{cursor:url("data:image/svg+xml,${encodeURIComponent(cursor)}") 6 28,crosshair!important}@media print{review-comments{display:none}}`;
  document.head.append(pageStyle);

  const host = document.createElement('review-comments');
  const ui = host.attachShadow({ mode: 'open' });
  ui.innerHTML = `<style>
:host{position:absolute;left:0;top:0;width:0;height:0;z-index:50;font:400 16px/1.5 'Readex Pro',sans-serif;color:#12241E}
*{box-sizing:border-box}[hidden]{display:none!important}
button,input,textarea{font:inherit;color:inherit}button{cursor:pointer}
:focus-visible{outline:3px solid #2D7362;outline-offset:2px}
.bar{position:fixed;right:20px;bottom:20px;display:flex;gap:8px;z-index:3}
.bar button{display:flex;align-items:center;gap:8px;border:2px solid #FFFFFF;border-radius:999px;padding:11px 18px;font-weight:500}
.bar svg{flex:none}
#add{background:#F2B33D}#all{background:#0B4F3F;color:#FFFFFF}
.hint{position:fixed;left:50%;bottom:88px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 32px);background:#12241E;color:#FFFFFF;border-radius:14px;padding:10px 18px;z-index:3}
.outline{position:absolute;border:2px solid #F2B33D;border-radius:10px;pointer-events:none}
.pin{position:absolute;transform:translate(-4px,-100%);min-width:34px;height:34px;padding:0 9px;border:2px solid #12241E;border-radius:17px 17px 17px 3px;background:#F2B33D;font-weight:500;line-height:1;z-index:1}
.pin[aria-expanded=true]{background:#FFFFFF}
.box,.panel{background:#FFFFFF;border:1px solid #6B8078;border-radius:18px}
.box{position:absolute;width:min(340px,calc(100vw - 32px));padding:18px;z-index:2}
.box p,.panel p{margin:0}.muted{color:#44574F;font-size:14px}
label{display:block;margin:12px 0 4px;font-weight:500}
input,textarea{display:block;width:100%;border:1px solid #6B8078;border-radius:10px;padding:10px 12px;background:#FFFFFF}
textarea{min-height:96px;resize:vertical}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.main,.second,.link{border-radius:10px;padding:10px 16px;font-weight:500;text-decoration:none;display:inline-block}
.main{background:#0B4F3F;color:#FFFFFF;border:1px solid #0B4F3F}.second{background:#FFFFFF;color:#0B4F3F;border:1px solid #0B4F3F}
.link{background:none;border:0;color:#0B4F3F;padding:10px 6px;text-decoration:underline;text-align:left}.warn{color:#A3261B}
.text{white-space:pre-wrap;overflow-wrap:anywhere}
.panel{position:fixed;right:20px;bottom:88px;width:min(420px,calc(100vw - 32px));max-height:min(640px,calc(100vh - 120px));overflow:auto;padding:22px;z-index:4}
.panel h2{margin:0;font-size:22px;font-weight:500}.panel h3{margin:20px 0 0;font-size:16px;font-weight:500}
.item{border-top:1px solid #CBD8D2;padding:12px 0;margin-top:8px}
.error{color:#A3261B;font-weight:500;margin-top:8px!important}
.box,.panel,.hint{animation:in .2s ease-out}@keyframes in{from{opacity:0}}
@media(max-width:480px){.bar,.panel{right:16px}.bar{bottom:16px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<div class="outline" hidden></div><div class="pins"></div>
<div class="bar"><button id="all" aria-expanded="false" hidden></button><button id="add" aria-pressed="false"><svg width="22" height="24" viewBox="0 0 24 26" aria-hidden="true"><path d="${BUBBLE}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 7.5v7M8.5 11h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Comment</span></button></div>
<div class="hint" role="status" hidden></div>`;
  document.body.append(host);
  const $ = s => ui.querySelector(s);
  const add = $('#add'), all = $('#all'), hint = $('.hint'), outline = $('.outline'), pins = $('.pins');
  const el = (tag, props = {}, ...kids) => {
    const { on, ...rest } = props;
    const node = Object.assign(document.createElement(tag), rest);
    if (on) node.addEventListener('click', on);
    node.append(...kids);
    return node;
  };
  let box, panel, picking = false, openId, hintTimer;

  const say = (message, stay) => {
    clearTimeout(hintTimer);
    hint.textContent = message;
    hint.hidden = !message;
    if (message && !stay) hintTimer = setTimeout(() => { hint.hidden = true; }, 4000);
  };

  // ---- pins ----
  const mine = () => read().list.filter(c => c.page === here);
  const spot = c => {
    const target = find(c);
    if (!shown(target)) return null;
    const r = target.getBoundingClientRect();
    return { x: r.left + scrollX + r.width * c.x, y: r.top + scrollY + r.height * c.y };
  };
  const edge = x => Math.max(6, Math.min(x, document.documentElement.clientWidth - 44));
  function place() {
    const list = mine();
    for (const pin of pins.children) {
      const at = spot(list.find(c => c.id === pin.dataset.id) || {});
      pin.hidden = !at;
      if (at) { pin.style.left = edge(at.x) + 'px'; pin.style.top = Math.max(at.y, 40) + 'px'; }
    }
    if (box?.at) {
      const at = box.at();
      if (at) {
        const w = box.offsetWidth, h = box.offsetHeight, page = document.documentElement;
        box.style.left = Math.max(16, Math.min(at.x + 12, page.clientWidth - w - 16)) + 'px';
        box.style.top = Math.max(8, Math.min(at.y + 12, page.scrollHeight - h - 8)) + 'px';
      }
    }
  }
  function draw() {
    const count = read().list.length;
    all.hidden = !count;
    all.textContent = count === 1 ? '1 comment' : count + ' comments';
    pins.replaceChildren(...mine().filter(c => c.path).map(c => {
      const n = read().list.findIndex(x => x.id === c.id) + 1;
      const pin = el('button', { className: 'pin', textContent: n, on: () => (openId === c.id ? closeBox() : view(c.id)) });
      pin.dataset.id = c.id;
      pin.setAttribute('aria-label', 'Comment ' + n);
      pin.setAttribute('aria-expanded', openId === c.id);
      return pin;
    }));
    place();
  }

  // ---- write, read and change one comment ----
  function closeBox() { box?.remove(); box = null; openId = null; draw(); }
  function showBox(at, ...kids) {
    box?.remove();
    box = el('div', { className: 'box' }, ...kids);
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Comment');
    box.at = at;
    pins.after(box);
    draw();
  }
  function edit(c, isNew) {
    closePanel();
    const text = el('textarea', { id: 't', value: c.text || '', maxLength: 1500 });
    const name = el('input', { id: 'n', value: c.name || read().name, autocomplete: 'name', maxLength: 80 });
    const error = el('p', { className: 'error', hidden: true });
    error.setAttribute('role', 'alert');
    text.addEventListener('input', () => { error.hidden = true; });
    const fail = message => { error.textContent = message; error.hidden = false; place(); };
    const save = () => {
      if (!text.value.trim()) { fail('Write a comment first.'); text.focus(); return; }
      const data = read();
      const next = { ...c, text: text.value.trim(), name: name.value.trim() };
      const i = data.list.findIndex(x => x.id === c.id);
      if (i < 0) data.list.push(next); else data.list[i] = next;
      data.name = next.name;
      if (!write(data)) { fail('This browser cannot keep comments. Copy your text and send it by email.'); return; }
      closeBox();
      say('Comment saved in this browser. Open your comments to send them.');
      all.focus();
    };
    openId = c.id;
    showBox(() => (c.path ? spot(c) : { x: scrollX + innerWidth, y: scrollY + innerHeight - 460 }),
      el('p', { className: 'muted', textContent: c.path ? (c.about ? 'About: ' + c.about : 'About this spot') : 'About the whole page' }),
      el('label', { htmlFor: 't', textContent: 'Your comment' }), text,
      el('label', { htmlFor: 'n', textContent: 'Your name (optional)' }), name, error,
      el('div', { className: 'row' }, el('button', { className: 'main', textContent: 'Save comment', on: save }),
        el('button', { className: 'second', textContent: isNew ? 'Cancel' : 'Keep as it was', on: closeBox })));
    text.focus({ preventScroll: true });
  }
  function view(id) {
    const c = read().list.find(x => x.id === id);
    if (!c) return;
    closePanel();
    openId = id;
    showBox(() => spot(c) || { x: scrollX + innerWidth, y: scrollY + innerHeight - 360 },
      el('p', { className: 'text', textContent: c.text }), el('p', { className: 'muted', textContent: byline(c) }),
      el('div', { className: 'row' }, el('button', { className: 'second', textContent: 'Edit', on: () => edit(c) }), removeButton(c),
        el('button', { className: 'link', textContent: 'Close', on: closeBox })));
  }
  const byline = c => [c.name, new Date(c.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join(', ');
  function removeButton(c) {
    let sure = false;
    const b = el('button', { className: 'link warn', textContent: 'Delete', on: () => {
      if (!sure) { sure = true; b.textContent = 'Delete this comment for good'; return; }
      const data = read();
      data.list = data.list.filter(x => x.id !== c.id);
      write(data);
      const wasPanel = !!panel;
      closeBox();
      if (wasPanel) openPanel();
      say('Comment deleted');
    } });
    return b;
  }
  const blank = () => ({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), page: here, title: pageTitle, version: VERSION, width: innerWidth, date: new Date().toISOString() });

  // ---- pick a spot ----
  function pick(on) {
    picking = on;
    document.documentElement.classList.toggle('commenting', on);
    add.setAttribute('aria-pressed', on);
    add.lastElementChild.textContent = on ? 'Cancel' : 'Comment';
    outline.hidden = true;
    if (on) { closeBox(); closePanel(); }
    say(on ? 'Click the spot you want to comment on.' : '', true);
  }
  const inside = e => e.composedPath().includes(host);
  for (const type of ['pointerdown', 'mousedown', 'mouseup', 'click']) {
    addEventListener(type, e => {
      if (!picking || inside(e)) return;
      if (e.type !== 'pointerdown') e.preventDefault();
      e.stopImmediatePropagation();
      if (type !== 'click') return;
      let target = e.target;
      if (!(target instanceof Element) || target === document.documentElement) target = document.body;
      const r = target.getBoundingClientRect();
      pick(false);
      edit({ ...blank(), path: pathTo(target), x: r.width ? (e.clientX - r.left) / r.width : 0, y: r.height ? (e.clientY - r.top) / r.height : 0, about: about(target) }, true);
    }, true);
  }
  addEventListener('mousemove', e => {
    if (!picking) return;
    outline.hidden = inside(e) || !(e.target instanceof Element);
    if (outline.hidden) return;
    const r = e.target.getBoundingClientRect();
    Object.assign(outline.style, { left: r.left + scrollX + 'px', top: r.top + scrollY + 'px', width: r.width + 'px', height: r.height + 'px' });
  });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (picking) { pick(false); add.focus(); } else if (panel) { closePanel(); all.focus(); } else if (box && !ui.querySelector('textarea')?.value) closeBox();
  });

  // ---- all comments, and sending them ----
  function asText() {
    const groups = Map.groupBy ? Map.groupBy(read().list, c => c.page) : read().list.reduce((m, c) => m.set(c.page, [...(m.get(c.page) || []), c]), new Map());
    let n = 0;
    return 'Comments on the website proposal (' + VERSION + ')\n' + [...groups].map(([page, list]) =>
      `\n${list[0].title}\n${new URL(page, root)}\n` + list.map(c => `${++n}. ${c.text}${c.about ? `\n   About: "${c.about}"` : ''}${c.name ? `\n   From: ${c.name}` : ''}`).join('\n')).join('\n');
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(asText()); return true; } catch { return false; }
  };
  // Very long text does not fit in a link, so it is copied and pasted instead.
  async function send(kind) {
    const body = encodeURIComponent(asText());
    const limit = kind === 'mail' ? 1900 : 6000;
    const long = body.length > limit;
    const link = t => (kind === 'mail' ? `mailto:${EMAIL}?subject=${encodeURIComponent('Comments on the website proposal')}&body=${t}` : `https://wa.me/${WHATSAPP}?text=${t}`);
    if (long && !(await copy())) { say('The comments are too long for one link. Use Download and attach the file.'); return; }
    if (long) say('Your comments are copied. Paste them into the message.');
    const url = link(long ? encodeURIComponent('(Paste the comments here)') : body);
    if (kind === 'mail') location.href = url; else open(url, '_blank', 'noopener');
  }
  function download() {
    const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify(read().list, null, 2)], { type: 'application/json' })), download: 'website-comments.json' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function closePanel() { panel?.remove(); panel = null; all.setAttribute('aria-expanded', false); }
  function openPanel() {
    closePanel(); closeBox(); say('');
    const list = read().list;
    const items = [];
    let last;
    [...new Set(list.map(c => c.page))].flatMap(p => list.filter(c => c.page === p)).forEach(c => {
      if (c.page !== last) { items.push(el('h3', { textContent: c.title })); last = c.page; }
      const go = c.page === here
        ? el('button', { className: 'link', textContent: 'Show', on: () => show(c.id) })
        : el('a', { className: 'link', textContent: 'Open the page', href: new URL(c.page, root) + '#comment-' + c.id });
      items.push(el('div', { className: 'item' }, el('p', { className: 'text', textContent: c.text }), el('p', { className: 'muted', textContent: byline(c) }), go, removeButton(c)));
    });
    panel = el('div', { className: 'panel', tabIndex: -1 }, el('h2', { textContent: 'Your comments' }),
      el('p', { className: 'muted', textContent: list.length ? 'They are kept in this browser. Send them so the developer can use them in the next version.' : 'There are no comments yet.' }),
      ...(list.length ? [el('div', { className: 'row' }, el('button', { className: 'main', textContent: 'Send on WhatsApp', on: () => send('wa') }), el('button', { className: 'second', textContent: 'Send by email', on: () => send('mail') })),
        el('div', { className: 'row' }, el('button', { className: 'link', textContent: 'Copy all', on: async () => say((await copy()) ? 'All comments copied' : 'Copying is blocked in this browser. Use Download.') }), el('button', { className: 'link', textContent: 'Download', on: download }))] : []),
      ...items, el('div', { className: 'row' }, el('button', { className: 'second', textContent: 'Comment on the whole page', on: () => edit(blank(), true) }), el('button', { className: 'link', textContent: 'Close', on: () => { closePanel(); all.focus(); } })));
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Your comments');
    ui.append(panel);
    all.setAttribute('aria-expanded', true);
    panel.focus({ preventScroll: true });
  }
  function show(id) {
    const c = read().list.find(x => x.id === id);
    if (!c) return;
    const at = spot(c);
    if (at) scrollTo({ top: Math.max(0, at.y - innerHeight / 3) });
    view(id);
  }

  add.addEventListener('click', () => pick(!picking));
  all.addEventListener('click', () => (panel ? closePanel() : openPanel()));
  addEventListener('storage', e => { if (e.key === KEY) draw(); });
  // Pins follow their element when the page changes shape.
  let queued = false;
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; place(); }); } };
  addEventListener('resize', later);
  addEventListener('transitionend', later);
  addEventListener('scroll', later, true);
  new ResizeObserver(later).observe(document.body);
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true, attributes: true });
  draw();
  const wanted = location.hash.match(/^#comment-(\w+)$/);
  if (wanted) (document.fonts?.ready || Promise.resolve()).then(() => show(wanted[1]));
})();
