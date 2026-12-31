/* A tiny view helper: no framework, no build step.
   A page puts its markup in <template id="view"> and its logic in a class
   that extends Page. values() returns what {{name}} shows in the markup.

   {{name}}                        text or attribute value
   <template data-if="name">       shown while name is true
   <template data-for="rows" data-as="r">   repeated for each row
   data-on-click="name"            calls a function (also input, change, submit) */
(() => {
  const read = (scope, path) => {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    return path.split('.').reduce((v, k) => (v == null ? undefined : v[k]), scope);
  };
  const HOLE = /\{\{([^}]*)\}\}/g;
  const ONE = /^\{\{([^}]*)\}\}$/;
  const text = v => (v == null || v === false || v === true ? '' : String(v));
  const fill = (s, scope) => s.replace(HOLE, (_, p) => text(read(scope, p)));
  const PROPS = new Set(['value', 'checked', 'disabled', 'open', 'multiple']);

  // Each bind function returns nothing and adds update functions to `ups`.
  function bindChildren(parent, ups) {
    for (const node of [...parent.childNodes]) bindNode(node, ups);
  }

  function bindNode(node, ups) {
    if (node.nodeType === Node.TEXT_NODE) {
      const source = node.data;
      if (!source.includes('{{')) return;
      ups.push(scope => {
        const next = fill(source, scope);
        if (node.data !== next) node.data = next;
      });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.localName === 'template' && (node.dataset.if || node.dataset.for)) {
      bindBlock(node, ups);
      return;
    }
    // Children first, so a <select> has its options before its value is set.
    bindChildren(node, ups);
    for (const { name, value } of [...node.attributes]) {
      if (name.startsWith('data-on-')) {
        let handler;
        ups.push(scope => { handler = read(scope, value); });
        node.addEventListener(name.slice(8), e => handler && handler(e));
        node.removeAttribute(name);
      } else if (value.includes('{{')) {
        bindAttribute(node, name, value, ups);
      }
    }
  }

  function bindAttribute(node, name, source, ups) {
    const one = source.match(ONE);
    if (one && PROPS.has(name)) {
      node.removeAttribute(name);
      ups.push(scope => {
        let next = read(scope, one[1]);
        next = name === 'value' ? (next == null ? '' : String(next)) : !!next;
        if (node[name] !== next) node[name] = next;
      });
      return;
    }
    let last;
    ups.push(scope => {
      const raw = one ? read(scope, one[1]) : fill(source, scope);
      if (raw === last) return;
      last = raw;
      if (raw == null) node.removeAttribute(name);
      else node.setAttribute(name, raw);
    });
  }

  function bindBlock(template, ups) {
    const { if: test, for: list, as } = template.dataset;
    const end = document.createComment('');
    template.replaceWith(end);
    const blocks = [];
    const add = () => {
      const part = document.importNode(template.content, true);
      const own = [];
      bindChildren(part, own);
      const start = document.createComment('');
      part.prepend(start);
      blocks.push({ part, start, own });
      return blocks[blocks.length - 1];
    };
    const removeLast = () => {
      const { start } = blocks.pop();
      while (start.nextSibling !== end) start.nextSibling.remove();
      start.remove();
    };
    ups.push(scope => {
      const rows = list ? read(scope, list) || [] : read(scope, test) ? [null] : [];
      while (blocks.length > rows.length) removeLast();
      rows.forEach((row, i) => {
        const block = blocks[i] || add();
        const inner = list ? Object.assign(Object.create(scope), { [as]: row }) : scope;
        block.own.forEach(up => up(inner));
        if (block.part) {
          end.before(block.part);
          block.part = null;
        }
      });
    });
  }

  window.Page = class Page {
    constructor(props = {}) { this.props = props; }

    setState(change) {
      this.state = { ...this.state, ...change };
      if (this.waiting) return;
      this.waiting = true;
      queueMicrotask(() => { this.waiting = false; this.render(); });
    }

    render() {
      const values = this.values();
      this.updates.forEach(up => up(values));
    }

    static start(props) {
      const page = new this(props);
      const template = document.getElementById('view');
      const view = document.importNode(template.content, true);
      page.updates = [];
      bindChildren(view, page.updates);
      page.render();
      template.replaceWith(view);
      return page;
    }
  };

  // Close the phone menu with Escape or a click outside it.
  const closeMenu = e => document.querySelectorAll('details.small[open]').forEach(d => {
    if (e.type === 'keydown' ? e.key === 'Escape' : !d.contains(e.target)) d.open = false;
  });
  document.addEventListener('click', closeMenu);
  document.addEventListener('keydown', closeMenu);
})();
