"use client";

import { useState } from "react";
import { assetUrl } from "@/lib/base-path";

export function FilmPoster({
  title,
  src,
  poster,
}: {
  title: string;
  src: string;
  poster: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      {playing ? (
        <video
          className="aspect-video w-full rounded-xl bg-[#F7F5F1] object-contain"
          controls
          playsInline
          autoPlay
          preload="metadata"
          poster={assetUrl(poster)}
          src={assetUrl(src)}
          aria-label={title}
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="block w-full text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl(poster)} alt="" className="aspect-video w-full rounded-xl bg-[#F7F5F1] object-contain" />
        </button>
      )}
      <figcaption className="mt-3 text-sm text-[#1C1B19]">{title}</figcaption>
    </figure>
  );
}
