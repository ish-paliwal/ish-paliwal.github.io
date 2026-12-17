(function () {
  'use strict';
  var S = window.SITE;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── tiny DOM helper ── */
  function h(tag, props, kids) {
    var el = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'class') el.className = props[k];
      else if (k === 'text') el.textContent = props[k];
      else el.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }
  function $(id) { return document.getElementById(id); }
  function pad(n) { return String(n).padStart(2, '0'); }
  // web pages and PDFs open in a new tab; mailto: stays in place so the mail app opens
  function isExternal(href) { return /^https?:/.test(href) || /\.pdf($|[?#])/i.test(href); }
  function extLink(cls, href) {
    var a = h('a', { class: cls, href: href });
    if (isExternal(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  }
  /* retro window title bar: title + decorative _ □ × buttons */
  function winBar(title, tag, mod) {
    return h('div', { class: 'win-bar' + (mod ? ' win-bar--' + mod : '') }, [
      h(tag || 'span', { class: 'win-title', text: title }),
      h('span', { class: 'win-ctrls', 'aria-hidden': 'true' }, ['_', '□', '×'].map(function (c) { return h('span', { text: c }); }))
    ]);
  }
  function fileName(s) { return s.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase(); }
  var tints = ['', 'teal', 'mustard', 'brick'];

  /* blueprint "CAD viewer" strip: a generic chip drawing on a blue grid */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs) {
    var el = document.createElementNS(SVGNS, tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }
  function blueprint(p, n) {
    var g = svg('svg', { viewBox: '0 0 200 110', class: 'bp-art', 'aria-hidden': 'true' });
    g.appendChild(svg('rect', { x: 70, y: 25, width: 60, height: 60, rx: 4 }));
    g.appendChild(svg('circle', { cx: 80, cy: 35, r: 3 }));
    for (var i = 0; i < 5; i++) {
      var o = 32 + i * 11.5;
      g.appendChild(svg('line', { x1: 60, y1: o, x2: 70, y2: o }));
      g.appendChild(svg('line', { x1: 130, y1: o, x2: 140, y2: o }));
      g.appendChild(svg('line', { x1: o + 38, y1: 15, x2: o + 38, y2: 25 }));
      g.appendChild(svg('line', { x1: o + 38, y1: 85, x2: o + 38, y2: 95 }));
    }
    // dimension line
    g.appendChild(svg('path', { d: 'M70 104 H130 M70 100 V108 M130 100 V108', class: 'dim' }));
    var specs = [['REV', String.fromCharCode(65 + n)], ['STATUS', p.status || 'WIP'], ['FILE', p.id]];
    return h('div', { class: 'blueprint' }, [
      g,
      h('dl', { class: 'bp-spec' }, specs.map(function (r) { return h('div', {}, [h('dt', { text: r[0] + ':' }), h('dd', { text: r[1] })]); })),
      h('span', { class: 'bp-tools', 'aria-hidden': 'true', text: '⟳ ROTATE  ⌕ ZOOM  ▦ WIREFRAME' })
    ]);
  }

  function frag(list, fn) {
    var f = document.createDocumentFragment();
    list.forEach(function (x) { f.appendChild(fn(x)); });
    return f;
  }

  /* ── hero ── */
  $('tagline').textContent = '// ' + S.tagline;
  $('bio').appendChild(frag(S.about.bio, function (t) { return h('p', { text: t }); }));

  // "View resume" button reuses the RESUME link from the contact list
  var resume = S.contact.filter(function (c) { return c.label === 'RESUME'; })[0];
  if (resume && resume.href) {
    var rb = $('resume-btn');
    rb.href = resume.href;
    if (isExternal(resume.href)) { rb.target = '_blank'; rb.rel = 'noopener noreferrer'; }
  }

  /* ── content sections ── */
  $('projects-list').appendChild(frag(S.projects, function (p) {
    var n = S.projects.indexOf(p);
    return h('article', { class: 'card window reveal' }, [
      winBar(p.id.toLowerCase() + '.cad', 'span', tints[n % 3]),
      blueprint(p, n),
      h('div', { class: 'win-body card-body' }, [
        h('p', { class: 'card-meta' }, [h('span', { text: p.type || 'PROJECT_FILE' }), h('span', { text: p.year })]),
        h('h3', { text: p.title }),
        h('p', { class: 'card-desc', text: p.desc }),
        p.bullets && p.bullets.length ? h('ul', { class: 'card-points' }, p.bullets.map(function (b) { return h('li', { text: b }); })) : null,
        h('ul', { class: 'chips', 'aria-label': 'Tech stack' }, p.stack.map(function (s) { return h('li', { text: s }); })),
        (p.links || []).length ? h('div', { class: 'links' }, p.links.map(function (l) {
          if (!l.href) return h('span', { class: 'off', title: 'Link coming soon', text: l.label + ' (SOON)' });
          var a = extLink('', l.href); a.textContent = l.label + ' ↗'; return a;
        })) : null
      ])
    ]);
  }));

  $('experience-list').appendChild(frag(S.experience, function (e) {
    return h('article', { class: 'job-win window reveal' }, [
      winBar(fileName(e.org) + '.log', 'span', 'teal'),
      h('div', { class: 'win-body job' }, [
        h('p', { class: 'job-dates', text: e.dates }),
        h('div', {}, [
          h('h3', {}, [e.role, h('span', { text: ' @ ' + e.org })]),
          h('ul', {}, e.bullets.map(function (b) { return h('li', { text: b }); }))
        ])
      ])
    ]);
  }));

  $('skills-list').appendChild(frag(S.skills, function (g) {
    var n = S.skills.indexOf(g);
    return h('section', { class: 'bom window reveal' }, [
      winBar(g.group, 'h3', tints[n % 4]),
      h('ul', {}, g.items.map(function (it, i) {
        return h('li', {}, [h('span', { class: 'ref', text: g.prefix + pad(i + 1) }), h('span', { text: it })]);
      }))
    ]);
  }));

  $('spec').appendChild(frag(S.about.spec, function (r) {
    return h('div', {}, [h('dt', { text: r[0] }), h('dd', { text: r[1] })]);
  }));
  $('contact-list').appendChild(frag(S.contact, function (c) {
    if (!c.href) return h('div', { class: 'contact-row off' }, [h('span', { text: c.text }), h('small', { text: c.label + ' · SOON' })]);
    var a = extLink('contact-row', c.href);
    a.appendChild(h('span', { text: c.text }));
    a.appendChild(h('small', { text: c.label + ' ↗' }));
    return a;
  }));

  $('year').textContent = new Date().getFullYear();
  var grad = S.about.spec.filter(function (r) { return r[0] === 'GRAD'; })[0];
  if (grad) $('grad').textContent = grad[1];

  /* ── phone menu: toggle, close on pick / Escape / tap outside ── */
  var bar = document.querySelector('.topbar');
  var menuBtn = bar.querySelector('.menu-btn');
  function setMenu(open) {
    bar.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!bar.classList.contains('open')); });
  bar.querySelectorAll('.topnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bar.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener('click', function (e) { if (!bar.contains(e.target)) setMenu(false); });

  /* ── reveal on scroll ── */
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        // also reveal anything we've already scrolled past (anchor jumps, fast scrolls)
        if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
