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
  statement,
  textPortfolioModule,
  works,
  type Work,
} from "@/lib/content";
import { resolveFigures } from "@/lib/stills";

const featuredOrder = ["a-system-for-ideas", "visual-materials", "asset-library", "style-library"];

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
    <div className="bg-[#F2EFE9] text-[#1C1B19]">
      <HeroPortal />

      <section id="works" className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <FlagshipCase />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-8">
        <div className="grid items-stretch gap-4 md:grid-cols-2">
          <ResearchOverview variant="teaser" />
          <Link href="/works/libtv-ai-portrait" className="block rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#5C5954]">案例</p>
            <h3 className="mt-2 text-2xl text-[#1C1B19]">「AI 科技口播短视频项目」案例</h3>
            <p className="mt-3 text-sm leading-7 text-[#3F3D39]">思维导图展示策划层，分镜表展示执行层。</p>
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#7A6244]">查看案例</p>
          </Link>
        </div>
        <ul className="mt-3 grid grid-cols-2 items-start gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-4">
          {panels.map((panel) => {
            const card = (
              <figure className="rounded-2xl border border-black/10 bg-white p-3">
                <div className="aspect-video overflow-hidden rounded-xl bg-[#F7F5F1]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={panel.image} alt="" className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-3 text-sm text-[#1C1B19]">{panel.title}</figcaption>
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
        <a
          href={textPortfolioModule.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white px-5 py-4"
        >
          <span>
            <span className="text-lg text-[#1C1B19]">{textPortfolioModule.title}</span>
            <span className="mt-1 block text-sm leading-6 text-[#3F3D39]">{textPortfolioModule.note}</span>
          </span>
          <span className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-[#7A6244]">打开</span>
        </a>

        <div className="mt-8 sm:mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl text-[#1C1B19]">《AIGC作品短片》</h2>
            <Link href="/films" className="font-mono text-[11px] tracking-[0.16em] text-[#7A6244]">
              全部短片
            </Link>
          </div>
          <div className="mt-4">
            <FilmGrid featured />
          </div>
        </div>

        <div className="mt-8 sm:mt-12">
          <h2 className="text-2xl text-[#1C1B19]">《完整工作流》</h2>
          <div className="mt-4">
            <MethodBoards />
          </div>
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="border-b border-black/10 pb-4">
          <h2 className="text-2xl text-[#1C1B19]">经历</h2>
          <p className="mt-2 text-sm text-[#3F3D39]">{education}，以及三段编导与运营任职。</p>
        </div>
        <ol className="mt-8 grid grid-cols-1 gap-4">
          {careerEntries.map((entry) => (
            <li key={entry.rail} className="rounded-2xl border border-black/10 bg-[#FFFFFF] p-5 sm:p-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#7A6244]">{entry.rail}</p>
              <h3 className="mt-2 text-2xl text-[#1C1B19]">{entry.title}</h3>
              <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#5C5954]">{entry.meta}</p>
              <p className="mt-3 text-sm leading-7 text-[#3F3D39]">{entry.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="statement" className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6">
        <p className="text-2xl leading-snug text-[#1C1B19] sm:text-4xl">{statement}</p>
        <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#5C5954]">
          {profile.nameZh} / {profile.role}
        </p>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl border border-black/10 bg-[#FFFFFF] px-5 py-8 sm:px-10 sm:py-12">
          <ContactDesk hasQr={hasQr} />
        </div>
      </section>
    </div>
  );
}
