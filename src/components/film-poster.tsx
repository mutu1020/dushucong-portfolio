"use client";

import { useState } from "react";
import { assetUrl } from "@/lib/base-path";

export function FilmPoster({
  title,
  src,
  poster,
  portrait = false,
}: {
  title: string;
  src: string;
  poster: string;
  portrait?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const frame = portrait
    ? "mx-auto aspect-[9/16] w-full max-w-[11rem] rounded-xl bg-[#F7F5F1] object-contain"
    : "aspect-video w-full rounded-xl bg-[#F7F5F1] object-contain";

  return (
    <figure>
      {playing ? (
        <video
          className={frame}
          controls
          playsInline
          autoPlay
          preload="metadata"
          poster={assetUrl(poster)}
          src={assetUrl(src)}
          aria-label={title}
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className={portrait ? "mx-auto block w-full max-w-[11rem] text-left" : "block w-full text-left"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl(poster)} alt="" className={frame} />
        </button>
      )}
      <figcaption className="mt-3 text-sm text-[#1C1B19]">{title}</figcaption>
    </figure>
  );
}
