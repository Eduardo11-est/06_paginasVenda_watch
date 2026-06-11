import { animate, scroll, inView } from "framer-motion";

document.querySelectorAll('.scroll-reveal').forEach(el => {
  el.classList.add('scroll-reveal--init');
  const delay = parseFloat(el.style.transitionDelay) || 0;
  inView(el, () => {
    el.classList.remove('scroll-reveal--init');
    animate(el, { opacity: 1, y: 0 }, { duration: 0.8, ease: "easeOut", delay });
  }, { amount: 0.15 });
});

const watchImg = document.getElementById('hero-watch');
if (watchImg) {
  scroll(animate(watchImg, { rotate: [0, 2.5], y: [0, -8] }, { ease: "linear" }));
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
