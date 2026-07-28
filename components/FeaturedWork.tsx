"use client";

import { useState } from "react";
import YouTubeEmbed from "./YouTubeEmbed";

const videoIds = ["bvrk3iBNY54", "08pu5grK3zE", "l9px_Kz3wcU", "mu7Hh3CYeog"];

export default function FeaturedWork() {
  const [current, setCurrent] = useState(0);

  function goTo(index: number) {
    setCurrent(index);
  }

  function change(dir: number) {
    setCurrent((prev) => (prev + dir + videoIds.length) % videoIds.length);
  }

  return (
    <section className="featured-work" id="featured-work">
      <div className="wrap">
        <div className="section-head section-head-lead">
          <span className="eyebrow">Featured Work</span>
          <h2>
            We don't guess what stops the scroll.
            <br />
            We've tested it, at scale,{" "}
            <span className="accent">
              on our own
              <br />
              channels first.
            </span>
          </h2>
        </div>
        <div className="fw-carousel">
          <button
            className="fw-arrow fw-prev"
            aria-label="Previous video"
            onClick={() => change(-1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="fw-stage">
            <div className="fw-container">
              <div className="fw-container-inner">
                <div className="fw-video-area">
                  {/* key forces remount on video change, which resets
                      YouTubeEmbed's internal isPlaying state back to the
                      thumbnail — same effect as the original re-rendering
                      the frame's innerHTML on every fwGoTo/fwChange call. */}
                  <YouTubeEmbed
                    key={videoIds[current]}
                    videoId={videoIds[current]}
                    title={`Featured work video ${current + 1}`}
                  />
                </div>
                <div className="fw-thumbs">
                  {videoIds.map((id, i) => (
                    <img
                      key={id}
                      className={`fw-thumb${i === current ? " active" : ""}`}
                      src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`}
                      alt={`Go to video ${i + 1}`}
                      loading="lazy"
                      onClick={() => goTo(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            className="fw-arrow fw-next"
            aria-label="Next video"
            onClick={() => change(1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
