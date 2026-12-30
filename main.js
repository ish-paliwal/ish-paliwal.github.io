(function () {
  'use strict';
  var S = window.SITE;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── tiny DOM helper ── */
  function h(tag, props, kids) {
    var el = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (props[k] == null) return;
      if (k === 'class') el.className = props[k];
      else if (k === 'text') el.textContent = props[k];
      else el.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }
  function $(id) { return document.getElementById(id); }
  function pad(n) { return String(n).padStart(2, '0'); }
  // web pages and PDFs open in a new tab; mailto: and site pages stay in place
  function isExternal(href) { return /^https?:/.test(href) || /\.pdf($|[?#])/i.test(href); }
  function link(cls, href) {
    var a = h('a', { class: cls, href: href });
    if (isExternal(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  }
  function frag(list, fn) {
    var f = document.createDocumentFragment();
    list.forEach(function (x, i) { f.appendChild(fn(x, i)); });
    return f;
  }
  function find(list, key, val) { return list.filter(function (x) { return x[key] === val; })[0]; }
  function projectUrl(p) { return 'project.html?p=' + encodeURIComponent(p.slug); }
  function categoryUrl(c) { return 'projects.html?c=' + encodeURIComponent(c.slug); }
  function inCategory(c) { return S.projects.filter(function (p) { return p.category === c.slug; }); }
  // the title link stretches over the whole card, so a click anywhere follows it
  function linkCard(meta, title, href, kids) {
    return h('article', { class: 'card card--link reveal' }, [
      h('p', { class: 'meta' }, meta.map(function (t) { return h('span', { text: t }); })),
      h('h3', {}, [h('a', { class: 'card-link', href: href, text: title })])
    ].concat(kids || []));
  }
  function chips(items, label) {
    return h('ul', { class: 'chips', 'aria-label': label || null }, items.map(function (s) { return h('li', { class: 'chip', text: s }); }));
  }
  function points(items) {
    return h('ul', { class: 'points' }, items.map(function (b) { return h('li', { text: b }); }));
  }
  function prose(paragraphs) {
    return h('div', { class: 'prose' }, paragraphs.map(function (t) { return h('p', { text: t }); }));
  }
  function projectLinks(p) {
    return (p.links || []).length ? h('div', { class: 'card-links' }, p.links.map(function (l) {
      if (!l.href) return h('span', { class: 'off', text: l.label + ' (soon)' });
      var a = link('', l.href); a.textContent = l.label + ' ↗'; return a;
    })) : null;
  }

  /* ════════════ Home page ════════════ */
  function renderHome() {
    $('bio').appendChild(frag(S.about.bio, function (t) { return h('p', { text: t }); }));

    var grad = S.about.spec.filter(function (r) { return r[0] === 'Graduation'; })[0];
    if (grad) $('grad').textContent = grad[1];

    // "View resume" reuses the Resume link from the contact list
    var resume = find(S.contact, 'label', 'Resume');
    if (resume && resume.href) {
      var rb = $('resume-btn');
      rb.href = resume.href;
      if (isExternal(resume.href)) { rb.target = '_blank'; rb.rel = 'noopener noreferrer'; }
    }

    // One card per project category; each opens that category's list
    $('projects-list').appendChild(frag(S.projectCategories, function (c, i) {
      var n = inCategory(c).length;
      return linkCard([pad(i + 1), n + (n === 1 ? ' project' : ' projects')], c.cta + ' →', categoryUrl(c), [
        c.blurb ? h('p', { class: 'card-blurb', text: c.blurb }) : null
      ]);
    }));

    $('experience-list').appendChild(frag(S.experience, function (e) {
      return h('article', { class: 'job reveal' }, [
        h('p', { class: 'job-dates', text: e.dates }),
        h('div', {}, [h('h3', {}, [e.role, h('span', { text: ' · ' + e.org })]), points(e.bullets)])
      ]);
    }));

    $('skills-list').appendChild(frag(S.skills, function (g) {
      return h('section', { class: 'skill-group reveal' }, [h('h3', { text: g.group }), chips(g.items)]);
    }));

    $('spec').appendChild(frag(S.about.spec, function (r) {
      return h('div', { class: 'row' }, [h('dt', { text: r[0] }), h('dd', { text: r[1] })]);
    }));
    $('contact-list').appendChild(frag(S.contact, function (c) {
      if (!c.href) return h('div', { class: 'row off' }, [h('span', { text: c.label }), h('small', { text: 'Soon' })]);
      var a = link('row', c.href);
      a.appendChild(h('span', { text: c.label }));
      a.appendChild(h('small', { text: c.text + (isExternal(c.href) ? ' ↗' : '') }));
      return a;
    }));
  }

  /* ════════════ Category page (projects.html?c=<slug>) ════════════ */
  function renderCategory() {
    var root = $('category-page');
    var c = find(S.projectCategories, 'slug', new URLSearchParams(location.search).get('c'));
    // no (or unknown) category: list everything
    var title = c ? c.title : 'All projects';
    var list = c ? inCategory(c) : S.projects;
    document.title = title + ' — Ishan Paliwal';

    root.appendChild(h('a', { class: 'back', href: './#projects', text: '← Projects' }));
    root.appendChild(h('header', { class: 'project-head project-head--list' }, [h('h1', { class: 'name', text: title })]));
    root.appendChild(h('div', { class: 'cards cards--list' }, list.map(function (p, i) {
      return linkCard([pad(i + 1) + ' · ' + (p.type || 'Project'), p.year], p.title, projectUrl(p), [
        p.bullets && p.bullets.length ? points(p.bullets) : null,
        chips(p.stack, 'Tech stack'),
        projectLinks(p),
        h('span', { class: 'card-more', 'aria-hidden': 'true', text: 'View project →' })
      ]);
    })));
  }

  /* ════════════ Project page (project.html?p=<slug>) ════════════ */
  function renderProject() {
    var root = $('project-page');
    var slug = new URLSearchParams(location.search).get('p');
    var p = find(S.projects, 'slug', slug);
    var cat = p && find(S.projectCategories, 'slug', p.category);
    var back = h('a', { class: 'back', href: cat ? categoryUrl(cat) : './#projects', text: '← ' + (cat ? cat.title : 'Projects') });

    if (!p) {
      document.title = 'Project not found — Ishan Paliwal';
      root.appendChild(frag([
        back,
        h('header', { class: 'project-head' }, [
          h('h1', { class: 'name', text: 'Project not found' }),
          h('p', { class: 'lead', text: 'That project link doesn’t match anything here.' })
        ])
      ], function (x) { return x; }));
      return;
    }

    document.title = p.title + ' — Ishan Paliwal';

    // Header: eyebrow and serif title
    var head = h('header', { class: 'project-head' }, [
      h('p', { class: 'eyebrow', text: (p.type || 'Project') + ' · ' + p.year }),
      h('h1', { class: 'name', text: p.title })
    ]);

    // Overview: paragraphs (or highlights) beside a facts list
    var facts = [['Year', p.year], ['Type', p.type], ['Status', p.status]].filter(function (r) { return r[1]; });
    var overview = h('section', { class: 'project-sec reveal', 'aria-labelledby': 'h-overview' }, [
      h('h2', { class: 'sec-title', id: 'h-overview', text: 'Overview' }),
      h('div', { class: 'overview' }, [
        h('div', {}, [
          (p.overview || []).length ? prose(p.overview) : p.bullets && p.bullets.length ? points(p.bullets) : null,
          projectLinks(p)
        ]),
        h('div', {}, [
          h('dl', { class: 'list spec' }, facts.map(function (r) { return h('div', { class: 'row' }, [h('dt', { text: r[0] }), h('dd', { text: r[1] })]); })),
          h('p', { class: 'facts-label', text: 'Built with' }),
          chips(p.stack, 'Tech stack')
        ])
      ])
    ]);

    // Write-up: paragraphs, or a placeholder until it's written
    var writeup = (p.writeup || []).length
      ? prose(p.writeup)
      : h('div', { class: 'placeholder' }, [h('p', { text: 'Write-up coming soon.' })]);
    var writeSec = h('section', { class: 'project-sec reveal', 'aria-labelledby': 'h-writeup' }, [
      h('h2', { class: 'sec-title', id: 'h-writeup', text: 'Write-up' }),
      writeup
    ]);

    // Gallery: photos, or three empty frames until they're added
    var photos = p.gallery || [];
    var gallery = h('div', { class: 'gallery' }, photos.length
      ? photos.map(function (ph) {
          return h('figure', { class: 'shot' }, [
            h('img', { src: ph.src, alt: ph.alt || '', loading: 'lazy', decoding: 'async' }),
            ph.caption ? h('figcaption', { text: ph.caption }) : null
          ]);
        })
      : [1, 2, 3].map(function () { return h('div', { class: 'shot shot--empty' }, [h('span', { text: 'Photo coming soon' })]); }));
    var gallerySec = h('section', { class: 'project-sec reveal', 'aria-labelledby': 'h-gallery' }, [
      h('h2', { class: 'sec-title', id: 'h-gallery', text: 'Gallery' }),
      gallery
    ]);

    [back, head, overview, writeSec, gallerySec].forEach(function (el) { if (el) root.appendChild(el); });
  }

  if ($('projects-list')) renderHome();
  if ($('category-page')) renderCategory();
  if ($('project-page')) renderProject();
  $('year').textContent = new Date().getFullYear();

  /* ── phone menu: toggle, close on pick / Escape / tap outside ── */
  var bar = document.querySelector('.bar');
  var menuBtn = bar.querySelector('.menu-btn');
  function setMenu(open) {
    bar.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!bar.classList.contains('open')); });
  bar.querySelectorAll('.topnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bar.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener('click', function (e) { if (!bar.contains(e.target)) setMenu(false); });

  /* ── reveal on scroll (8px rise) ── */
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        // also reveal anything already scrolled past (anchor jumps, fast scrolls)
        if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
