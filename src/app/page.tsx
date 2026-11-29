import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ContactDesk } from "@/components/contact-desk";
import { FilmGrid } from "@/components/film-grid";
import { FlagshipCase, ResearchOverview } from "@/components/flagship-case";
import { HeroPortal } from "@/components/hero-portal";
import { MethodBoards } from "@/components/method-boards";
import {
  careerEntries,
  education,
  libraryModule,
  profile,
  profileBody,
  statement,
  systemCards,
  textPortfolioModule,
  timelineEntries,
  works,
  type Work,
} from "@/lib/content";
import { resolveFigures } from "@/lib/stills";

const featuredOrder = [
  "ai-custom-emoji",
  "libtv-ai-portrait",
  "duxinshu-storyboard",
  "find-the-next-story",
  "a-system-for-ideas",
  "style-library",
  "visual-materials",
  "asset-library",
];

function coverFor(work: Work) {
  return work.cover || resolveFigures(work.figures)[0] || "";
}

export default function HomePage() {
  const hasQr = fs.existsSync(path.join(process.cwd(), "public", "wechat-qr.png"));
  const catalog = new Map<string, Work>([
    ...works.map((work) => [work.slug, work] as const),
    [libraryModule.slug, libraryModule],
  ]);
  const panels = featuredOrder.flatMap((slug) => {
    const work = catalog.get(slug);
    const image = work ? coverFor(work) : "";
    if (!work || !image) return [];
    return [
      {
        id: work.slug,
        title: work.title,
        href: work.href ?? `/works/${work.slug}`,
        image,
        external: Boolean(work.href?.startsWith("http")),
        metric: work.metric,
      },
    ];
  });

  return (
    <div className="bg-[#0B0B0C] text-[#F2EFE9]">
      <HeroPortal />

      <section id="works" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">最近作品</p>
            <h2 className="mt-3 text-3xl text-[#F2EFE9] sm:text-4xl">精选作品与工作方法</h2>
          </div>
          <a
            href={textPortfolioModule.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.16em] text-[#C9B896]"
          >
            {textPortfolioModule.title}
          </a>
        </div>
        <div className="mt-8 space-y-6">
          <FlagshipCase />
          <ResearchOverview linked />
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {panels.map((panel) => {
            const card = (
              <figure className="h-full rounded-2xl border border-white/10 bg-[#111113] p-3 transition-colors hover:border-white/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={panel.image} alt="" className="aspect-video w-full rounded-xl bg-[#18181B] object-contain" />
                <figcaption className="mt-3 text-sm text-[#F2EFE9]">{panel.title}</figcaption>
                {panel.metric ? (
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#C9B896]">
                    {panel.metric.value} · {panel.metric.label}
                  </p>
                ) : null}
              </figure>
            );
            return (
              <li key={panel.id}>
                {panel.external ? (
                  <a href={panel.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                    {card}
                  </a>
                ) : (
                  <Link href={panel.href} className="block h-full">
                    {card}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-16">
          <h3 className="border-b border-white/10 pb-4 font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">《AIGC作品短片》</h3>
          <div className="mt-6">
            <FilmGrid />
          </div>
        </div>
      </section>

      <section id="system" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="border-b border-white/10 pb-6">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">我会什么</p>
          <h2 className="mt-3 max-w-xl text-3xl leading-tight text-[#F2EFE9] sm:text-4xl">选题、分镜、研究与方法</h2>
        </div>
        <div className="mt-8 max-w-3xl space-y-4 text-sm leading-7 text-[#BDB9B1] sm:text-base">
          {profileBody.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {systemCards.map((card) => (
            <li key={card.title} className="rounded-2xl border border-white/10 bg-[#111113] p-6">
              <h3 className="text-lg text-[#F2EFE9]">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#BDB9B1]">{card.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16">
          <h3 className="border-b border-white/10 pb-4 font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">《完整工作流》</h3>
          <div className="mt-6">
            <MethodBoards />
          </div>
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="border-b border-white/10 pb-6">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">经历</p>
          <h2 className="mt-3 max-w-3xl text-3xl leading-tight text-[#F2EFE9] sm:text-4xl">
            {education}，以及三段编导与运营任职。
          </h2>
        </div>
        <ol className="mt-8 grid grid-cols-1 gap-4">
          {careerEntries.map((entry) => (
            <li key={entry.rail} className="rounded-2xl border border-white/10 bg-[#111113] p-5 sm:p-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#C9B896]">{entry.rail}</p>
              <h3 className="mt-2 text-2xl text-[#F2EFE9]">{entry.title}</h3>
              <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#8A8780]">{entry.meta}</p>
              <p className="mt-3 text-sm leading-7 text-[#BDB9B1]">{entry.body}</p>
            </li>
          ))}
          {timelineEntries.map((entry) => (
            <li key={entry.rail + entry.title}>
              <Link href={entry.href} className="block rounded-2xl border border-white/10 bg-[#111113] p-5 sm:p-6 hover:border-white/20">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#C9B896]">{entry.rail}</p>
                <h3 className="mt-2 text-2xl text-[#F2EFE9]">{entry.title}</h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#8A8780]">{entry.meta}</p>
                <p className="mt-3 text-sm leading-7 text-[#BDB9B1]">{entry.body}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="statement" className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6">
        <p className="text-2xl leading-snug text-[#F2EFE9] sm:text-4xl">{statement}</p>
        <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#8A8780]">
          {profile.nameZh} / {profile.role}
        </p>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-[#111113] px-5 py-8 sm:px-10 sm:py-12">
          <ContactDesk hasQr={hasQr} />
        </div>
      </section>
    </div>
  );
}
