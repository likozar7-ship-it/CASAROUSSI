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

  var items = document.querySelectorAll('.reveal');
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

  var filters = document.querySelectorAll('.filter');
  var shots = document.querySelectorAll('.shot');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      shots.forEach(function (s) {
        s.hidden = !(cat === 'todos' || s.getAttribute('data-cat') === cat);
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
