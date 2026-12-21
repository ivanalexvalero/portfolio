// Revelado suave al entrar en pantalla. Sin listeners de scroll.
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  // Escalonado entre hermanos que entran juntos.
  items.forEach(function (el) {
    var siblings = el.parentElement ? el.parentElement.querySelectorAll(':scope > [data-reveal]') : [];
    var i = Array.prototype.indexOf.call(siblings, el);
    if (i > 0) el.style.setProperty('--d', Math.min(i, 5) * 70 + 'ms');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  items.forEach(function (el) { io.observe(el); });
})();
