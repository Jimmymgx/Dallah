(function () {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var root = document.querySelector('[data-tabs]');
      var list = root.querySelector('.tablist');
      var ind = root.querySelector('.tab-ind');
      var tabs = [].slice.call(root.querySelectorAll('[role=tab]'));

      /* marketing dot grid: 45 filled, 12 orange, 8 rings, 14 dashed rings (79 in all) */
      var NS = 'http://www.w3.org/2000/svg';
      var svg = root.querySelector('[data-dots]');
      var gap = 31, r = 10, x0 = 20, y0 = 20;
      for (var i = 0; i < 79; i++) {
        var c = document.createElementNS(NS, 'circle');
        if (i < 45) { c.setAttribute('r', r); c.setAttribute('fill', '#c9d8cf'); }
        else if (i < 57) { c.setAttribute('r', r); c.setAttribute('fill', '#f68d35'); }
        else if (i < 65) { c.setAttribute('r', r - 1.5); c.setAttribute('fill', 'none'); c.setAttribute('stroke', '#fff'); c.setAttribute('stroke-width', '1.6'); }
        else { c.setAttribute('r', r - 1.5); c.setAttribute('fill', 'none'); c.setAttribute('stroke', '#9db8a8'); c.setAttribute('stroke-width', '1.6'); c.setAttribute('stroke-dasharray', '4 3'); }
        c.setAttribute('class', 'pop'); c.style.setProperty('--i', (i * 0.12).toFixed(2));
        svg.appendChild(c);
      }

      /* 20 dots per row on wide screens, 10 on phones so they stay legible */
      var narrow = window.matchMedia('(max-width: 560px)');
      function layoutDots() {
        var cols = narrow.matches ? 10 : 20;
        [].forEach.call(svg.children, function (c, i) {
          c.setAttribute('cx', x0 + (i % cols) * gap); c.setAttribute('cy', y0 + Math.floor(i / cols) * gap);
        });
        svg.setAttribute('viewBox', narrow.matches ? '0 0 319 257' : '0 0 640 150');
      }
      narrow.addEventListener('change', layoutDots);
      layoutDots();

      function count(el) {
        var end = parseInt(el.dataset.count, 10);
        if (reduce) { el.textContent = end; return; }
        var t0 = null;
        function step(t) { if (t0 === null) t0 = t; var p = Math.min((t - t0) / 1100, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); }
        el.textContent = '0'; requestAnimationFrame(step);
      }
      function place(t) {
        ind.style.width = t.offsetWidth + 'px';
        ind.style.height = t.offsetHeight + 'px';
        ind.style.setProperty('--x', t.offsetLeft + 'px');
        ind.style.setProperty('--y', t.offsetTop + 'px');
        list.setAttribute('aria-orientation', tabs[0].offsetTop === tabs[1].offsetTop ? 'horizontal' : 'vertical');
      }
      function select(t, first) {
        tabs.forEach(function (x) {
          var on = x === t;
          x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
          root.querySelector('#' + x.getAttribute('aria-controls')).hidden = !on;
        });
        place(t);
        var panel = root.querySelector('#' + t.getAttribute('aria-controls'));
        panel.querySelectorAll('[data-count]').forEach(count);
      }
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { select(t); });
        t.addEventListener('keydown', function (e) {
          var n = null;
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
          if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
          if (e.key === 'Home') n = tabs[0];
          if (e.key === 'End') n = tabs[tabs.length - 1];
          if (n) { e.preventDefault(); n.focus(); select(n); }
        });
      });
      window.addEventListener('resize', function () { place(tabs.filter(function (x) { return x.getAttribute('aria-selected') === 'true'; })[0]); });
      document.fonts && document.fonts.ready.then(function () { place(tabs.filter(function (x) { return x.getAttribute('aria-selected') === 'true'; })[0]); });
      place(tabs[0]);
    })();
