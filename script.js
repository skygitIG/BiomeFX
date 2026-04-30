  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.style.transitionDelay = (i * 0.07) + 's';
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));

  // Promo code copy on click
  document.querySelector('.promo-tag code').addEventListener('click', function () {
    navigator.clipboard.writeText('HOTELSETCGUT20').then(() => {
      const orig = this.textContent;
      this.textContent = '✓ Copied!';
      setTimeout(() => this.textContent = orig, 1500);
    });
  });
  document.querySelector('.promo-tag code').style.cursor = 'pointer';
  document.querySelector('.promo-tag code').title = 'Click to copy';