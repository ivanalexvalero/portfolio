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

// Copiar el mail al portapapeles sin disparar el diálogo de "¿Abrir Mail?".
(function () {
  var buttons = document.querySelectorAll('[data-copy-email]');

  buttons.forEach(function (btn) {
    var label = btn.querySelector('[data-copy-label]');
    var original = label ? label.textContent : '';
    var timer = null;

    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email');

      function showCopied() {
        if (!label) return;
        label.textContent = '¡Copiado!';
        clearTimeout(timer);
        timer = setTimeout(function () { label.textContent = original; }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied, function () {});
      } else {
        var input = document.createElement('textarea');
        input.value = email;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        try { document.execCommand('copy'); showCopied(); } catch (e) {}
        document.body.removeChild(input);
      }
    });
  });
})();
