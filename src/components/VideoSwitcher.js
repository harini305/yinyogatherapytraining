'use client';
import { useState } from 'react';
import VideoFacade from './VideoFacade';
import { TESTIMONIAL_VIDEOS } from '@/data';

export default function VideoSwitcher() {
  const [i, setI] = useState(0);
  const v = TESTIMONIAL_VIDEOS[i];
  return (
    <div className="vswitch">
      <VideoFacade key={v.id} id={v.id} title={v.title} />
      <ol className="vlist" aria-label="Student video testimonials">
        {TESTIMONIAL_VIDEOS.map((t, n) => (
          <li key={t.id}>
            <button type="button" aria-current={n === i ? 'true' : undefined} onClick={() => setI(n)}>
              <img src={`/videos/${t.id}.webp`} alt="" width="960" height="540" loading="lazy" decoding="async" />
              <span>{t.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
