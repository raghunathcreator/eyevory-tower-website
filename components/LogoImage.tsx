"use client";

import { useState } from "react";

interface LogoImageProps {
  src: string;
  name: string;
  decorative?: boolean;
}

export default function LogoImage({ src, name, decorative = false }: LogoImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="logo-fallback">{name}</span>;
  }

  return (
    <img src={src} alt={decorative ? "" : name} onError={() => setFailed(true)} />
  );
}
