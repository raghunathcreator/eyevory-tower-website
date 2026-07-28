"use client";

import { useState } from "react";

// Shared by Header and Footer — their logo markup is identical.
// Replaces the original onerror="this.outerHTML=...' string-replace trick
// with React state, same visual fallback (a plain blue rounded-square mark)
// if /logo.svg fails to load.
export default function Logo() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a href="#hero" className="logo">
      {imgFailed ? (
        <svg
          className="logo-mark"
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="1" y="1" width="24" height="24" rx="6" fill="#437FED" />
          <path d="M13 6L18 13L13 20L8 13L13 6Z" fill="#0d0f16" />
        </svg>
      ) : (
        <img
          className="logo-mark"
          src="/logo.svg"
          alt="Eyevory Tower"
          onError={() => setImgFailed(true)}
        />
      )}{" "}
      EYEVORY TOWER <strong>MEDIA</strong>
    </a>
  );
}
