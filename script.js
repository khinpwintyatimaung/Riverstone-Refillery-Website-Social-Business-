// Slideshow — only runs if slides exist on the page
(function () {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;

  let idx = 0;

  function showSlide(n) {
    slides.forEach(s => s.classList.remove('active'));
    idx = (n + slides.length) % slides.length;
    slides[idx].classList.add('active');
  }

  window.changeSlide = function (dir) { showSlide(idx + dir); };

  // Auto-advance every 3 seconds
  setInterval(() => showSlide(idx + 1), 3000);
})();
