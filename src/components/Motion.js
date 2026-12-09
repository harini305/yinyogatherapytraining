'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);
// Strong ease-out from the animate skill's table (cubic-bezier(0.23, 1, 0.32, 1)).
if (!gsap.parseEase('yinOut')) CustomEase.create('yinOut', '0.23,1,0.32,1');

/**
 * Global motion layer, re-run on every route:
 *  - [data-reveal]: heading → text → picture entrances, staggered, once (opacity + transform).
 *  - [data-unmask]: photos open from a soft inset clip.
 *  - [data-ink]: the hand-drawn ink line draws with scroll (stroke-dashoffset).
 * Failsafe: anything in view that is still hidden after 2.2s is shown; reduced motion shows all.
 */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    window.__motionReady = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !root.classList.contains('motion')) {
      root.classList.remove('motion');
      root.classList.add('motion-done');
      document.querySelectorAll('[data-ink]').forEach((p) => { p.style.strokeDasharray = 'none'; });
      return;
    }

    const ctx = gsap.context(() => {
      const reveal = gsap.utils.toArray('[data-reveal]');
      ScrollTrigger.batch(reveal, {
        start: 'top 92%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'yinOut', stagger: 0.07, overwrite: true }),
      });

      gsap.utils.toArray('[data-unmask]').forEach((el) => {
        const ph = el.querySelector('.ph');
        if (!ph) return;
        gsap.to(ph, {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          duration: 1.1,
          ease: 'yinOut',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onComplete: () => { ph.style.clipPath = 'none'; },
        });
      });

      gsap.utils.toArray('[data-ink]').forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: p.closest('[data-ink-scope]') || p, start: 'top 85%', end: 'center 45%', scrub: 0.6 },
        });
      });
    });

    // Failsafe: never leave content hidden in the viewport.
    const t = setTimeout(() => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0 && getComputedStyle(el).opacity === '0') {
          gsap.to(el, { opacity: 1, y: 0, duration: 0.4, ease: 'yinOut' });
        }
      });
      document.querySelectorAll('[data-unmask] .ph').forEach((ph) => {
        const r = ph.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0 && !ph.style.clipPath) ph.style.clipPath = 'none';
      });
    }, 2200);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const fonts = document.fonts?.ready.then(refresh);

    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
      ctx.revert();
      void fonts;
    };
  }, [path]);

  return null;
}
