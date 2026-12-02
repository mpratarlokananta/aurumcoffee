// Scroll-reveal animations for every section.
// Elements get the `reveal` class in the markup; this script toggles
// `is-visible` when they enter the viewport. Delay is set per element
// through the `--reveal-delay` CSS custom property.
(function () {
  var targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Once the entrance animation is done, drop the helper classes so
  // hover effects (e.g. the contact cards) use their own transitions.
  function show(element) {
    if (element.classList.contains('is-visible')) return;

    element.classList.add('is-visible');

    var cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      // Remove every reveal helper class. The direction/zoom variants carry
      // their own transform rules, so leaving them behind keeps elements
      // shifted or scaled forever (and makes the page overflow on phones).
      element.classList.remove(
        'reveal',
        'is-visible',
        'reveal-up',
        'reveal-left',
        'reveal-right',
        'reveal-zoom'
      );
      element.style.removeProperty('--reveal-delay');
    }

    element.addEventListener('transitionend', function (event) {
      if (event.target === element) cleanup();
    });

    // Fallback in case no transitionend event fires.
    window.setTimeout(cleanup, 2000);
  }

  // No IntersectionObserver (or reduced motion): show everything immediately.
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach(function (element) {
      element.classList.remove(
        'reveal',
        'reveal-up',
        'reveal-left',
        'reveal-right',
        'reveal-zoom'
      );
      element.style.removeProperty('--reveal-delay');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      show(entry.target);
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  targets.forEach(function (element) {
    observer.observe(element);
  });
})();
