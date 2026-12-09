'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Img from './Img';
import { upcoming, venueBy, BUILD_DATE } from '@/data';

// Editorial date rows; hovering or focusing a row crossfades the sticky venue photo.
export default function UpcomingRows({ count = 6 }) {
  const [today, setToday] = useState(BUILD_DATE);
  const [active, setActive] = useState(0);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  const rows = upcoming(today).slice(0, count);
  const venues = [...new Set(rows.map((r) => r.venue))];
  const activeVenue = rows[active]?.venue;

  return (
    <div className="upcoming">
      <div className="upcoming-photo" aria-hidden="true">
        {venues.map((v) => (
          <div key={v} className={`ph upcoming-img${v === activeVenue ? ' is-on' : ''}`}>
            <Img name={venueBy[v].image} alt="" sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
        ))}
        <p className="upcoming-caption">{venueBy[activeVenue]?.name}</p>
      </div>
      <ol className="upcoming-list">
        {rows.map((r, i) => (
          <li key={r.slug} data-reveal>
            <Link
              href={`/trainings?open=${r.slug}`}
              prefetch={false}
              className={`row-link${i === active ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="row-date">{r.range}</span>
              <span className="row-title">{r.title}</span>
              <span className="row-meta"><span>{r.length}</span><span>{venueBy[r.venue].short}</span></span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
