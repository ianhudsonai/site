import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Runs only when the inline script in Base.astro added `motion` to <html>, which it does only when the
// visitor has not asked for reduced motion. Everything here is progressive enhancement: without it, the
// page renders complete and crisp.

const root = document.documentElement;

function release() {
  root.classList.remove('motion');
}

function start() {
  window.__zineReady = true;

  /* Scrollcraft 2.5D layered hero parallax:
     Exact relative speed differentials across depth planes:
     - Background clean plate:  0.15x (lags deep in the room)
     - Interleaved display text: 0.60x (glides smoothly behind the monolith)
     - Subject monolith:        1.00x (anchors naturally to scroll)
     - Foreground dial:         1.30x (lifts subtly ahead in the foreground)
     Travel is bounded tightly so cut bottom edges never drift into view. */
  const hero = document.querySelector<HTMLElement>('[data-parallax-stage]');
  if (hero) {
    const layers = [...hero.querySelectorAll<HTMLElement>('[data-parallax]')];
    const isCompact = window.matchMedia('(max-width: 768px)').matches;
    const travel = isCompact ? 110 : 190;

    for (const el of layers) {
      const speed = Number.parseFloat(el.dataset.parallax ?? '1');
      if (!Number.isFinite(speed) || speed === 1) continue;
      // Positive delta = lags behind page scroll (moves down inside hero);
      // Negative delta = outpaces page scroll (moves up slightly inside hero).
      const deltaY = (1 - speed) * travel;
      gsap.fromTo(
        el,
        { y: 0 },
        {
          y: deltaY,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }
  }

  /* Reveals: sections rise cleanly into view once as they enter. */
  const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        gsap.fromTo(
          e.target,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'expo.out', delay: n++ * 0.05, clearProps: 'transform' },
        );
      }
    },
    { rootMargin: '0px 0px -2% 0px', threshold: 0.02 },
  );
  els.forEach((el) => io.observe(el));

  // Footer wordmark rises smoothly into place.
  const mark = document.querySelector<HTMLElement>('[data-rise]');
  if (mark) {
    gsap.fromTo(
      mark,
      { yPercent: 34 },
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
