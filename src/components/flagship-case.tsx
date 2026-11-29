import type { ReactNode } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/base-path";

const steps = [
  "选题判断",
  "打磨钩子",
  "搭结构脚本",
  "把 IP 的专业知识，转化成普通人听得懂的口播稿",
  "剪辑包装",
  "上线后数据复盘",
];

const metrics = [
  { value: "70", unit: "万", label: "播放" },
  { value: "1.4", unit: "万", label: "赞" },
  { value: "1.3", unit: "万", label: "收藏" },
  { value: "2000+", unit: "", label: "转发" },
];

const beats = [
  { index: "01", title: "开头", body: "15–20 秒用「避雷」拆解一个副业，并讲清楚全程要讲什么。" },
  { index: "02", title: "中途", body: "留人只有两处。" },
  { index: "03", title: "结尾", body: "引发互动，打包评论拿走。" },
];

const still = "h-auto w-full rounded-[1.15rem] bg-white object-contain ring-1 ring-black/10";

function Mark({ children }: { children: ReactNode }) {
  return <span className="font-medium text-[#7A6244]">{children}</span>;
}

export function FlagshipCase({
  linked = true,
  heading = "h2",
  showFilm = false,
}: {
  linked?: boolean;
  heading?: "h1" | "h2";
  showFilm?: boolean;
}) {
  const Title = heading;

  return (
    <div>
      <header className="border-b border-black/10 pb-5">
        <p className="font-mono text-[11px] tracking-[0.28em] text-[#7A6244]">DS-W001</p>
        <Title className="font-display mt-3 text-[clamp(4.25rem,8vw,6.5rem)] leading-[0.9] tracking-tight text-[#1C1B19]">
          代表作品
        </Title>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <figure className="mx-auto w-36 sm:w-44 lg:mx-0 lg:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetUrl("/works/case/05-douyin-nanobanana-emoji.jpg")}
            alt="NanoBanana 定制表情包"
            className="h-auto w-full rounded-[1.25rem] bg-white object-contain ring-1 ring-black/10"
          />
          {showFilm ? (
            <video
              className="mt-4 h-auto w-full rounded-[1.25rem] bg-[#F7F5F1] object-contain ring-1 ring-black/10"
              aria-label="AI 定制表情包"
              controls
              playsInline
              preload="metadata"
              poster={assetUrl("/works/emoji-banana-pro-poster.jpg")}
              src={assetUrl("/works/emoji-banana-pro.mp4")}
            />
          ) : null}
        </figure>

        <div>
          <p className="text-sm text-[#5C5954]">
            AI定制表情包教程 · @彬彬AI说
            <span className="mt-1 block">
              「AI定制表情包？3步拆解，终极教程！」 / 「NanoBanana 定制表情包」
            </span>
          </p>
          <p className="font-drama mt-5 text-[1.65rem] font-medium leading-snug text-[#1C1B19] sm:text-[1.9rem]">
            在这个热点出现的时候，借助 NanoBanana，把这个工具拆解成普通人也能照着做的流程，让观众愿意跟着操作、收藏。
          </p>
          <ul className="mt-8 grid grid-cols-2 border-y border-black/10 sm:grid-cols-4">
            {metrics.map((item) => (
              <li key={item.label} className="border-black/10 px-4 py-5 first:pl-0 sm:border-l sm:first:border-l-0">
                <p className="font-display text-5xl leading-none tracking-tight text-[#1C1B19] sm:text-6xl">
                  {item.value}
                  {item.unit ? <span className="ml-1 align-baseline text-[0.55em]">{item.unit}</span> : null}
                </p>
                <p className="mt-3 text-xs tracking-[0.14em] text-[#5C5954]">{item.label}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-base text-[#1C1B19]">独立负责整个内容制作。</p>
          <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-8 sm:gap-y-6 xl:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step} className="border-t border-black/10 pt-3">
                <p className="font-drama text-2xl leading-none text-[#8C7352]">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-sm leading-6 text-[#1C1B19]">{step}</p>
              </li>
            ))}
          </ol>

          <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-black/10 pt-5 sm:mt-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-6 sm:pt-6">
            {beats.map((beat) => (
              <li key={beat.index}>
                <p className="font-drama text-2xl leading-none text-[#8C7352]">{beat.index}</p>
                <p className="mt-3 text-base text-[#1C1B19]">{beat.title}</p>
                <p className="mt-2 text-sm leading-6 text-[#3F3D39]">{beat.body}</p>
              </li>
            ))}
          </ol>

          {linked ? (
            <p className="mt-8">
              <Link href="/works/ai-custom-emoji" className="font-mono text-[11px] tracking-[0.16em] text-[#7A6244]">
                查看案例
              </Link>
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-12 grid items-start gap-6 border-t border-black/10 pt-8 lg:grid-cols-[auto_minmax(0,1fr)]">
        <ul className="flex items-start gap-3">
          <li className="w-28 sm:w-40 lg:w-52">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl("/works/case/02-production-monitor.png")} alt="" className="h-auto w-full rounded-lg object-contain ring-1 ring-black/10" />
            <p className="mt-2 text-xs leading-5 text-[#3F3D39]">
              片上标题「<Mark>把经验变成AI可执行的系统</Mark>」「<Mark>能力决定了AI能做多快</Mark>」。
            </p>
          </li>
          <li className="w-20 sm:w-28 lg:w-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl("/works/case/04-douyin-newyear-wallpaper.jpg")} alt="今天要避雷的是" className="h-auto w-full rounded-lg object-contain ring-1 ring-black/10" />
          </li>
          <li className="w-20 sm:w-28 lg:w-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl("/works/case/03-douyin-ai-batch-images.jpg")} alt="我拍的 / AI改的" className="h-auto w-full rounded-lg object-contain ring-1 ring-black/10" />
          </li>
        </ul>
        <div className="max-w-3xl space-y-3 text-sm leading-7 text-[#3F3D39]">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#5C5954]">复用</p>
          <p className="text-base text-[#1C1B19]">同一个结构反复用，证明可行性。</p>
          <p>
            重复的钩子是「<Mark>今天要避雷的是</Mark>」，后面接一组 AI 副业选题。
          </p>
          <p>
            @彬彬AI说 · 01月07日 · 「第10集 | AI定制新年壁纸？邪修教程20秒拆解！」
            <Mark>赞 9433、评论 276、收藏 8800、转发 1474</Mark>。合集「挑战一年100个AI搞钱项目」。
          </p>
          <p>
            另一条已发布短片，不是同一套「避雷拆解」。@彬彬AI说 · 2025年12月22日 · 「我拍的 / AI改的 / 其实全部都是AI批量出图了」。
            <Mark>赞 5573、评论 324、收藏 5139、转发 659</Mark>。
          </p>
        </div>
      </div>
    </div>
  );
}

const researchMetrics = [
  { value: "515", label: "视频总数" },
  { value: "12", label: "达人数量" },
  { value: "1557.6 万", label: "累计点赞" },
  { value: "445.1 万", label: "累计收藏" },
  { value: "39.3 万", label: "累计评论" },
  { value: "285.4 万", label: "累计分享" },
];

export function ResearchOverview({ variant = "full" }: { variant?: "teaser" | "full" }) {
  if (variant === "teaser") {
    return (
      <Link href="/works/find-the-next-story" className="block h-full rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#5C5954]">选题与账号研究</p>
        <h3 className="mt-2 text-2xl text-[#1C1B19]">竞品达人视频数据全景</h3>
        <ul className="mt-4 grid grid-cols-3 gap-3">
          {researchMetrics.map((item) => (
            <li key={item.label}>
              <p className="text-lg text-[#1C1B19]">{item.value}</p>
              <p className="mt-1 text-[10px] tracking-[0.12em] text-[#5C5954]">{item.label}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#7A6244]">查看</p>
      </Link>
    );
  }

  return (
    <div>
      <h2 className="text-3xl text-[#1C1B19] sm:text-4xl">选题与账号研究</h2>
      <ul className="mt-8 space-y-6">
        <li>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl("/works/case/01-competitor-data-overview.png")} alt="竞品达人视频数据全景" className={still} />
        </li>
        <li>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl("/works/research/01-gong-yu-shanhe.png")} alt="公与山河" className={still} />
        </li>
        <li>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl("/works/research/02-saibo-make.png")} alt="赛博马克" className={still} />
        </li>
        <li>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl("/works/research/03-keji-xia-lai-le.png")} alt="科技侠来了" className={still} />
        </li>
        <li>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl("/works/02-libtv-outline.png")} alt="策划层思维导图" className={still} />
        </li>
        <li>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl("/works/03-storyboard-01-04.png")} alt="执行层分镜表" className={still} />
        </li>
        <li>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={assetUrl("/works/03-storyboard-05-08.png")} alt="执行层分镜表" className={still} />
        </li>
      </ul>
    </div>
  );
}
