'use client';
import { useState } from 'react';
import Img from './Img';
import Dialog from './Dialog';
import { TEAM } from '@/data';

export default function TeamGrid() {
  const [open, setOpen] = useState(null);
  const m = open !== null ? TEAM[open] : null;
  return (
    <>
      <ul className="team">
        {TEAM.map((t, i) => (
          <li key={t.slug}>
            <button type="button" className="member hover-zoom" onClick={() => setOpen(i)} aria-haspopup="dialog">
              <span className="member-photo"><span className="ph"><Img name={t.image} alt="" sizes="220px" /></span></span>
              <span className="member-name">{t.name}</span>
              <span className="member-role">{t.role}</span>
              <span className="member-more">Read bio</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={!!m} onClose={() => setOpen(null)} label={m ? m.name : 'Team member'}>
        {m && (
          <div className="bio">
            <div className="bio-head">
              <div className="ph bio-photo"><Img name={m.image} alt={m.name} sizes="140px" /></div>
              <div>
                <h2>{m.name}</h2>
                <p className="muted">{m.role}</p>
              </div>
            </div>
            <div className="stack">{m.bio.map((b, i) => <p key={i}>{b}</p>)}</div>
          </div>
        )}
      </Dialog>
    </>
  );
}
