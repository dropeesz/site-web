// Home page entrance effects; isolated from the service quote pages.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '.home-section > .section-label, .home-section > .section-title, .home-section > .section-sub, .home-section .sobre-grid, .home-section .tech-card, .home-section .project-card, .home-section .cert-card, .home-section .servicos-intro, .home-section .pillar, .home-section .servico-card, .home-section .servicos-cta, .home-section .contact-btn'
  );
  if (!targets.length) return;

  document.body.classList.add('home-motion');
  targets.forEach((element, index) => {
    element.classList.add('home-reveal');
    if (element.matches('.tech-card, .project-card, .cert-card, .pillar, .servico-card, .contact-btn')) {
      element.classList.add(`home-delay-${(index % 3) + 1}`);
    }
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('home-in');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach((element) => observer.observe(element));
})();
