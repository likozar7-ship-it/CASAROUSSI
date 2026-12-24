(function () {
  document.documentElement.classList.add('js');

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
  }

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function addAll(sel, cls) {
    document.querySelectorAll(sel).forEach(function (el) { el.classList.add(cls); });
  }
  addAll('.section-head > *, .cta h2, .cta p, .cta .actions, .shot, .info li, .form, .after-grid, .footer-grid > *, .checks li', 'reveal');
  addAll('.card-img, .svc-img, .statement-img, .mosaic figure', 'rv-img');
  addAll('.steps, .cta svg', 'rv-line');

  document.querySelectorAll('.cards, .gallery').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--d', ((i % 3) * 0.12) + 's'); });
  });
  document.querySelectorAll('.steps, .mosaic, .checks, .info, .footer-grid, .strip ul, .section-head').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--d', (Math.min(i, 6) * 0.1) + 's'); });
  });

  var items = document.querySelectorAll('.reveal, .rv-img, .rv-line');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var header = document.querySelector('.site-header');
  var heroImg = document.querySelector('.hero-img');
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || 0;
    if (header) { header.classList.toggle('scrolled', y > 24); }
    if (heroImg && !reduce) { heroImg.style.translate = '0 ' + Math.min(y * 0.18, 170) + 'px'; }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  var filters = document.querySelectorAll('.filter');
  var shots = document.querySelectorAll('.shot');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      var n = 0;
      shots.forEach(function (s) {
        var visible = cat === 'todos' || s.getAttribute('data-cat') === cat;
        s.hidden = !visible;
        if (visible) {
          s.classList.remove('pop');
          void s.offsetWidth;
          s.style.setProperty('--d', ((n % 3) * 0.08) + 's');
          s.classList.add('in', 'pop');
          n += 1;
        }
      });
    });
  });

  var form = document.getElementById('form-contacto');
  if (form) {
    var estado = document.getElementById('form-estado');
    var boton = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      boton.disabled = true;
      boton.textContent = 'Enviando…';
      estado.className = 'form-status';
      estado.textContent = '';
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (res) {
        if (!res.ok) { throw new Error('estado ' + res.status); }
        form.reset();
        estado.className = 'form-status ok';
        estado.textContent = 'Mensaje enviado. Te responderemos lo antes posible.';
      }).catch(function () {
        estado.className = 'form-status error';
        estado.textContent = 'No se ha podido enviar. Llámanos o escríbenos por WhatsApp.';
      }).then(function () {
        boton.disabled = false;
        boton.textContent = 'Enviar mensaje';
      });
    });
  }

  var year = document.getElementById('anio');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
