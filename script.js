window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.intro-item', { y: 28, opacity: 0, duration: .9, stagger: .13, ease: 'power3.out' });
  gsap.from('.hero-portrait', { scale: .94, opacity: 0, duration: 1.1, delay: .12, ease: 'power3.out' });
  gsap.to('.orbit-a', { rotation: '+=360', duration: 30, repeat: -1, ease: 'none' });
  gsap.to('.orbit-b', { rotation: '-=360', duration: 23, repeat: -1, ease: 'none' });
  gsap.utils.toArray('.section').forEach((section) => {
    gsap.from(section.querySelectorAll('.section-label, h2, .display-copy, .stack-grid, .education-list, .metrics'), {
      y: 30, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 78%' }
    });
  });
});
