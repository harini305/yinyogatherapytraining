'use client';
import { useState } from 'react';
import Tabs from './Tabs';
import Img from './Img';
import { CURRICULUM } from '@/data';

const key = (h) => h.toLowerCase().replace(/[^a-z]+/g, '-');

export default function CurriculumTabs() {
  const [active, setActive] = useState(key(CURRICULUM[0].h));
  const tabs = CURRICULUM.map((c) => ({ key: key(c.h), label: c.h.replace('Foundation, Definition and Theory of Yin Yoga Therapy', 'Foundation & Theory').replace('Yin Therapy, Chi & the Meridian Flow in the Body', 'Chi & the Meridians').replace('Yoga Philosophy and Basic Foundations', 'Yoga Philosophy').replace('Basic Anatomy & the Theory of Exercise', 'Basic Anatomy') }));
  return (
    <div className="curr">
      <Tabs id="curr" tabs={tabs} active={active} onChange={setActive} label="Curriculum" />
      {CURRICULUM.map((c) => {
        const k = key(c.h);
        return (
          <div key={k} id={`curr-panel-${k}`} role="tabpanel" aria-labelledby={`curr-tab-${k}`} hidden={k !== active} className="curr-panel">
            <div className="curr-text">
              <h3>{c.h}</h3>
              <ul className={`dot-list curr-list${c.items.length <= 4 ? ' is-short' : ''}`}>{c.items.map((t, i) => <li key={i}>{t}</li>)}</ul>
            </div>
            <div className="pebble alt curr-photo">
              <div className="ph"><Img name={c.image} alt="" sizes="(min-width: 900px) 36vw, 90vw" /></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
