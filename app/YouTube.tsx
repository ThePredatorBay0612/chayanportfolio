"use client";

import { useState } from "react";

// Shows a thumbnail first and only loads YouTube when clicked, so the page stays fast.
export default function YouTube({ id, title, thumb }: { id: string; title: string; thumb: string }) {
  const [on, setOn] = useState(false);
  return (
    <figure className="yt">
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb} alt="" loading="lazy" />
          <span className="play" aria-hidden="true">▶</span>
        </button>
      )}
      <figcaption>{title}</figcaption>
    </figure>
  );
}
