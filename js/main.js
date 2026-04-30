(function () {
  'use strict';

  // ── PAGE NAV ──
  window.goTo = function (id) {
    document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
    var t = document.getElementById(id);
    if (!t) return;
    t.classList.add('active');
    t.scrollTop = 0;
    setTimeout(function () { triggerReveals(t); }, 80);
  };

  function triggerReveals(container) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add('in');
      });
    }, { threshold: 0.08 });
    if (!container) return;
    container.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.remove('in');
      obs.observe(el);
    });
  }

  var p1 = document.getElementById('p1');
  if (p1) triggerReveals(p1);

  ['p3', 'p4', 'p5'].forEach(function (id) {
    var page = document.getElementById(id);
    if (!page) return;
    page.addEventListener('scroll', function () {
      page.querySelectorAll('.reveal:not(.in)').forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
          el.classList.add('in');
        }
      });
    });
  });

  // ── CURSOR (only when fine pointer) ──
  var cur = document.getElementById('cur');
  var ring = document.getElementById('ring');
  if (!cur || !ring) return;

  var mx = -20, my = -20, rx = -40, ry = -40;
  var useCursor = window.matchMedia('(pointer: fine)').matches;

  if (!useCursor) {
    cur.style.display = 'none';
    ring.style.display = 'none';
    return;
  }

  window.addEventListener('mousemove', function (e) {
    mx = e.clientX;
    my = e.clientY;
    cur.style.left = (mx - 5) + 'px';
    cur.style.top = (my - 5) + 'px';
  });

  function moveRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = (rx - 17) + 'px';
    ring.style.top = (ry - 17) + 'px';
    requestAnimationFrame(moveRing);
  }
  moveRing();

  var hoverEls = 'a, button, .cr-card, .am-proj, .bs-proj, .path, .cr-q, .bs-q';
  document.querySelectorAll(hoverEls).forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      ring.style.width = '56px';
      ring.style.height = '56px';
      ring.style.borderColor = 'rgba(255,255,255,1)';
    });
    el.addEventListener('mouseleave', function () {
      ring.style.width = '34px';
      ring.style.height = '34px';
      ring.style.borderColor = 'rgba(255,255,255,0.75)';
    });
  });
})();
