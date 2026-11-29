"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type GalleryPanel = {
  id: string;
  title: string;
  href: string;
  image: string;
  external?: boolean;
  metric?: { value: string; label: string };
  video?: string;
};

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
  const cardW = Math.min(300, Math.max(narrow ? 156 : 188, (maxEdge - gap * span) / (span + 0.5)));
  const cardH = cardW * (9 / 16);
  const pitch = cardW + gap;
  const radius = pitch / Math.sin((step * Math.PI) / 180);
  return { cardW, cardH, radius, step, limit: sides + 0.4, pitch };
}

const emojiSteps = [
  "选题判断",
  "打磨钩子",
  "搭结构脚本",
  "把 IP 的专业知识，转化成普通人听得懂的口播稿",
  "剪辑包装",
  "上线后数据复盘",
];

const emojiMetrics = [
  { value: "70", unit: "万", label: "播放" },
  { value: "1.4", unit: "万", label: "赞" },
  { value: "1.3", unit: "万", label: "收藏" },
  { value: "2000+", unit: "", label: "转发" },
];

const emojiBeats = [
  { title: "开头", body: "15–20 秒用「避雷」拆解一个副业，并讲清楚全程要讲什么。" },
  { title: "中途", body: "留人只有两处。" },
  { title: "结尾", body: "引发互动，打包评论拿走。" },
];

const researchMetrics = [
  { value: "515", label: "视频总数" },
  { value: "12", label: "达人数量" },
  { value: "1557.6 万", label: "累计点赞" },
  { value: "445.1 万", label: "累计收藏" },
  { value: "39.3 万", label: "累计评论" },
  { value: "285.4 万", label: "累计分享" },
];

const voiceoverCopy = [
  "思维导图展示策划层，分镜表展示执行层，前后呼应，比单独放两张零散图更能体现完整能力链。",
  "选题角度、景别 / 机位 / 画面 / 台词 / 音效花字、口播文案节奏、后期包装点设计。",
];

function DetailCopy({ id }: { id: string }) {
  if (id === "ai-custom-emoji") {
    return (
      <div className="mt-4 space-y-4 text-sm leading-7 text-[#f6eddf]/85">
        <p>
          AI定制表情包教程 · @彬彬AI说
          <span className="mt-1 block text-[#f6eddf]/65">「AI定制表情包？3步拆解，终极教程！」 / 「NanoBanana 定制表情包」</span>
        </p>
        <p>在这个热点出现的时候，借助 NanoBanana，把这个工具拆解成普通人也能照着做的流程，让观众愿意跟着操作、收藏。</p>
        <ul className="grid grid-cols-2 gap-3">
          {emojiMetrics.map((item) => (
            <li key={item.label}>
              <p className="text-xl tracking-tight text-[#f6eddf]">
                {item.value}
                {item.unit ? <span className="ml-1 text-[0.7em]">{item.unit}</span> : null}
              </p>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#e5ca7e]">{item.label}</p>
            </li>
          ))}
        </ul>
        <p>独立负责整个内容制作。</p>
        <ol className="space-y-2">
          {emojiSteps.map((step, index) => (
            <li key={step}>
              <span className="mr-2 font-mono text-[10px] tracking-[0.14em] text-[#e5ca7e]">{String(index + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
        <ol className="space-y-3">
          {emojiBeats.map((beat) => (
            <li key={beat.title}>
              <p className="text-[#f6eddf]">{beat.title}</p>
              <p className="text-[#f6eddf]/75">{beat.body}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (id === "libtv-ai-portrait" || id === "duxinshu-storyboard") {
    return (
      <div className="mt-4 space-y-3 text-sm leading-7 text-[#f6eddf]/85">
        {voiceoverCopy.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    );
  }

  if (id === "find-the-next-story") {
    return (
      <div className="mt-4">
        <p className="text-sm leading-7 text-[#f6eddf]/85">竞品达人视频数据全景</p>
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {researchMetrics.map((item) => (
            <li key={item.label}>
              <p className="text-xl tracking-tight text-[#f6eddf]">{item.value}</p>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#e5ca7e]">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (id === "visual-materials") {
    return <p className="mt-4 text-sm leading-7 text-[#f6eddf]/85">三张物料原图。图中的账号、封面与参考画面不作为本站署名作品。</p>;
  }

  if (id === "asset-library") {
    return <p className="mt-4 text-sm leading-7 text-[#f6eddf]/85">网站列表和曲目封面是收集的音乐与音效素材库，不是本站署名的原创作品。</p>;
  }

  if (id === "style-library") {
    return <p className="mt-4 text-sm leading-7 text-[#f6eddf]/85">341 种风格提示词，可检索、可复制；193 张静帧。</p>;
  }

  return null;
}

function ViewLink({ panel }: { panel: GalleryPanel }) {
  const className = "font-mono text-[11px] tracking-[0.16em] text-[#e5ca7e]";
  if (panel.external) {
    return (
      <a href={panel.href} target="_blank" rel="noopener noreferrer" className={className}>
        查看
      </a>
    );
  }
  return (
    <Link href={panel.href} className={className}>
      查看
    </Link>
  );
}

export function FeaturedStrip({ panels }: { panels: GalleryPanel[] }) {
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
  const [stageW, setStageW] = useState(1200);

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

  const count = panels.length;
  const metrics = metricsFor(stageW);
  pitchRef.current = metrics.pitch;
  const focus = count === 0 ? 0 : ((Math.round(offset) % count) + count) % count;

  function showPanel(index: number) {
    if (count === 0) return;
    const wrapped = ((index % count) + count) % count;
    offsetRef.current = wrapped;
    velocityRef.current = 0;
    setOffset(wrapped);
    setOpen(wrapped);
  }

  function panelAtPoint(clientX: number) {
    const stage = stageRef.current;
    if (!stage || count === 0) return null;
    const rect = stage.getBoundingClientRect();
    const localX = clientX - (rect.left + rect.width / 2);
    const perspective = 1600;
    let best: number | null = null;
    let bestDist = Number.POSITIVE_INFINITY;
    panels.forEach((_, index) => {
      const delta = signedOffset(index, offsetRef.current, count);
      if (Math.abs(delta) > metrics.limit) return;
      const angle = (delta * metrics.step * Math.PI) / 180;
      const x = Math.sin(angle) * metrics.radius;
      const z = (Math.cos(angle) - 1) * metrics.radius;
      const scale = perspective / (perspective - z);
      const dist = Math.abs(localX - x * scale);
      if (dist <= (metrics.cardW * scale) / 2 && dist < bestDist) {
        best = index;
        bestDist = dist;
      }
    });
    return best;
  }

  if (count === 0) return null;

  if (open !== null) {
    const panel = panels[open];
    return (
      <div className="film-detail-in mx-auto max-w-6xl px-4 sm:px-6">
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
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(180px,0.55fr)]">
          {panel.video ? (
            <video
              key={panel.id}
              className="max-h-[68vh] w-full rounded-2xl bg-black object-contain ring-1 ring-white/15"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              poster={panel.image}
              src={panel.video}
              aria-label={panel.title}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={panel.image} alt="" className="max-h-[68vh] w-full rounded-2xl bg-black object-contain ring-1 ring-white/15" />
          )}
          <div className="max-h-[68vh] overflow-y-auto overscroll-contain pr-1">
            <h3 className="text-3xl leading-tight text-[#f6eddf] sm:text-4xl">{panel.title}</h3>
            {panel.metric && panel.id !== "ai-custom-emoji" ? (
              <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-[#e5ca7e]">
                {panel.metric.value} · {panel.metric.label}
              </p>
            ) : null}
            <DetailCopy id={panel.id} />
            <p className="mt-6">
              <ViewLink panel={panel} />
            </p>
          </div>
        </div>
        <ul className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {panels.map((item, index) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => showPanel(index)}
                aria-label={item.title}
                aria-current={index === open ? "true" : undefined}
                className={`block overflow-hidden rounded-md bg-black ${index === open ? "ring-2 ring-[#e5ca7e]" : "opacity-70 ring-1 ring-white/20"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt="" draggable={false} className="pointer-events-none h-14 w-auto object-contain" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (reduced) {
    return (
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 sm:px-6">
        {panels.map((panel, index) => (
          <li key={panel.id}>
            <button type="button" onClick={() => showPanel(index)} className="block w-full text-left" aria-label={panel.title}>
              <span className="block overflow-hidden rounded-[1rem] bg-black ring-1 ring-white/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={panel.image} alt="" className="aspect-video w-full object-contain" />
              </span>
              <span className="mt-2 block text-sm text-[#f6eddf]">{panel.title}</span>
              {panel.metric ? (
                <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] text-[#e5ca7e]">
                  {panel.metric.value} · {panel.metric.label}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
    );
  }

  const stageH = metrics.cardH * 1.55 + 150;
  const current = panels[focus];

  return (
    <div>
      <div
        ref={stageRef}
        className="featured-strip relative w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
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
            const index = panelAtPoint(event.clientX);
            if (index !== null) {
              suppressClick.current = true;
              showPanel(index);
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
          {panels.map((panel, index) => {
            const delta = signedOffset(index, offset, count);
            const distance = Math.abs(delta);
            if (distance > metrics.limit) return null;
            const angle = delta * metrics.step;
            const rad = (angle * Math.PI) / 180;
            const x = Math.sin(rad) * metrics.radius;
            const z = (Math.cos(rad) - 1) * metrics.radius;
            const fadeStart = metrics.limit - 0.42;
            const opacity = distance > fadeStart ? Math.max(0, 1 - (distance - fadeStart) / 0.42) : 1;
            const marked = index === focus;
            return (
              <article
                key={panel.id}
                className="absolute left-1/2 top-[54%] w-[var(--card-w)]"
                style={{
                  ["--card-w" as string]: `${metrics.cardW}px`,
                  width: metrics.cardW,
                  transform: `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${-angle}deg)`,
                  transformStyle: "preserve-3d",
                  opacity,
                  zIndex: 30 - Math.round(distance * 6),
                }}
              >
                <button
                  type="button"
                  data-panel-index={index}
                  aria-label={panel.title}
                  className="block w-full [transform-style:preserve-3d]"
                  onClick={() => {
                    if (suppressClick.current) {
                      suppressClick.current = false;
                      return;
                    }
                    showPanel(index);
                  }}
                >
                  <span className="mb-2 flex flex-col items-center gap-1" style={{ transform: `rotateY(${angle}deg)` }}>
                    <span className={marked ? "size-1.5 bg-[#e5ca7e]" : "size-1 rounded-full bg-[#f6eddf]/40"} />
                    <span className={`font-mono text-[10px] tracking-[0.16em] ${marked ? "text-[#e5ca7e]" : "text-[#f6eddf]/75"}`}>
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
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={panel.image} alt="" draggable={false} className="pointer-events-none h-full w-full object-contain" />
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
      {current ? (
        <p className="mt-2 text-center text-sm tracking-wide text-[#f6eddf]">
          {current.title}
          {current.metric ? (
            <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] text-[#e5ca7e]">
              {current.metric.value} · {current.metric.label}
            </span>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
