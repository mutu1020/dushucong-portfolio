import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { assetUrl } from "@/lib/base-path";
import { FlagshipCase, ResearchOverview } from "@/components/flagship-case";
import { assetLibraryImages, getNextWork, getWork, works } from "@/lib/content";
import { resolveFigure, resolveFigures } from "@/lib/stills";

type Params = { slug: string };

const scenes: Record<string, string> = {
  "ai-custom-emoji": "bg-[#F7F5F1]",
  "libtv-ai-portrait": "bg-[#F7F5F1]",
  "duxinshu-storyboard": "bg-[#F7F5F1]",
  "find-the-next-story": "bg-[#F7F5F1]",
  "a-system-for-ideas": "bg-[#F7F5F1]",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return { title: "作品" };
  return { title: work.title, description: `${work.title}。${work.filedAs}。` };
}

export default async function WorkPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (slug === "juxinshu-storyboard") redirect("/works/duxinshu-storyboard");
  const work = getWork(slug);
  if (!work) notFound();
  const next = getNextWork(work.slug);
  const cover = resolveFigures(work.figures)[0];
  const hasFilm = work.slug === "ai-custom-emoji";
  const isAssetLibrary = work.slug === "asset-library";
  const assetSpans = [
    "md:col-span-8",
    "md:col-span-4 md:mt-16",
    "md:col-span-6 md:-mt-4",
    "md:col-span-6 md:mt-10",
    "md:col-span-5 md:col-start-2 md:mt-2",
    "md:col-span-7 md:mt-12",
  ];
  const frames = (work.shots ?? [])
    .map((shot) => ({ ...shot, src: shot.figure ? resolveFigure(shot.figure) : undefined }))
    .filter((shot) => shot.src);
  const extra = resolveFigures(work.figures).filter(
    (src) => src !== cover && !frames.some((shot) => shot.src === src),
  );

  return (
    <article className="bg-[#F2EFE9] text-[#1C1B19]">
      <header className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link href="/#works" className="font-mono text-[11px] tracking-[0.18em] text-[#3F3D39]">
          ← 杜书从
        </Link>
        <ol className="flex flex-wrap gap-3">
          {works.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/works/${item.slug}`}
                aria-current={item.slug === work.slug ? "page" : undefined}
                className={item.slug === work.slug ? "font-mono text-[11px] text-[#8C7352]" : "font-mono text-[11px] text-[#6E6A64]"}
              >
                {item.index}
              </Link>
            </li>
          ))}
        </ol>
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#8C7352]">{work.code ?? work.index}</p>
      </header>
      {isAssetLibrary ? (
        <div className="mx-auto max-w-6xl px-4 pb-4 pt-2 sm:px-6">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#8C7352]">
            {work.index} / {work.filedAs}
          </p>
          <h1 className="font-drama mt-4 max-w-xl text-4xl leading-tight text-[#1C1B19] sm:text-5xl">{work.title}</h1>
          {work.note ? <p className="mt-6 max-w-xl text-base leading-8 text-[#3F3D39]">{work.note}</p> : null}
          <div className="mt-10 grid grid-cols-1 items-start gap-x-5 gap-y-8 md:grid-cols-12">
            {assetLibraryImages.map((file, index) => (
              <figure key={file} className={`overflow-hidden rounded-[1.35rem] bg-[#F7F5F1] ring-1 ring-black/10 ${assetSpans[index] ?? "md:col-span-6"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(file)}
                  alt=""
                  className={`w-full object-contain ${index === 0 ? "max-h-[72vh]" : "max-h-[52vh]"}`}
                />
              </figure>
            ))}
          </div>
        </div>
      ) : hasFilm ? null : (
      <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 pb-8 pt-2 sm:px-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
        {cover ? (
          <figure className={`overflow-hidden rounded-[1.5rem] ring-1 ring-black/10 ${scenes[work.slug] ?? "bg-[#F7F5F1]"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover}
              alt=""
              className={`max-h-[68vh] w-full ${work.fit === "contain" ? "object-contain" : "object-cover"}`}
            />
          </figure>
        ) : (
          <div className={`min-h-48 rounded-[1.5rem] ${scenes[work.slug] ?? "bg-[#F7F5F1]"}`} />
        )}
        <div className="lg:mb-6">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#8C7352]">
            {work.index} / {work.filedAs}
          </p>
          <h1 className="font-drama mt-4 max-w-xl text-4xl leading-tight text-[#1C1B19] sm:text-5xl">{work.title}</h1>
          {work.cardEn ? (
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#8C7352]">{work.cardEn.replaceAll("\n", " ")}</p>
          ) : null}
          {work.note ? <p className="mt-6 max-w-xl text-base leading-8 text-[#3F3D39]">{work.note}</p> : null}
          {work.role ? <p className="mt-6 max-w-xl text-base leading-8 text-[#3F3D39]">{work.role}</p> : null}
          {work.metric ? (
            <div className="mt-8 inline-flex w-fit flex-col rounded-2xl border border-black/10 bg-white px-5 py-4">
              <span className="text-5xl tracking-tight">{work.metric.value}</span>
              <span className="mt-2 font-mono text-[10px] tracking-[0.16em] text-[#8C7352]">{work.metric.label}</span>
            </div>
          ) : null}
        </div>
      </div>
      )}

      {hasFilm ? (
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <FlagshipCase linked={false} heading="h1" />
        </div>
      ) : null}
      {work.slug === "find-the-next-story" ? (
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <ResearchOverview />
        </div>
      ) : null}

      {!isAssetLibrary && (frames.length > 0 || extra.length > 0) ? (
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6">
          {frames.map((shot) => (
            <figure key={shot.code} className="overflow-hidden rounded-[1.35rem] ring-1 ring-black/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.src} alt={shot.label} className="w-full bg-[#F7F5F1]" />
              <figcaption className="flex flex-wrap items-baseline justify-between gap-3 bg-[#FFFFFF] px-5 py-4 text-sm">
                <span className="font-mono text-[11px] text-[#8C7352]">{shot.code}</span>
                <span className="text-[#3F3D39]">{shot.label}</span>
              </figcaption>
            </figure>
          ))}
          {extra.map((src) => (
            <figure key={src} className="overflow-hidden rounded-[1.35rem] ring-1 ring-black/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="w-full" />
            </figure>
          ))}
        </div>
      ) : null}

      <div className="px-5 pb-16 sm:px-10">
        <Link href={`/works/${next.slug}`} className="inline-flex items-baseline gap-4 text-[#1C1B19]">
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#8C7352]">NEXT</span>
          <span className="font-drama text-2xl">{next.title}</span>
        </Link>
      </div>
    </article>
  );
}
