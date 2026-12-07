(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- mobile menu ---------- */
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function closeMenu(focusBtn) {
    nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false');
    if (focusBtn) btn.focus();
  }
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true);
    });
  }

  /* ---------- hero video: pause control ---------- */
  var video = document.querySelector('.hero__video');
  var toggle = document.querySelector('.hero__toggle');
  if (video && toggle) {
    var setPaused = function (p) {
      if (p) video.pause(); else { var r = video.play(); if (r && r.catch) r.catch(function () {}); }
      toggle.setAttribute('aria-pressed', p ? 'true' : 'false');
      toggle.setAttribute('aria-label', p ? 'Play background video' : 'Pause background video');
    };
    if (reduce) setPaused(true);
    toggle.addEventListener('click', function () { setPaused(!video.paused); });
  }

  /* ---------- hero headline: split into words ---------- */
  var h1 = document.querySelector('.hero h1');
  if (h1 && !reduce) {
    var words = h1.textContent.trim().split(/\s+/);
    h1.setAttribute('aria-label', words.join(' '));
    h1.innerHTML = words.map(function (w, i) {
      return '<span class="w" aria-hidden="true"><span style="--i:' + i + '">' + w + '</span></span>';
    }).join(' ');
  }

  /* ---------- scroll reveal ---------- */
  var groups = [
    '.section__head', '.tabs', '.split > *', '.spec__item', '.chips li',
    '.news__lead', '.news__list li', '.cta__inner > *', '.who__foot', '.marquee__label'
  ];
  var targets = [];
  groups.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      var idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--i', Math.min(idx, 5));
      el.classList.add('reveal'); targets.push(el);
    });
  });
  var fig = document.querySelector('.products__figure');
  if (fig) { fig.classList.add('reveal--img'); targets.push(fig); }

  function runCounters(scope) {
    scope.querySelectorAll('[data-count]').forEach(function (el) {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      var end = parseInt(el.dataset.count, 10);
      if (reduce) { el.textContent = end; return; }
      var t0 = null, dur = 1400;
      el.textContent = '0';
      function step(t) {
        if (t0 === null) t0 = t;
        var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(end * e);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        runCounters(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-in'); });
    runCounters(document);
  }

  /* ---------- header: progress bar, hide on scroll down, show on scroll up ---------- */
  var header = document.querySelector('.site-header');
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    root.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (header) {
      header.classList.toggle('is-stuck', y > 8);
      var menuOpen = nav && nav.classList.contains('is-open');
      var hide = !reduce && !menuOpen && y > 400 && y > lastY + 4;
      var show = y < lastY - 4 || y <= 400;
      if (hide) header.classList.add('is-hidden');
      else if (show || menuOpen) header.classList.remove('is-hidden');
    }
    if (video && !reduce && y < window.innerHeight * 1.2) {
      video.classList.add('is-parallax');
      video.style.setProperty('--py', (y * 0.18).toFixed(1) + 'px');
    }
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  // keyboard focus must never land under a retracted header
  document.addEventListener('focusin', function (e) {
    if (header && header.contains(e.target)) header.classList.remove('is-hidden');
  });
  onScroll();
})();
