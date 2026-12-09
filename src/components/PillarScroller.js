'use client';
import { useEffect, useRef, useState } from 'react';
import Img from './Img';
import { PILLARS } from '@/data';

// Sticky photo that crossfades as each pillar block passes the middle of the screen.
export default function PillarScroller({ intro }) {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const items = [...ref.current.querySelectorAll('.pillar')];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.i)); }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="pillars" ref={ref}>
      <div className="pillars-sticky">
        <div className="pillars-intro">{intro}</div>
        <div className="pillars-photo pebble" aria-hidden="true">
          {PILLARS.map((p, i) => (
            <div key={p.title} className={`ph${i === active ? ' is-on' : ''}`}>
              <Img name={p.image} alt="" sizes="(min-width: 900px) 34vw, 90vw" />
            </div>
          ))}
        </div>
      </div>
      <ul className="pillars-list">
        {PILLARS.map((p, i) => (
          <li key={p.title} className={`pillar${i === active ? ' is-active' : ''}`} data-i={i}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
