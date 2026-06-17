/* ============================================================
   SNIPER AUTO TRADER — script.js
   ============================================================ */

(function () {
  'use strict';

  /* -------- Testimonial Slider -------- */
  const track   = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsWrap = document.getElementById('dotsContainer');

  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.testimonial-card'));
  let currentIndex = 0;
  let visibleCount = getVisibleCount();

  /* Build dots */
  const totalSlides = cards.length - visibleCount + 1;
  const dots = [];

  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
    dots.push(dot);
  }

  function getVisibleCount () {
    if (window.innerWidth <= 640)  return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getCardWidth () {
    const gap  = 24;
    const card = cards[0];
    return card.offsetWidth + gap;
  }

  function goTo (index) {
    const max = Math.max(0, cards.length - visibleCount);
    currentIndex = Math.max(0, Math.min(index, max));
    track.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
    track.style.transition = 'transform .4s cubic-bezier(.4,0,.2,1)';
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
  }

  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  /* Auto-advance */
  let autoplay = setInterval(() => goTo(currentIndex + 1 > cards.length - visibleCount ? 0 : currentIndex + 1), 5000);

  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoplay));
  track.parentElement.addEventListener('mouseleave', () => {
    clearInterval(autoplay);
    autoplay = setInterval(() => goTo(currentIndex + 1 > cards.length - visibleCount ? 0 : currentIndex + 1), 5000);
  });

  /* Recalculate on resize */
  window.addEventListener('resize', () => {
    visibleCount = getVisibleCount();
    goTo(0);
  });

  /* -------- Scroll-reveal -------- */
  const revealEls = document.querySelectorAll(
    '.product-card, .stat-item, .testimonial-card, .why__cta-box, .compare-table'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity .55s ease, transform .55s ease';
    observer.observe(el);
  });

  /* -------- Stat counter animation -------- */
  const statNums = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const raw = el.textContent.trim();
      const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
      const suffix = raw.replace(/[0-9.]/g, '');

      if (isNaN(num)) return;
      counterObserver.unobserve(el);

      let start = 0;
      const duration = 1400;
      const startTime = performance.now();

      function step (now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease     = 1 - Math.pow(1 - progress, 3);
        const current  = start + (num - start) * ease;

        el.textContent = (Number.isInteger(num) ? Math.round(current) : current.toFixed(1)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

})();
