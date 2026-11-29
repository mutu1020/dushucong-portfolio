import fs from "node:fs";
import path from "node:path";
import { ContactDesk } from "@/components/contact-desk";
import { HeroPortal } from "@/components/hero-portal";
import { FilmCoverflow } from "@/components/film-coverflow";
import { MethodBoards } from "@/components/method-boards";
import { FeaturedStrip, type GalleryPanel } from "@/components/featured-strip";
import {
  careerEntries,
  education,
  libraryModule,
  profile,
  profileBody,
  statement,
  textPortfolioModule,
  works,
  type Work,
} from "@/lib/content";
import { assetUrl } from "@/lib/base-path";
import { resolveFigures } from "@/lib/stills";

const featuredOrder = [
  "ai-custom-emoji",
  "libtv-ai-portrait",
  "duxinshu-storyboard",
  "find-the-next-story",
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
  const panels: GalleryPanel[] = featuredOrder.flatMap((slug) => {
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
        video: work.slug === "ai-custom-emoji" ? assetUrl("/works/emoji-banana-pro.mp4") : undefined,
      },
    ];
  });

  return (
    <div className="relative bg-[#050913] text-[#f6eddf]">
      <HeroPortal />

      <section className="overflow-x-hidden py-16 sm:py-20">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-4 sm:px-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#e5ca7e]">FEATURED WORKS</p>
            <h2 className="mt-3 text-3xl sm:text-5xl">精选作品与工作方法</h2>
          </div>
          <a
            href={textPortfolioModule.href}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-[#e5ca7e]"
          >
            {textPortfolioModule.title}
          </a>
        </div>
        <div className="mt-6">
          <FeaturedStrip panels={panels} />
        </div>
      </section>

      <section id="works" className="overflow-x-hidden px-4 pb-8 pt-6 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[11px] tracking-[0.28em] text-[#e5ca7e]">《AIGC作品短片》</p>
        </div>
        <div className="mt-6">
          <FilmCoverflow />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.28em] text-[#e5ca7e]">《完整工作流》</p>
        <div className="mt-6">
          <MethodBoards />
        </div>
      </section>

      <section id="profile" className="bg-[#f3efe4] text-[#1b1915]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="font-mono text-[11px] tracking-[0.28em] text-[#8d7040]">PROFILE</p>
          <h2 className="mt-6 max-w-3xl text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{profile.role}</h2>
          <div className="mt-8 max-w-2xl space-y-4 text-sm leading-7 text-[#3a372f] sm:text-base">
            {profileBody.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="font-mono text-[11px] tracking-[0.28em] text-[#e5ca7e]">经历</p>
        <h2 className="mt-4 max-w-3xl text-3xl leading-tight sm:text-5xl">{education}，以及三段编导与运营任职。</h2>
        <ol className="mt-12 border-l border-white/15 pl-6 sm:pl-10">
          {careerEntries.map((entry) => (
            <li key={entry.rail} className="relative pb-12">
              <span className="absolute -left-[1.85rem] top-1.5 size-2.5 rounded-full bg-[#e5ca7e] sm:-left-[2.85rem]" />
              <article className="max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#d8bf79]">{entry.rail}</p>
                <h3 className="mt-2 text-2xl">{entry.title}</h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#f6eddf]/40">{entry.meta}</p>
                <p className="mt-3 text-sm leading-7 text-[#f6eddf]/72">{entry.body}</p>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section id="statement" className="px-4 pb-8 sm:px-6">
        <div className="mx-auto max-w-4xl py-12 text-center sm:py-20">
          <p className="text-3xl leading-snug sm:text-5xl">{statement}</p>
          <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-[#f6eddf]/50">
            {profile.nameZh} / {profile.role}
          </p>
        </div>
      </section>

      <section id="contact" className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-[1.6rem] bg-[#F2EFE9] px-5 py-8 text-[#1C1B19] sm:px-10 sm:py-12">
          <ContactDesk hasQr={hasQr} />
        </div>
      </section>
    </div>
  );
}
