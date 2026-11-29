import { assetUrl } from "@/lib/base-path";
import { careerEntries, education, profile } from "@/lib/content";

export function HeroPortal() {
  const latest = careerEntries[0];

  return (
    <section id="hero" className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
      <div>
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#5C5954]">PORTFOLIO</p>
        <h1 className="mt-3 text-5xl font-medium tracking-tight text-[#1C1B19] sm:text-6xl">{profile.nameZh}</h1>
        <p className="mt-3 text-lg text-[#7A6244]">{profile.role}</p>
        <p className="mt-4 max-w-xl text-sm leading-7 text-[#3F3D39] sm:text-base">
          独立负责整个内容制作：选题判断、打磨钩子、搭结构脚本、把 IP 的专业知识，转化成普通人听得懂的口播稿、剪辑包装、上线后数据复盘。
        </p>
        <p className="mt-3 text-sm text-[#5C5954]">{education}</p>
        <div className="mt-6 max-w-xl border-t border-black/10 pt-4">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#5C5954]">{latest.rail}</p>
          <p className="mt-2 text-lg leading-snug text-[#1C1B19]">{latest.title}</p>
          <p className="mt-1 text-sm text-[#3F3D39]">{latest.meta}</p>
        </div>
      </div>
      <video
        className="aspect-video w-full rounded-2xl bg-[#F7F5F1] object-contain ring-1 ring-black/10"
        aria-label="AI 定制表情包"
        controls
        playsInline
        preload="metadata"
        poster={assetUrl("/works/emoji-banana-pro-poster.jpg")}
        src={assetUrl("/works/emoji-banana-pro.mp4")}
      />
    </section>
  );
}
