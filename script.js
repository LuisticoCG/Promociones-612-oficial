/* =====================================================
   script.js | Promociones 612 Oficial
   Cada bloque está numerado y explica qué hace.
   ===================================================== */
(function () {
  'use strict';

  /* Ayudas: atajos para buscar elementos y detectar preferencias del usuario */
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches; // poco movimiento
  const conMouse = matchMedia('(hover: hover)').matches;                    // no es pantalla táctil

  /* 1. PANTALLA DE CARGA
     Se quita cuando la página terminó de cargar (mínimo ~1 segundo para que se vea). */
  const t0 = Date.now();
  const quitarCarga = () => document.body.classList.add('cargado');
  addEventListener('load', () => setTimeout(quitarCarga, reducido ? 0 : Math.max(0, 1100 - (Date.now() - t0))));
  setTimeout(quitarCarga, 4000); // seguro: pase lo que pase, a los 4 s se quita

  /* 2. MENÚ MÓVIL: abre/cierra y cambia la hamburguesa a X */
  const menu = $('#menu'), btnMenu = $('#menuBtn');
  const cerrarMenu = () => {
    menu.classList.remove('open');
    btnMenu.classList.remove('activo');
    btnMenu.setAttribute('aria-expanded', 'false');
  };
  btnMenu.addEventListener('click', () => {
    const abierto = menu.classList.toggle('open');
    btnMenu.classList.toggle('activo', abierto);
    btnMenu.setAttribute('aria-expanded', abierto);
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', cerrarMenu));

  /* 3. EFECTOS AL HACER SCROLL
     Barra de progreso, menú que se oscurece, botón de subir y parallax del "612".
     requestAnimationFrame evita que el scroll se sienta pesado. */
  const barra = $('#progreso'), header = $('header'), subir = $('#subir'), hero = $('.hero');
  let esperando = false;
  function alScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    header.classList.toggle('scrolled', y > 60);
    subir.classList.toggle('visible', y > 600);
    if (!reducido && y < innerHeight) hero.style.setProperty('--py', y * 0.25 + 'px');
    esperando = false;
  }
  addEventListener('scroll', () => {
    if (!esperando) { esperando = true; requestAnimationFrame(alScroll); }
  }, { passive: true });
  alScroll();
  subir.addEventListener('click', () => scrollTo({ top: 0, behavior: reducido ? 'auto' : 'smooth' }));

  /* 4. MENÚ ACTIVO: resalta el enlace de la sección que estás viendo */
  const enlaces = $$('.nav-links a');
  const espia = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.id === 'nosotros' ? 'inicio' : e.target.id; // "Quiénes somos" cuenta como Inicio
      enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => espia.observe(s));

  /* 5. TEXTO QUE SE ESCRIBE SOLO en el hero (rudos, técnicos, leyendas...) */
  const rota = $('#rota');
  if (rota) {
    const palabras = ['rudos', 'técnicos', 'leyendas', 'nuevas promesas'];
    if (reducido) rota.textContent = palabras[0];
    else {
      let p = 0, c = 0, borrando = false;
      (function escribir() {
        const w = palabras[p];
        c += borrando ? -1 : 1;
        rota.textContent = w.slice(0, c);
        let espera = borrando ? 45 : 90;
        if (!borrando && c === w.length) { borrando = true; espera = 1600; }      // pausa con la palabra completa
        else if (borrando && c === 0) { borrando = false; p = (p + 1) % palabras.length; espera = 350; }
        setTimeout(escribir, espera);
      })();
    }
  }

  /* 6. BRASAS que suben en el hero (canvas)
     Rojas y doradas, como los colores de la página. Se pausan cuando no se ven. */
  const lienzo = $('#brasas');
  if (lienzo && !reducido) {
    const ctx = lienzo.getContext('2d');
    const cantidad = matchMedia('(max-width:860px)').matches ? 28 : 60;
    let w, h, visible = true, corriendo = false;
    const brasas = [];
    const medir = () => { w = lienzo.width = lienzo.offsetWidth; h = lienzo.height = lienzo.offsetHeight; };
    const nueva = alAzar => ({
      x: Math.random() * w, y: alAzar ? Math.random() * h : h + 10,
      r: Math.random() * 2.2 + 0.6, vy: Math.random() * 0.8 + 0.3,
      dx: Math.random() * 0.6 - 0.3, fase: Math.random() * 6.28, oro: Math.random() < 0.35
    });
    medir();
    addEventListener('resize', medir);
    for (let i = 0; i < cantidad; i++) brasas.push(nueva(true));
    function bucle() {
      if (!visible) { corriendo = false; return; }
      corriendo = true;
      ctx.clearRect(0, 0, w, h);
      brasas.forEach((b, i) => {
        b.y -= b.vy; b.fase += 0.02; b.x += b.dx + Math.sin(b.fase) * 0.4; // sube y se mece
        if (b.y < -10) brasas[i] = nueva(false);
        const alfa = Math.max(0, Math.min(1, b.y / h + 0.2)) * 0.8;         // se apaga al subir
        const color = b.oro ? '242,193,78' : '209,27,27';
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, 6.283);
        ctx.shadowBlur = 8; ctx.shadowColor = 'rgb(' + color + ')';
        ctx.fillStyle = 'rgba(' + color + ',' + alfa + ')';
        ctx.fill();
      });
      requestAnimationFrame(bucle);
    }
    new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible && !corriendo) bucle(); }).observe(lienzo);
  }

  /* 7. LUZ ROJA que sigue al mouse dentro del hero */
  if (conMouse && !reducido) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', e.clientX - r.left + 'px');
      hero.style.setProperty('--my', e.clientY - r.top + 'px');
    });
  }

  /* 8. CINTA EN MOVIMIENTO: se duplica el contenido para que el ciclo nunca se corte */
  const pista = $('.cinta-pista');
  if (pista) pista.innerHTML += pista.innerHTML;

  /* 9. APARECER AL HACER SCROLL
     A cada grupo se le da un tipo de animación y un pequeño retraso escalonado.
     reveal = sube | reveal-img = se destapa | reveal-pop = salta */
  const aparecer = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      aparecer.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  [
    ['reveal', '.seccion-titulo,.seccion-sub,.nosotros-txt>*,.sub-cat,.filtros,.evento-info>*,.escuela-txt>*'],
    ['reveal-img', '.nosotros-fotos img,.escuela-fotos img,.evento-cartel,.galeria a'],
    ['reveal-pop', '.card,.red']
  ].forEach(([clase, selector]) => $$(selector).forEach(el => {
    el.classList.add(clase);
    const pos = Array.from(el.parentNode.children).indexOf(el);
    el.style.setProperty('--d', (pos % 6) * 0.08 + 's'); // retraso escalonado
    if (reducido) el.classList.add('visto'); else aparecer.observe(el);
  }));

  /* 10. NÚMEROS QUE SUBEN (612, +50, 100%) cuando se ven en pantalla */
  $$('[data-count]').forEach(el => {
    const meta = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reducido) return;
    el.textContent = pre + '0' + suf;
    new IntersectionObserver((e, obs) => {
      if (!e[0].isIntersecting) return;
      obs.disconnect();
      const inicio = performance.now(), duracion = 1600;
      (function paso(ahora) {
        const p = Math.min(1, (ahora - inicio) / duracion);
        el.textContent = pre + Math.round(meta * (1 - Math.pow(1 - p, 3))) + suf; // frena al final
        if (p < 1) requestAnimationFrame(paso);
      })(inicio);
    }, { threshold: 0.6 }).observe(el);
  });

  /* 11. TARJETAS INCLINADAS: se mueven en 3D según dónde pongas el mouse */
  if (conMouse && !reducido) {
    $$('.card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.transform = 'perspective(700px) rotateX(' + (0.5 - y) * 8 + 'deg) rotateY(' + (x - 0.5) * 10 + 'deg) translateY(-8px)';
        card.style.setProperty('--gx', x * 100 + '%');
        card.style.setProperty('--gy', y * 100 + '%');
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* 12. FILTRO DEL ROSTER: todos, solo rudos o solo técnicos */
  const filtros = $$('.filtro'), luchadores = $$('#luchadores .card');
  filtros.forEach(btn => btn.addEventListener('click', () => {
    filtros.forEach(f => { f.classList.toggle('activo', f === btn); f.setAttribute('aria-pressed', f === btn); });
    luchadores.forEach(c => {
      const mostrar = btn.dataset.filtro === 'todos' || c.dataset.rol === btn.dataset.filtro;
      c.hidden = !mostrar;
      if (mostrar) { c.classList.remove('visto'); void c.offsetWidth; c.classList.add('visto'); } // repite la animación
    });
  }));

  /* 13. CUENTA REGRESIVA al evento (la fecha está en data-fecha del HTML) */
  const cuenta = $('#cuenta');
  if (cuenta) {
    const meta = new Date(cuenta.dataset.fecha).getTime();
    const cifras = $$('.cuenta-num', cuenta);
    const tic = () => {
      const r = meta - Date.now();
      if (r <= 0) { cuenta.innerHTML = '<p class="cuenta-fin">¡La función ya comenzó!</p>'; clearInterval(reloj); return; }
      [Math.floor(r / 864e5), Math.floor(r % 864e5 / 36e5), Math.floor(r % 36e5 / 6e4), Math.floor(r % 6e4 / 1e3)]
        .forEach((v, i) => { cifras[i].textContent = String(v).padStart(2, '0'); });
    };
    const reloj = setInterval(tic, 1000);
    tic();
  }

  /* 14. GALERÍA AMPLIADA: clic en una foto la abre grande; flechas y Esc funcionan */
  const visor = $('#visor'), fotoGrande = $('img', visor), fotos = $$('.galeria a');
  let actual = 0, previo = null;
  function abrir(i) {
    actual = (i + fotos.length) % fotos.length;
    const a = fotos[actual];
    fotoGrande.src = a.href;
    fotoGrande.alt = $('img', a).alt;
    previo = previo || document.activeElement;
    visor.classList.add('abierto');
    document.body.style.overflow = 'hidden'; // evita que la página se mueva atrás
    $('.visor-cerrar').focus();
  }
  function cerrar() {
    visor.classList.remove('abierto');
    document.body.style.overflow = '';
    if (previo) previo.focus();
    previo = null;
  }
  fotos.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); abrir(i); }));
  $('.visor-cerrar').addEventListener('click', cerrar);
  $('.visor-prev').addEventListener('click', () => abrir(actual - 1));
  $('.visor-sig').addEventListener('click', () => abrir(actual + 1));
  visor.addEventListener('click', e => { if (e.target === visor) cerrar(); }); // clic en el fondo cierra
  addEventListener('keydown', e => {
    if (!visor.classList.contains('abierto')) return;
    if (e.key === 'Escape') cerrar();
    if (e.key === 'ArrowLeft') abrir(actual - 1);
    if (e.key === 'ArrowRight') abrir(actual + 1);
  });
})();
