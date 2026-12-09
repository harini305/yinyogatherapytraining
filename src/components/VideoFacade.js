'use client';
import { useState } from 'react';
import { IconPlay } from './Icons';

// Shows the saved poster; the YouTube player loads only after a click.
export default function VideoFacade({ id, title }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="video">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video-poster" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`}>
          <img src={`/videos/${id}.webp`} alt="" width="960" height="540" loading="lazy" decoding="async" />
          <span className="video-play"><IconPlay /></span>
          <span className="video-title">{title}</span>
        </button>
      )}
    </div>
  );
}
