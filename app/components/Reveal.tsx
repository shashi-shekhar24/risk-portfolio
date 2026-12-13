'use client';

import { useEffect } from 'react';

/** Fades sections in as they enter the viewport. Does nothing under reduced motion. */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    // Anything already on screen stays put; only what is below the fold waits to reveal.
    items.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    });
    root.classList.add('reveal-on');

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    items.filter(el => !el.classList.contains('is-in')).forEach(el => io.observe(el));

    return () => {
      io.disconnect();
      root.classList.remove('reveal-on');
    };
  }, []);

  return null;
}
