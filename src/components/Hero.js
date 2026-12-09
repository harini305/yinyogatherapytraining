'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Img from './Img';
import { upcoming, BUILD_DATE } from '@/data';

const FRAMES = [
  { name: 'hero-graduation', alt: 'Graduates raising their arms on the beach at sunset', pos: '62% 40%' },
  { name: 'hero-garden', alt: 'A Yin Yoga class resting on mats in a tropical garden', pos: '60% 50%' },
  { name: 'hero-shore', alt: 'Two students practising yoga on the shore at sunrise', pos: '70% 50%' },
  { name: 'hero-goa', alt: 'Nalanda Retreat beachfront lounge in Goa', pos: '50% 50%' },
];
const HOLD = 6.5;

export default function Hero() {
  const root = useRef(null);
  const [today, setToday] = useState(BUILD_DATE);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  const next = upcoming(today)[0];

  useEffect(() => {
    const el = root.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      // Masked headline: each line rises from behind its own baseline, then the rest fades up.
      if (!reduce) {
        gsap.fromTo('.hero-line > span', { yPercent: 105 }, { yPercent: 0, duration: 0.9, ease: 'yinOut', stagger: 0.11, delay: 0.15 });
        gsap.fromTo('.hero-after', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'yinOut', delay: 0.55, stagger: 0.06 });
      }
      // Crossfade: one zoom wrapper per frame, opacity-only fades, gentle sine ease (no shake).
      const frames = gsap.utils.toArray('.hero-frame', el);
      const zooms = frames.map((f) => f.querySelector('.hero-zoom'));
      gsap.set(frames, { opacity: (i) => (i === 0 ? 1 : 0) });
      if (reduce) return;
      gsap.fromTo(zooms[0], { scale: 1.02 }, { scale: 1.045, duration: HOLD + 2, ease: 'sine.inOut' });
      const tl = gsap.timeline({ repeat: -1, delay: HOLD });
      frames.forEach((f, i) => {
        const n = (i + 1) % frames.length;
        // incoming frame sits on top and fades in; the outgoing one is cleared only after it is fully covered
        tl.set(frames[n], { zIndex: 2 });
        tl.add(() => gsap.fromTo(zooms[n], { scale: 1.02 }, { scale: 1.045, duration: HOLD + 2, ease: 'sine.inOut', overwrite: true }));
        tl.to(frames[n], { opacity: 1, duration: 1.6, ease: 'sine.inOut' }, '<');
        tl.set(frames[i], { opacity: 0, zIndex: 0 });
        tl.set(frames[n], { zIndex: 1 });
        tl.to({}, { duration: HOLD });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero on-dark" ref={root} aria-label="Introduction">
      <div className="hero-media">
        {FRAMES.map((f, i) => (
          <div className="hero-frame" key={f.name} style={{ zIndex: i === 0 ? 1 : 0 }}>
            <div className="hero-zoom">
              <Img name={f.name} alt={i === 0 ? f.alt : ''} priority={i === 0} sizes="100vw" style={{ objectPosition: f.pos }} />
            </div>
          </div>
        ))}
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="wrap hero-content">
        <h1 className="hero-title">
          <span className="hero-line"><span>Yin Yoga Therapy®</span></span>
          <span className="hero-line"><span>Teacher Training</span></span>
        </h1>
        <p className="hero-sub hero-after">
          We offer 100, 200 and 300 hour Yoga Alliance-affiliated Yin Yoga teacher training courses in Bali, India, Thailand and Sri Lanka.
        </p>
        <div className="btn-row hero-after">
          <Link href="/trainings" prefetch={false} className="btn btn-coral">See all dates</Link>
          <Link href="/venues" prefetch={false} className="btn btn-ghost">See all locations</Link>
        </div>
      </div>

      <dl className="hero-facts hero-after">
        <div className="wrap hero-facts-row">
          {next && (
            <div>
              <dt>Next training starts</dt>
              <dd>
                <Link href={`/trainings?open=${next.slug}`} prefetch={false}>{next.range}</Link>
                <span>{next.title}, {next.venueName}</span>
              </dd>
            </div>
          )}
          <div>
            <dt>Certification</dt>
            <dd>Yoga Alliance RYS 200 &amp; RYS 300<span>and Continuing Education Provider (YACEP)</span></dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>5 venues in 4 countries<span>Bali, Goa, Koh Phangan and Sri Lanka</span></dd>
          </div>
        </div>
      </dl>
    </section>
  );
}
