import { careerEntries, profile } from "@/lib/content";

export function HeroPortal() {
  const latest = careerEntries[0];

  return (
    <section id="hero" className="border-b border-white/10 px-5 pb-12 pt-8 sm:px-8 sm:pb-16">
      <header className="flex items-center justify-between">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#BDB9B1]">{profile.nameZh}</p>
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">PORTFOLIO</p>
      </header>
      <div className="mx-auto mt-12 max-w-6xl">
        <h1 className="text-5xl font-medium tracking-tight text-[#F2EFE9] sm:text-7xl">{profile.nameZh}</h1>
        <p className="mt-4 text-sm tracking-[0.12em] text-[#C9B896] sm:text-base">{profile.role}</p>
        <div className="mt-10 max-w-3xl border-t border-white/10 pt-6">
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#8A8780]">{latest.rail}</p>
          <p className="mt-3 text-2xl leading-snug text-[#F2EFE9] sm:text-3xl">{latest.title}</p>
          <p className="mt-2 text-sm text-[#BDB9B1]">{latest.meta}</p>
        </div>
        <a href="#works" className="mt-8 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#C9B896]">
          最近作品
          <span aria-hidden>↓</span>
        </a>
      </div>
    </section>
  );
}
