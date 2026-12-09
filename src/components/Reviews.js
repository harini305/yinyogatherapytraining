'use client';
import { useState } from 'react';
import Dialog from './Dialog';
import { REVIEWS } from '@/data';

const excerpt = (r) => {
  const all = r.text.join(' ');
  return all.length > 230 ? `${all.slice(0, all.lastIndexOf(' ', 220))}…` : all;
};

function Card({ r, onOpen, hidden }) {
  return (
    <li className="review-item" aria-hidden={hidden || undefined}>
      <button type="button" className="review-card" onClick={onOpen} tabIndex={hidden ? -1 : undefined}>
        <span className="review-mark" aria-hidden="true">“</span>
        <span className="review-text">{excerpt(r)}</span>
        <span className="review-foot">
          <span className="review-name">{r.name}</span>
          <span className="review-src">Google review</span>
        </span>
        <span className="review-more">Read full review</span>
      </button>
    </li>
  );
}

// Real Google reviews gliding in a seamless loop (CSS animation on transform only).
// The loop pauses on hover and keyboard focus; with reduced motion it becomes a plain scrollable row.
export default function Reviews() {
  const [open, setOpen] = useState(null);
  const r = open !== null ? REVIEWS[open] : null;
  return (
    <>
      <div className="marquee" aria-label="Google reviews">
        <ul className="marquee-track">
          {REVIEWS.map((rv, i) => <Card key={rv.name} r={rv} onOpen={() => setOpen(i)} />)}
          {REVIEWS.map((rv, i) => <Card key={`${rv.name}-copy`} r={rv} onOpen={() => setOpen(i)} hidden />)}
        </ul>
      </div>
      <Dialog open={!!r} onClose={() => setOpen(null)} label={r ? `Review by ${r.name}` : 'Review'}>
        {r && (
          <figure className="review-full">
            <blockquote className="stack">
              {r.text.map((t, i) => <p key={i} style={{ whiteSpace: 'pre-line' }}>{t}</p>)}
            </blockquote>
            <figcaption><strong>{r.name}</strong>, Google review</figcaption>
          </figure>
        )}
      </Dialog>
    </>
  );
}
