"use client";

import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/base-path";

type ShowcaseFilm = {
  id: string;
  title: string;
  src: string;
  poster: string;
  portrait?: boolean;
};

const films: ShowcaseFilm[] = [
  {
    id: "01-novagrid-xinyue",
    title: "新曜能源 NovaGrid",
    src: "/works/films/01-novagrid-xinyue.mp4",
    poster: "/works/films/01-novagrid-xinyue.jpg",
  },
  {
    id: "02-ziunsun-zhongsheng",
    title: "广东钛金中晟科技",
    src: "/works/films/02-ziunsun-zhongsheng.mp4",
    poster: "/works/films/02-ziunsun-zhongsheng.jpg",
  },
  {
    id: "06-mengniu",
    title: "蒙牛纯牛奶",
    src: "/works/films/06-mengniu.mp4",
    poster: "/works/films/06-mengniu.jpg",
  },
  {
    id: "emoji-banana-pro",
    title: "AI 定制表情包",
    src: "/works/emoji-banana-pro.mp4",
    poster: "/works/emoji-banana-pro-poster.jpg",
    portrait: true,
  },
  {
    id: "09-powall-ai-rewrite",
    title: "破壁·泡漫AI",
    src: "/works/films/09-powall-ai-rewrite.mp4",
    poster: "/works/films/09-powall-ai-rewrite.jpg",
  },
  {
    id: "10-short-glasses",
    title: "AI影像短片",
    src: "/works/films/10-short-glasses.mp4",
    poster: "/works/films/10-short-glasses.jpg",
  },
  {
    id: "11-short-phone",
    title: "AI影像短片",
    src: "/works/films/11-short-phone.mp4",
    poster: "/works/films/11-short-phone.jpg",
  },
  {
    id: "03-ai-drama-gufeng-a",
    title: "AI古风漫剧",
    src: "/works/films/03-ai-drama-gufeng-a.mp4",
    poster: "/works/films/03-ai-drama-gufeng-a.jpg",
  },
  {
    id: "04-ai-drama-shengnan",
    title: "AI现代剧",
    src: "/works/films/04-ai-drama-shengnan.mp4",
    poster: "/works/films/04-ai-drama-shengnan.jpg",
  },
  {
    id: "07-ai-drama-weiwandai",
    title: "AI现代剧",
    src: "/works/films/07-ai-drama-weiwandai.mp4",
    poster: "/works/films/07-ai-drama-weiwandai.jpg",
  },
  {
    id: "05-ai-drama-xujian",
    title: "AI现代剧",
    src: "/works/films/05-ai-drama-xujian.mp4",
    poster: "/works/films/05-ai-drama-xujian.jpg",
  },
  {
    id: "08-ai-drama-gufeng-b",
    title: "AI古风漫剧",
    src: "/works/films/08-ai-drama-gufeng-b.mp4",
    poster: "/works/films/08-ai-drama-gufeng-b.jpg",
  },
];

function signedOffset(index: number, active: number, count: number) {
  const normalized = ((active % count) + count) % count;
  let delta = index - normalized;
  if (delta > count / 2) delta -= count;
  if (delta < -count / 2) delta += count;
  return delta;
}

function indexLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

type StripMetrics = {
  cardW: number;
  cardH: number;
  radius: number;
  step: number;
  limit: number;
  pitch: number;
};

function metricsFor(stageW: number): StripMetrics {
  const narrow = stageW < 760;
  const step = narrow ? 18 : 12;
  const gap = narrow ? 18 : 16;
  const sides = narrow ? 1 : 2;
  const span = Math.sin((sides * step * Math.PI) / 180) / Math.sin((step * Math.PI) / 180);
  const maxEdge = stageW / 2 - (narrow ? 12 : 64);
  const cardW = Math.min(280, Math.max(narrow ? 150 : 176, (maxEdge - gap * span) / (span + 0.5)));
  const cardH = cardW * (9 / 16);
  const pitch = cardW + gap;
  const radius = pitch / Math.sin((step * Math.PI) / 180);
  return { cardW, cardH, radius, step, limit: sides + 0.4, pitch };
}

export function FilmCoverflow() {
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const dragging = useRef(false);
  const moved = useRef(0);
  const suppressClick = useRef(false);
  const lastX = useRef(0);
  const lastT = useRef(0);
  const pitchRef = useRef(260);
  const openRef = useRef<number | null>(null);
  const reducedRef = useRef(false);
  const kickRef = useRef<() => void>(() => {});
  const stageRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [stageW, setStageW] = useState(1100);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      reducedRef.current = media.matches;
      setReduced(media.matches);
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    let frame = 0;
    let running = false;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      if (!dragging.current && openRef.current === null) {
        velocityRef.current *= Math.exp(-3.4 * dt);
        let next = offsetRef.current + velocityRef.current * dt;
        if (Math.abs(velocityRef.current) < 0.45) {
          const target = Math.round(next);
          next += (target - next) * Math.min(1, dt * 9);
          if (Math.abs(target - next) < 0.001) {
            next = target;
            velocityRef.current = 0;
          }
        }
        offsetRef.current = next;
      }
      setOffset(offsetRef.current);
      const settled =
        !dragging.current &&
        Math.abs(velocityRef.current) < 0.05 &&
        Math.abs(offsetRef.current - Math.round(offsetRef.current)) < 0.001;
      if (settled) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    kickRef.current = () => {
      if (running) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    return () => {
      running = false;
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (reduced || open !== null) return;
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => setStageW(stage.clientWidth || window.innerWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    const onWheel = (event: WheelEvent) => {
      if (openRef.current !== null || reducedRef.current) return;
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      offsetRef.current += event.deltaX / pitchRef.current;
      velocityRef.current = 0;
      kickRef.current();
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      observer.disconnect();
      stage.removeEventListener("wheel", onWheel);
    };
  }, [reduced, open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const count = films.length;
  const metrics = metricsFor(stageW);
  pitchRef.current = metrics.pitch;
  const focus = ((Math.round(offset) % count) + count) % count;

  function showFilm(index: number) {
    const wrapped = ((index % count) + count) % count;
    offsetRef.current = wrapped;
    velocityRef.current = 0;
    setOffset(wrapped);
    setOpen(wrapped);
  }

  function filmAtPoint(clientX: number) {
    const stage = stageRef.current;
    if (!stage) return null;
    const rect = stage.getBoundingClientRect();
    const localX = clientX - (rect.left + rect.width / 2);
    const perspective = 1600;
    let best: number | null = null;
    let bestDist = Number.POSITIVE_INFINITY;
    films.forEach((film, index) => {
      const delta = signedOffset(index, offsetRef.current, count);
      const distance = Math.abs(delta);
      if (distance > metrics.limit) return;
      const angle = (delta * metrics.step * Math.PI) / 180;
      const x = Math.sin(angle) * metrics.radius;
      const z = (Math.cos(angle) - 1) * metrics.radius;
      const scale = perspective / (perspective - z);
      const screenX = x * scale;
      const width = (film.portrait ? metrics.cardH * (9 / 16) : metrics.cardW) * scale;
      const dist = Math.abs(localX - screenX);
      if (dist <= width / 2 && dist < bestDist) {
        best = index;
        bestDist = dist;
      }
    });
    return best;
  }

  if (open !== null) {
    const film = films[open];
    return (
      <div className="film-detail-in mx-auto max-w-6xl">
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#e5ca7e]">
            {indexLabel(open)} / {String(count).padStart(2, "0")}
          </p>
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="grid size-12 place-items-center rounded-full border border-white/30 text-[11px] tracking-[0.16em] text-[#f6eddf]"
          >
            返回
          </button>
        </div>
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(180px,0.55fr)]">
          <video
            key={film.id}
            className={
              film.portrait
                ? "mx-auto max-h-[68vh] w-auto max-w-full rounded-2xl bg-black object-contain ring-1 ring-white/15"
                : "max-h-[68vh] w-full rounded-2xl bg-black object-contain ring-1 ring-white/15"
            }
            style={{ aspectRatio: film.portrait ? "9 / 16" : "16 / 9" }}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            poster={assetUrl(film.poster)}
            src={assetUrl(film.src)}
            aria-label={film.title}
          />
          <h3 className="text-3xl leading-tight text-[#f6eddf] sm:text-4xl">{film.title}</h3>
        </div>
        <ul className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {films.map((item, index) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => showFilm(index)}
                aria-label={item.title}
                aria-current={index === open ? "true" : undefined}
                className={`block overflow-hidden rounded-md bg-black ${index === open ? "ring-2 ring-[#e5ca7e]" : "opacity-70 ring-1 ring-white/20"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(item.poster)}
                  alt=""
                  draggable={false}
                  className="pointer-events-none h-14 w-auto object-contain"
                  style={{ aspectRatio: item.portrait ? "9 / 16" : "16 / 9" }}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (reduced) {
    return (
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {films.map((film, index) => (
          <li key={film.id}>
            <button type="button" onClick={() => showFilm(index)} className="block w-full text-left" aria-label={film.title}>
              <span className="block overflow-hidden rounded-[1rem] bg-black ring-1 ring-white/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(film.poster)}
                  alt=""
                  className="aspect-video w-full object-contain"
                  style={{ aspectRatio: film.portrait ? "9 / 16" : "16 / 9" }}
                />
              </span>
              <span className="mt-2 block text-sm text-[#f6eddf]">{film.title}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  const stageH = metrics.cardH * 1.55 + 150;

  return (
    <div>
      <div
        ref={stageRef}
        className="coverflow-stage relative w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
        style={{ height: stageH }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          dragging.current = true;
          moved.current = 0;
          suppressClick.current = false;
          lastX.current = event.clientX;
          lastT.current = performance.now();
          velocityRef.current = 0;
          stageRef.current?.setPointerCapture(event.pointerId);
          kickRef.current();
        }}
        onPointerMove={(event) => {
          if (!dragging.current) return;
          const now = performance.now();
          const dx = event.clientX - lastX.current;
          const dt = Math.max(0.016, (now - lastT.current) / 1000);
          moved.current += Math.abs(dx);
          const deltaCards = dx / pitchRef.current;
          offsetRef.current -= deltaCards;
          velocityRef.current = -deltaCards / dt;
          lastX.current = event.clientX;
          lastT.current = now;
        }}
        onPointerUp={(event) => {
          dragging.current = false;
          if (moved.current >= 8) suppressClick.current = true;
          if (moved.current < 8) {
            const index = filmAtPoint(event.clientX);
            if (index !== null) {
              suppressClick.current = true;
              showFilm(index);
            }
          }
          kickRef.current();
        }}
        onPointerCancel={() => {
          dragging.current = false;
          kickRef.current();
        }}
      >
        <div
          className="pointer-events-none absolute inset-x-[6%] h-px"
          style={{
            top: `calc(54% - ${Math.round((metrics.cardH + 36) / 2)}px)`,
            backgroundImage: "radial-gradient(circle, rgb(246 237 223 / 45%) 1px, transparent 1.4px)",
            backgroundSize: "12px 1px",
            backgroundRepeat: "repeat-x",
          }}
        />
        <div className="relative h-full w-full [transform-style:preserve-3d]">
          {films.map((film, index) => {
            const delta = signedOffset(index, offset, count);
            const distance = Math.abs(delta);
            if (distance > metrics.limit) return null;
            const angle = delta * metrics.step;
            const rad = (angle * Math.PI) / 180;
            const x = Math.sin(rad) * metrics.radius;
            const z = (Math.cos(rad) - 1) * metrics.radius;
            const width = film.portrait ? Math.round(metrics.cardH * (9 / 16)) : metrics.cardW;
            const fadeStart = metrics.limit - 0.42;
            const opacity = distance > fadeStart ? Math.max(0, 1 - (distance - fadeStart) / 0.42) : 1;
            const playing = distance < 0.42;
            const current = index === focus;
            return (
              <article
                key={film.id}
                className="absolute left-1/2 top-[54%]"
                style={{
                  width,
                  transform: `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${-angle}deg)`,
                  transformStyle: "preserve-3d",
                  opacity,
                  zIndex: 30 - Math.round(distance * 6),
                }}
              >
                <button
                  type="button"
                  data-film-index={index}
                  aria-label={film.title}
                  className="block w-full [transform-style:preserve-3d]"
                  onClick={() => {
                    if (suppressClick.current) {
                      suppressClick.current = false;
                      return;
                    }
                    showFilm(index);
                  }}
                >
                  <span
                    className="mb-2 flex flex-col items-center gap-1"
                    style={{ transform: `rotateY(${angle}deg)`, transformStyle: "preserve-3d" }}
                  >
                    <span className={current ? "size-1.5 bg-[#e5ca7e]" : "size-1 rounded-full bg-[#f6eddf]/40"} />
                    <span className={`font-mono text-[10px] tracking-[0.16em] ${current ? "text-[#e5ca7e]" : "text-[#f6eddf]/75"}`}>
                      {indexLabel(index)}
                    </span>
                  </span>
                  <span
                    className="block overflow-hidden rounded-[1rem] bg-black shadow-[0_22px_50px_rgb(0_0_0/50%)] ring-1 ring-white/15"
                    style={{
                      height: metrics.cardH,
                      WebkitBoxReflect: "below 10px linear-gradient(transparent 52%, rgb(0 0 0 / 48%))",
                    }}
                  >
                    {playing ? (
                      <video
                        className="pointer-events-none h-full w-full object-contain"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster={assetUrl(film.poster)}
                        src={assetUrl(film.src)}
                        aria-label={film.title}
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={assetUrl(film.poster)} alt="" draggable={false} className="pointer-events-none h-full w-full object-contain" />
                    )}
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-center text-sm tracking-wide text-[#f6eddf]">{films[focus]?.title}</p>
    </div>
  );
}
