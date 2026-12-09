'use client';
import { useState } from 'react';
import Tabs from './Tabs';
import Blocks from './Blocks';
import { IconPlus } from './Icons';
import { FAQ } from '@/data';

const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');

export default function Faq() {
  const [group, setGroup] = useState(slug(FAQ[0].group));
  const [open, setOpen] = useState(null);
  return (
    <div className="faq">
      <Tabs id="faq" tabs={FAQ.map((g) => ({ key: slug(g.group), label: g.group }))} active={group} onChange={(k) => { setGroup(k); setOpen(null); }} label="Question topics" />
      {FAQ.map((g) => {
        const k = slug(g.group);
        return (
          <div key={k} id={`faq-panel-${k}`} role="tabpanel" aria-labelledby={`faq-tab-${k}`} hidden={k !== group}>
            <ul className="acc">
              {g.items.map((it, i) => {
                const id = `${k}-${i}`;
                const isOpen = open === id;
                return (
                  <li key={id} className={`acc-item${isOpen ? ' is-open' : ''}`}>
                    <h3>
                      <button type="button" aria-expanded={isOpen} aria-controls={`acc-${id}`} onClick={() => setOpen(isOpen ? null : id)}>
                        <span>{it.q}</span>
                        <IconPlus className="acc-icon" />
                      </button>
                    </h3>
                    <div id={`acc-${id}`} className="acc-body" hidden={!isOpen}>
                      <Blocks blocks={it.a} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
