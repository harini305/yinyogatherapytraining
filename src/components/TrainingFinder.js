'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import Img from './Img';
import { PROGRAMS, FILTER_FOCUS, LENGTHS, VENUES, venueBy, BUILD_DATE } from '@/data';

// The live thing: pick a length, a focus and a venue, and see the real dates.
// Rows expand in place; Enquire pre-fills the contact form with that training.
export default function TrainingFinder() {
  const [today, setToday] = useState(BUILD_DATE);
  const [len, setLen] = useState('all');
  const [focus, setFocus] = useState('all');
  const [venue, setVenue] = useState('all');
  const [open, setOpen] = useState(null);
  const [hover, setHover] = useState(null);
  const listRef = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    const q = new URLSearchParams(window.location.search);
    if (q.get('focus') && FILTER_FOCUS.some((f) => f.key === q.get('focus'))) setFocus(q.get('focus'));
    if (q.get('length')) setLen(Number(q.get('length')) || 'all');
    if (q.get('venue') && venueBy[q.get('venue')]) setVenue(q.get('venue'));
    const o = q.get('open');
    if (o && PROGRAMS.some((p) => p.slug === o)) {
      setOpen(o);
      requestAnimationFrame(() => document.getElementById(`row-${o}`)?.scrollIntoView({ block: 'center' }));
    }
  }, []);

  // Keep filters in the URL so a filtered view can be shared.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const q = new URLSearchParams();
    if (focus !== 'all') q.set('focus', focus);
    if (len !== 'all') q.set('length', len);
    if (venue !== 'all') q.set('venue', venue);
    const s = q.toString();
    window.history.replaceState(null, '', s ? `?${s}` : window.location.pathname);
  }, [focus, len, venue]);

  const rows = useMemo(
    () => PROGRAMS.filter((p) => p.end >= today && (len === 'all' || p.hours === len) && (focus === 'all' || p.focus === focus) && (venue === 'all' || p.venue === venue)),
    [today, len, focus, venue]
  );

  // Rows settle in when the filter changes (state indication, 200ms, opacity + transform).
  useEffect(() => {
    if (!listRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(listRef.current.children, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.22, ease: 'yinOut', stagger: 0.02, overwrite: true });
  }, [len, focus, venue]);

  const shown = rows.find((r) => r.slug === (hover || open)) || rows[0];
  const shownVenue = shown?.venue || 'nalanda';
  const reset = () => { setLen('all'); setFocus('all'); setVenue('all'); };

  return (
    <div className="finder">
      <aside className="finder-panel" aria-label="Filter trainings">
        <fieldset className="chips">
          <legend>Length</legend>
          <button type="button" aria-pressed={len === 'all'} onClick={() => setLen('all')}>All lengths</button>
          {LENGTHS.map((l) => (
            <button key={l.key} type="button" aria-pressed={len === l.key} onClick={() => setLen(l.key)}>{l.label}</button>
          ))}
        </fieldset>
        <fieldset className="chips">
          <legend>Focus</legend>
          <button type="button" aria-pressed={focus === 'all'} onClick={() => setFocus('all')}>All</button>
          {FILTER_FOCUS.map((f) => (
            <button key={f.key} type="button" aria-pressed={focus === f.key} onClick={() => setFocus(f.key)}>{f.short}</button>
          ))}
        </fieldset>
        <label className="select">
          <span>Venue</span>
          <select value={venue} onChange={(e) => setVenue(e.target.value)}>
            <option value="all">All venues</option>
            {VENUES.map((v) => <option key={v.key} value={v.key}>{v.name}</option>)}
          </select>
        </label>
        <div className="finder-photo" aria-hidden="true">
          {VENUES.map((v) => (
            <div key={v.key} className={`ph${v.key === shownVenue ? ' is-on' : ''}`}>
              <Img name={v.image} alt="" sizes="(min-width: 1100px) 26vw, 50vw" />
            </div>
          ))}
          <span className="finder-photo-cap">{venueBy[shownVenue].short}</span>
        </div>
      </aside>

      <div className="finder-results">
        <p className="finder-count" aria-live="polite">
          {rows.length} {rows.length === 1 ? 'training' : 'trainings'} found
          {(len !== 'all' || focus !== 'all' || venue !== 'all') && (
            <button type="button" className="text-link" onClick={reset}>Show all</button>
          )}
        </p>
        <ol className="finder-list" ref={listRef}>
          {rows.map((r) => {
            const isOpen = open === r.slug;
            return (
              <li key={r.slug} id={`row-${r.slug}`} className={`frow${isOpen ? ' is-open' : ''}`} onMouseEnter={() => setHover(r.slug)} onMouseLeave={() => setHover(null)}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`frow-${r.slug}`}
                    onClick={() => setOpen(isOpen ? null : r.slug)}
                    onFocus={() => setHover(r.slug)}
                  >
                    <span className="frow-date">{r.range}</span>
                    <span className="frow-title">{r.title}</span>
                    <span className="frow-meta"><span>{r.length}</span><span>{r.venueName}</span></span>
                    <span className="frow-toggle" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`frow-${r.slug}`} className="frow-body" hidden={!isOpen}>
                  <div className="stack">
                    {r.summary.map((s, i) => <p key={i}>{s}</p>)}
                    <p className="frow-incl">{r.includes}</p>
                  </div>
                  <div className="frow-side">
                    <p className="frow-fee">
                      {r.fee ? <>Tuition fee <strong>{r.fee}</strong></> : <>Contact for price</>}
                    </p>
                    <Link href={`/contact?training=${r.slug}`} prefetch={false} className="btn btn-maroon">Enquire about this date</Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        {rows.length === 0 && (
          <p className="finder-empty">No dates match this combination yet. <button type="button" className="text-link" onClick={reset}>Show all trainings</button></p>
        )}
      </div>
    </div>
  );
}
