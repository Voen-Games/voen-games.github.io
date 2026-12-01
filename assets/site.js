/* VOENGAMES — language switch + screenshot carousel. No dependencies. */
(function () {
  var html = document.documentElement;
  var KEY = 'voen-lang';

  function store(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }

  // ---- EN / TR ----
  function applyLang(l) {
    html.lang = l;
    var t = html.getAttribute('data-title-' + l);
    if (t) document.title = t;
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-set-lang') === l ? 'true' : 'false');
    }
  }
  // Pages with a fixed language (privacy pages) remember it for the next page.
  var fixed = html.getAttribute('data-fixed-lang');
  if (fixed) store(fixed);
  else applyLang(html.lang === 'tr' ? 'tr' : 'en');

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-set-lang]');
    if (!b) return;
    var l = b.getAttribute('data-set-lang');
    store(l);
    applyLang(l);
  });

  // ---- carousels ----
  var cars = document.querySelectorAll('.carousel');
  for (var c = 0; c < cars.length; c++) setup(cars[c]);

  function setup(car) {
    var track = car.querySelector('.track');
    var slides = track.querySelectorAll('.slide');
    function refresh() { slides = track.querySelectorAll('.slide'); }
    var dots = car.querySelector('.dots');
    if (!slides.length) return;
    var current = 0;

    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var s = slides[i];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: 'smooth' });
    }
    if (dots) {
      for (var i = 0; i < slides.length; i++) {
        var d = document.createElement('button');
        d.type = 'button';
        d.setAttribute('aria-label', (html.lang === 'tr' ? 'Görsel ' : 'Slide ') + (i + 1));
        d.addEventListener('click', go.bind(null, i));
        dots.appendChild(d);
      }
    }
    function mark() {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = Infinity;
      for (var i = 0; i < slides.length; i++) {
        var center = slides[i].offsetLeft + slides[i].offsetWidth / 2;
        var dist = Math.abs(center - mid);
        if (dist < bd) { bd = dist; best = i; }
      }
      current = best;
      if (dots) for (var j = 0; j < dots.children.length; j++) dots.children[j].setAttribute('aria-current', j === best ? 'true' : 'false');
    }
    function fits() { car.classList.toggle('fits', track.scrollWidth <= track.clientWidth + 2); }
    window.addEventListener('resize', fits);
    var raf;
    track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(mark); }, { passive: true });
    window.addEventListener('resize', mark);
    var prev = car.querySelector('.arrow.prev'), next = car.querySelector('.arrow.next');
    if (prev) prev.addEventListener('click', function () { go(current - 1); });
    if (next) next.addEventListener('click', function () { go(current + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    });
    // A screenshot that is missing should not leave an empty frame.
    var imgs = track.querySelectorAll('.slide.shot img');
    for (var k = 0; k < imgs.length; k++) imgs[k].addEventListener('error', function () {
      this.closest('.slide').remove(); refresh();
      if (dots && dots.lastChild) dots.removeChild(dots.lastChild);
      mark();
    });
    fits();
    mark();
  }
})();
