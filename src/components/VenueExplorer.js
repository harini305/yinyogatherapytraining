'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Img from './Img';
import Tabs from './Tabs';
import Dialog from './Dialog';
import VideoFacade from './VideoFacade';
import { VENUES, venueBy, upcoming, BUILD_DATE, TRAVEL_NOTE } from '@/data';

export default function VenueExplorer() {
  const [active, setActive] = useState('nalanda');
  const [today, setToday] = useState(BUILD_DATE);
  const [lb, setLb] = useState(null); // lightbox index
  const touch = useRef(null);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    const q = new URLSearchParams(window.location.search).get('v');
    if (q && venueBy[q]) setActive(q);
  }, []);
  // Panels mount on tab change: bring their parts in (the global reveal only runs per route).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const els = document.querySelectorAll(`#venue-panel-${active} [data-reveal]`);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { gsap.set(els, { opacity: 1, y: 0 }); return; }
    gsap.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'yinOut', stagger: 0.04, overwrite: true });
  }, [active]);

  const change = (k) => {
    setActive(k);
    window.history.replaceState(null, '', `?v=${k}`);
  };

  const v = venueBy[active];
  const dates = upcoming(today).filter((p) => p.venue === active);
  const step = useCallback((d) => setLb((i) => (i + d + v.gallery.length) % v.gallery.length), [v]);

  useEffect(() => {
    if (lb === null) return;
    const onKey = (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lb, step]);

  return (
    <>
      <section className="sec" data-bg="blush" aria-labelledby="venues-title">
        <div className="wrap">
          <div className="venue-tabs-row">
            <h2 id="venues-title" className="sr-only">Our venues</h2>
            <Tabs id="venue" tabs={VENUES.map((x) => ({ key: x.key, label: x.short }))} active={active} onChange={change} label="Venues" />
          </div>
          {VENUES.map((x) => (
            <div key={x.key} id={`venue-panel-${x.key}`} role="tabpanel" aria-labelledby={`venue-tab-${x.key}`} hidden={x.key !== active} className="venue-panel">
              {x.key === active && (
                <>
                  <div className="venue-info">
                    <div className="venue-lead" data-reveal>
                      <div className="pebble venue-photo"><div className="ph"><Img name={x.image} alt={`${x.name}`} sizes="(min-width: 900px) 22vw, 60vw" /></div></div>
                      <div>
                        <h3 className="venue-name">{x.name}</h3>
                        <p className="venue-place">{x.place}</p>
                      </div>
                    </div>
                    <div className="stack venue-text" data-reveal>{x.text.map((t, i) => <p key={i}>{t}</p>)}</div>
                    <div className="venue-dates" data-reveal>
                      <h4>Trainings here</h4>
                      {dates.length ? (
                        <ul>
                          {dates.map((d) => (
                            <li key={d.slug}>
                              <Link href={`/trainings?open=${d.slug}`} prefetch={false}>
                                <span>{d.range}</span>
                                <span>{d.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>New dates coming soon. <Link className="text-link" href="/contact" prefetch={false}>Ask us</Link></p>
                      )}
                    </div>
                  </div>
                  <ul className="gallery" aria-label={`${x.short} in pictures`}>
                    {x.gallery.map((g, i) => (
                      <li key={g} data-reveal>
                        <button type="button" className="ph hover-zoom gallery-tile" onClick={() => setLb(i)} aria-label={`Open photo ${i + 1} of ${x.gallery.length}`}>
                          <Img name={g} alt="" sizes="(min-width: 900px) 14vw, 45vw" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="sec fit-footer" data-bg="peach" aria-labelledby="travel">
        <div className="wrap tour">
          <div className="tour-text">
            <h2 id="travel" data-reveal>Managing your tropical travel expectations</h2>
            <div className="stack" data-reveal>
              <p>{TRAVEL_NOTE[2]}</p>
            </div>
            <p className="tour-arrive" data-reveal><strong>Getting to {v.short}:</strong> {v.travel.replace(/^Getting there:\s*/, '')}</p>
          </div>
          <div className="tour-video" data-reveal>
            <VideoFacade key={v.video.id} id={v.video.id} title={v.video.title} />
          </div>
        </div>
      </section>

      <Dialog open={lb !== null} onClose={() => setLb(null)} label={`${v.short} photo gallery`} className="dlg-lightbox">
        {lb !== null && (
          <div
            className="lightbox"
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); }}
          >
            <div className="lightbox-img"><Img key={v.gallery[lb]} name={v.gallery[lb]} alt={`${v.short}, photo ${lb + 1}`} sizes="90vw" /></div>
            <div className="lightbox-bar">
              <button type="button" className="btn btn-ghost" onClick={() => step(-1)}>Previous</button>
              <span aria-live="polite">{lb + 1} / {v.gallery.length}</span>
              <button type="button" className="btn btn-ghost" onClick={() => step(1)}>Next</button>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
