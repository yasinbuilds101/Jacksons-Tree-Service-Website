/* Jackson's Tree Service main.js
   No dependencies. Progressive enhancement only:
   every feature degrades to a working page without JS. */
(function () {
  'use strict';

  var docEl = document.documentElement;
  docEl.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Sticky header state ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hero photo crossfade (the signature move) ---------- */
  var heroPhotos = document.querySelectorAll('.hero__photo-stack img');
  var heroTimer = null;

  function startCrossfade() {
    if (heroPhotos.length < 2 || reduceMotion.matches) return;
    var idx = 0;
    heroTimer = setInterval(function () {
      if (document.hidden) return; /* pause when tab is hidden */
      heroPhotos[idx].classList.remove('is-active');
      idx = (idx + 1) % heroPhotos.length;
      heroPhotos[idx].classList.add('is-active');
    }, 5200);
  }
  startCrossfade();

  /* ---------- Decorative hero rings (behind the photo) ---------- */
  var heroRings = document.querySelector('.hero__rings');
  if (heroRings) {
    var NS = 'http://www.w3.org/2000/svg';
    for (var i = 0; i < 14; i++) {
      var c = document.createElementNS(NS, 'circle');
      var r = 88 + i * 10.5;
      c.setAttribute('cx', 200); c.setAttribute('cy', 200); c.setAttribute('r', r);
      c.setAttribute('fill', 'none');
      c.setAttribute('stroke', i % 2 === 0 ? '#C7CFB9' : '#B4BEA5');
      c.setAttribute('stroke-width', i % 2 === 0 ? 2.4 : 1.4);
      c.setAttribute('opacity', String(Math.max(0.14, 0.72 - i * 0.05)));
      heroRings.appendChild(c);
    }
  }

  /* ---------- The live thing: count the rings (1984 → today) ---------- */
  var START_YEAR = 1984;
  var ringsBox = document.getElementById('rings');
  var ringsDisc = document.querySelector('.rings__disc');
  var readout = document.getElementById('rings-readout');

  if (ringsDisc && readout) {
    var NS2 = 'http://www.w3.org/2000/svg';
    var thisYear = new Date().getFullYear();
    var years = thisYear - START_YEAR + 1; /* inclusive: 1984..thisYear */
    var maxRings = 26; /* draw every ~other year for legibility */
    var step = Math.max(1, Math.round(years / maxRings));
    var circles = [];

    function setRingLabels() {
      /* year labels on the disc: start, middle, today */
      function label(txt, x, y, anchor) {
        var t = document.createElementNS(NS2, 'text');
        t.setAttribute('x', x); t.setAttribute('y', y);
        t.setAttribute('text-anchor', anchor || 'middle');
        t.setAttribute('fill', '#C9D3C4');
        t.setAttribute('font-size', '15');
        t.setAttribute('font-weight', '600');
        t.setAttribute('font-family', 'inherit');
        t.textContent = txt;
        ringsDisc.appendChild(t);
      }
      label(String(START_YEAR), 200, 232);
      label(String(Math.round((START_YEAR + thisYear) / 2 / 10) * 10), 286, 116, 'start');
      label(String(thisYear), 200, 14);
    }
    /* center dot = the first year */
    var core = document.createElementNS(NS2, 'circle');
    core.setAttribute('cx', 200); core.setAttribute('cy', 200); core.setAttribute('r', 7);
    core.setAttribute('fill', '#8F2436');
    ringsDisc.appendChild(core);

    for (var y = step; y <= years; y += step) {
      var ring = document.createElementNS(NS2, 'circle');
      var radius = 7 + (y / years) * 182;
      ring.setAttribute('cx', 200); ring.setAttribute('cy', 200);
      ring.setAttribute('r', radius.toFixed(1));
      ring.setAttribute('fill', 'none');
      ring.setAttribute('stroke', y % (step * 2) === 0 ? '#5F7268' : '#48594F');
      ring.setAttribute('stroke-width', (y % (step * 2) === 0 ? 2.6 : 1.8).toFixed(1));
      ring.dataset.year = String(START_YEAR + y - 1);
      ring.dataset.index = String(y);
      ringsDisc.appendChild(ring);
      circles.push(ring);
    }

    setRingLabels();

    var DEFAULT_READOUT = readout.innerHTML;

    function showReadout(year, extra) {
      readout.innerHTML = '<span class="rings__year">' + year + '</span>: ' + extra;
    }

    function highlight(year) {
      var best = null, bestDiff = 1e9;
      circles.forEach(function (c) {
        c.setAttribute('stroke', c.dataset.baseStroke);
        c.setAttribute('stroke-width', c.dataset.baseW);
        var diff = Math.abs(parseInt(c.dataset.year, 10) - year);
        if (diff < bestDiff) { bestDiff = diff; best = c; }
      });
      if (best) {
        best.setAttribute('stroke', '#D9838F');
        best.setAttribute('stroke-width', '5');
      }
    }

    function clearHighlight() {
      circles.forEach(function (c) {
        c.setAttribute('stroke', c.dataset.baseStroke);
        c.setAttribute('stroke-width', c.dataset.baseW);
      });
    }

    circles.forEach(function (c) { c.dataset.baseStroke = c.getAttribute('stroke'); c.dataset.baseW = c.getAttribute('stroke-width'); });

    ringsDisc.addEventListener('pointermove', function (e) {
      var rect = ringsDisc.getBoundingClientRect();
      var dx = e.clientX - (rect.left + rect.width / 2);
      var dy = e.clientY - (rect.top + rect.height / 2);
      var dist = Math.sqrt(dx * dx + dy * dy);
      var unit = (rect.width / 2) / 189; /* px per radius unit */
      var rUnit = Math.max(7, Math.min(189, dist / unit));
      var year = Math.round(START_YEAR + ((rUnit - 7) / 182) * (years - 1));
      year = Math.max(START_YEAR, Math.min(thisYear, year));
      highlight(year);
      var ago = thisYear - year;
      var ringNo = Math.max(1, Math.round(((rUnit - 7) / 182) * years));
      var extra = ago === 0
        ? 'the newest ring, today, and counting.'
        : (ago >= years - 1
          ? 'where it started. '
          : ago + ' years ago, ring ' + ringNo + ' of ' + years + '. ');
      showReadout(year, extra + 'Keep hovering to read other years.');
    });

    ringsDisc.addEventListener('pointerleave', function () {
      clearHighlight();
      readout.innerHTML = DEFAULT_READOUT;
    });

    /* Draw-in on first view */
    if (!reduceMotion.matches && 'IntersectionObserver' in window) {
      var ringsObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            ringsDisc.classList.add('rings--in');
            circles.forEach(function (c, i) {
              c.style.setProperty('--rd', (i * 0.05).toFixed(2) + 's');
            });
            /* year counter runs alongside */
            var t0 = null;
            var dur = 1500;
            requestAnimationFrame(function tick(ts) {
              var s = readout.querySelector('.rings__year');
              if (!t0) t0 = ts;
              var p = Math.min(1, (ts - t0) / dur);
              var eased = 1 - Math.pow(1 - p, 3);
              var yr = Math.round(START_YEAR + eased * (thisYear - START_YEAR));
              if (s) s.textContent = String(yr);
              if (p < 1) requestAnimationFrame(tick);
              else if (yr === thisYear) showReadout(thisYear, 'the newest ring. Hover or tap any ring to read a year.');
            });
            ringsObs.disconnect();
          }
        });
      }, { threshold: 0.35 });
      ringsObs.observe(ringsDisc);
    } else {
      ringsDisc.classList.add('rings--in');
      circles.forEach(function (c) { c.style.setProperty('--rd', '0s'); });
    }
  }

  /* ---------- Scroll reveals ---------- */
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) { revObs.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ---------- FAQ: one open at a time (fallback for older browsers) ---------- */
  var faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });

  /* ---------- Estimate form: build the request, then call it in ---------- */
  var form = document.getElementById('estimate-form');
  if (form) {
    var msg = document.getElementById('coupon-msg');
    var done = document.getElementById('coupon-done');
    var summary = document.getElementById('coupon-summary');
    var copyBtn = document.getElementById('coupon-copy');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var els = form.elements;
      var name = els.name.value.trim();
      var phone = els.phone.value.trim();
      var service = els.service.value;
      var notes = els.notes.value.trim();

      var bad = false;
      [['name', name], ['phone', phone], ['service', service]].forEach(function (pair) {
        var field = els[pair[0]].closest('.coupon__field');
        if (!pair[1]) { field.classList.add('is-invalid'); bad = true; }
        else field.classList.remove('is-invalid');
      });

      if (bad) {
        msg.textContent = 'Please add your name, phone number and the service you need.';
        return;
      }
      msg.textContent = '';

      var lines = [
        'Estimate request for Jackson\'s Tree Service, LLC',
        '',
        'Name: ' + name,
        'Phone: ' + phone,
        'Service: ' + service
      ];
      if (notes) lines.push('About the job: ' + notes);
      lines.push('', 'Please call me to schedule a free on-site estimate.');

      summary.textContent = lines.join('\n');
      form.querySelectorAll('.coupon__left, .coupon__right, .coupon__notch').forEach(function (el) {
        el.style.display = 'none';
      });
      done.hidden = false;
      done.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
    });

    copyBtn.addEventListener('click', function () {
      var text = summary.textContent;
      function feedback() {
        copyBtn.textContent = 'Copied. Paste it anywhere.';
        setTimeout(function () { copyBtn.textContent = 'Copy request to clipboard'; }, 2400);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(feedback, function () { fallbackCopy(text, feedback); });
      } else {
        fallbackCopy(text, feedback);
      }
    });

    function fallbackCopy(text, cb) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); cb(); } catch (err) { /* selection stays visible */ }
      document.body.removeChild(ta);
    }
  }
})();
