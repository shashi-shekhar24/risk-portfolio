'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Scroll storytelling for the page. The markup is complete and readable on its own;
 * this only adds motion, and adds none under prefers-reduced-motion.
 *
 *  [data-split]       name: words rise out of a mask on load
 *  [data-words]       statement: words brighten as the section is scrolled through
 *  [data-scene]       chapter: photo eases in while [data-scene-copy] rises over it
 *  [data-parallax]    small vertical drift tied to scroll
 *  [data-timeline]    experience: a rule fills with scroll progress
 *  [data-reveal]      fade-up once when entering the viewport
 */
export default function Story() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const restore: Array<() => void> = [];

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9, anchors: { offset: -72 } });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    root.classList.add('story-on');

    const ctx = gsap.context(() => {
      // Name: each word rises out of its own mask.
      document.querySelectorAll<HTMLElement>('[data-split]').forEach(el => {
        const words = el.querySelectorAll('.split-word');
        gsap.fromTo(words, { yPercent: 105 }, { yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.09, delay: 0.1 });
      });

      // Statement: words go from quiet to full as the section passes the middle of the screen.
      document.querySelectorAll<HTMLElement>('[data-words]').forEach(el => {
        const source = el.textContent ?? '';
        const original = Array.from(el.childNodes);
        const sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = source;
        const visual = document.createElement('span');
        visual.setAttribute('aria-hidden', 'true');
        source.split(/(\s+)/).forEach(part => {
          if (!part.trim()) return visual.appendChild(document.createTextNode(part));
          const w = document.createElement('span');
          w.className = 'scrub-word';
          w.textContent = part;
          visual.appendChild(w);
        });
        el.replaceChildren(sr, visual);
        restore.push(() => el.replaceChildren(...original));
        gsap.fromTo(
          visual.querySelectorAll('.scrub-word'),
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: 0.8 },
          },
        );
      });

      // Chapters: while the photo holds (CSS sticky), it settles from a slight zoom and the title rises over it.
      document.querySelectorAll<HTMLElement>('[data-scene]').forEach(scene => {
        const media = scene.querySelector('[data-scene-media]');
        const copy = scene.querySelectorAll('[data-scene-copy] > *');
        const shade = scene.querySelector('[data-scene-shade]');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: scene, start: 'top 70%', end: 'bottom bottom', scrub: 1 },
        });
        if (media) tl.fromTo(media, { scale: 1.14 }, { scale: 1, ease: 'none' }, 0);
        if (shade) tl.fromTo(shade, { opacity: 0.35 }, { opacity: 0.85, ease: 'none' }, 0);
        tl.fromTo(copy, { y: 48, opacity: 0 }, { y: 0, opacity: 1, ease: 'none', stagger: 0.12 }, 0.15);
      });

      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach(el => {
        const speed = Number(el.dataset.parallax || -0.12);
        gsap.to(el, {
          y: () => window.innerHeight * speed,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top top', end: 'bottom top', scrub: 1, invalidateOnRefresh: true },
        });
      });

      // Experience: the timeline rule fills as the reader moves through the roles.
      document.querySelectorAll<HTMLElement>('[data-timeline]').forEach(list => {
        const fill = list.querySelector('[data-timeline-fill]');
        if (!fill) return;
        gsap.fromTo(fill, { scaleY: 0 }, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => {
        gsap.fromTo(el, { y: 36, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: Number(el.dataset.revealDelay || 0),
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
      restore.forEach(fn => fn());
      gsap.ticker.remove(tick);
      lenis.destroy();
      root.classList.remove('story-on');
    };
  }, []);

  return null;
}
