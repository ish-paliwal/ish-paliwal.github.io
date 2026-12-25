/* Cursor spotlight: a white glow that follows the pointer along card borders.
   This file tracks the pointer; the glow itself is .spotlight in styles.css.
   Load it after main.js, which renders the cards. */
(function () {
  'use strict';

  // Which borders glow. Add or remove selectors here; each target needs a full border.
  var TARGETS = '.card, .skill-group';

  // Mouse or trackpad only, and never when reduced motion is on. Checked live, so changing the setting applies at once.
  var allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

  function attach(el) {
    var frame = 0, x = 0, y = 0;

    function paint() {
      frame = 0;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      // the card grows on hover, so convert screen pixels back to the card's own pixels
      el.style.setProperty('--spotlight-x', ((x - r.left) * el.offsetWidth / r.width).toFixed(1) + 'px');
      el.style.setProperty('--spotlight-y', ((y - r.top) * el.offsetHeight / r.height).toFixed(1) + 'px');
    }
    function track(e) {
      if (!allowed.matches || e.pointerType === 'touch') return;
      x = e.clientX; y = e.clientY;
      el.classList.add('is-lit');
      if (!frame) frame = requestAnimationFrame(paint); // at most one update per frame
    }
    function leave() { el.classList.remove('is-lit'); } // keeps its last position, so it fades out in place

    el.classList.add('spotlight');
    el.addEventListener('pointerenter', track);
    el.addEventListener('pointermove', track, { passive: true });
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointercancel', leave);
  }

  document.querySelectorAll(TARGETS).forEach(attach);
})();
