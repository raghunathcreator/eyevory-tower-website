"use client";

import { useState } from "react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
}

// Renders just the thumbnail/play-button OR the iframe — the parent is
// responsible for the wrapping container (Hero uses .video-frame,
// Featured Work will use .fw-video-area), since that class differs by context.
export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
  );

  if (isPlaying) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <>
      <img
        className="video-thumb"
        src={thumbSrc}
        alt={title}
        loading="lazy"
        onError={() =>
          setThumbSrc(`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`)
        }
      />
      <button
        className="play-btn"
        aria-label="Play video"
        onClick={() => setIsPlaying(true)}
      >
        <svg viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </button>
    </>
  );
}
