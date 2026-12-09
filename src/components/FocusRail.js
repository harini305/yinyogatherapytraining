'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import Img from './Img';
import { FOCUS } from '@/data';

// Native scroll-snap rail with mouse drag (touch and trackpad scroll natively). No arrow controls.
export default function FocusRail() {
  const ref = useRef(null);
  const drag = useRef(null);
  const onDown = (e) => {
    if (e.pointerType !== 'mouse' || ref.current.classList.contains('is-pinned')) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false, id: e.pointerId };
    ref.current.classList.add('is-dragging');
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    if (drag.current.moved && !ref.current.hasPointerCapture(drag.current.id)) ref.current.setPointerCapture(drag.current.id);
    ref.current.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => {
    if (!drag.current) return;
    ref.current.classList.remove('is-dragging');
    setTimeout(() => { drag.current = null; }, 0);
  };
  const onClick = (e) => { if (drag.current?.moved) e.preventDefault(); };

  // Desktop: the section pins under the header and vertical scrolling moves the cards sideways
  // until the last card is in view, then the page continues to the next section.
  // Phones and reduced motion keep the normal swipe/drag row.
  useEffect(() => {
    const rail = ref.current;
    const section = rail.closest('section');
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
      rail.classList.add('is-pinned');
      const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 84;
      const distance = () => Math.max(0, rail.scrollWidth - rail.clientWidth + parseFloat(getComputedStyle(rail).paddingLeft));
      const tween = gsap.to(rail, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: () => `top ${headerH()}px`,
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      return () => { tween.scrollTrigger?.kill(); tween.kill(); rail.classList.remove('is-pinned'); gsap.set(rail, { clearProps: 'transform' }); };
    });
    return () => mm.revert();
  }, []);

  return (
    <ul
      className="rail"
      ref={ref}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      aria-label="Focus areas, scroll sideways"
    >
      {FOCUS.map((f) => (
        <li key={f.key} className="rail-item">
          <Link href={`/trainings?focus=${f.filter || f.key}`} prefetch={false} className="focus-card hover-zoom" onClick={onClick} draggable={false}>
            <div className="ph focus-img"><Img name={f.image} alt="" sizes="(min-width: 900px) 22vw, 70vw" /></div>
            <h3>{f.label}</h3>
            <p>{f.text}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
