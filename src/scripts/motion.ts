import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Runs only when the inline script in Base.astro added `motion` to <html>, which it does only when the
// visitor has not asked for reduced motion. Everything here is enhancement: without it the page is complete,
// and native scrolling is left alone so the page stays fast on phones.

const root = document.documentElement;

function release() {
  root.classList.remove('motion');
}

function start() {
  window.__zineReady = true;

  /* Reveals: the parts of each section rise into place as they enter, a beat apart, once. */
  const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        gsap.fromTo(
          e.target,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', delay: n++ * 0.08, clearProps: 'transform' },
        );
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
  );
  els.forEach((el) => io.observe(el));

  // The footer wordmark rises into place as the footer comes up.
  const mark = document.querySelector<HTMLElement>('[data-rise]');
  if (mark) {
    gsap.fromTo(
      mark,
      { yPercent: 38 },
      { yPercent: 0, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'top 25%', scrub: true } },
    );
  }
}

try {
  if (root.classList.contains('motion')) start();
} catch (err) {
  console.error('motion layer failed, falling back to the static page', err);
  release();
}

declare global {
  interface Window {
    __zineReady?: boolean;
  }
}
