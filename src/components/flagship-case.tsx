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

export function FlagshipCase({
  linked = true,
  heading = "h2",
}: {
  linked?: boolean;
  heading?: "h1" | "h2";
}) {
  const Title = heading;

  return (
    <div>
      <header className="border-b border-black/10 pb-5">
        <p className="font-mono text-[11px] tracking-[0.28em] text-[#7A6244]">DS-W001</p>
        <Title className="font-drama mt-3 text-5xl leading-none tracking-tight sm:text-7xl">
          <span className="text-[#1C1B19]">代表</span>
          <span className="text-[#8C7352]">作品</span>
        </Title>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(220px,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetUrl("/works/case/05-douyin-nanobanana-emoji.jpg")}
            alt="NanoBanana 定制表情包"
            className="w-full rounded-[1.35rem] bg-white object-contain ring-1 ring-black/10"
          />
          <figcaption className="mt-3 text-sm leading-6 text-[#3F3D39]">
            视频封面
            <span className="mt-1 block text-[#5C5954]">
              「AI定制表情包？3步拆解，终极教程！」 / 「NanoBanana 定制表情包」
            </span>
          </figcaption>
          <video
            className="mt-4 w-full rounded-[1.35rem] bg-[#F7F5F1] object-contain ring-1 ring-black/10"
            aria-label="AI 定制表情包"
            controls
            playsInline
            preload="metadata"
            poster={assetUrl("/works/emoji-banana-pro-poster.jpg")}
            src={assetUrl("/works/emoji-banana-pro.mp4")}
          />
        </figure>

        <div>
          <p className="text-sm text-[#5C5954]">AI定制表情包教程 · @彬彬AI说</p>
          <p className="mt-4 text-xl leading-9 text-[#1C1B19] sm:text-2xl sm:leading-10">
            在这个热点出现的时候，借助 NanoBanana，把这个工具拆解成普通人也能照着做的流程，让观众愿意跟着操作、收藏。
          </p>
          <ul className="mt-8 grid grid-cols-2 border-y border-black/10 sm:grid-cols-4">
            {metrics.map((item) => (
              <li key={item.label} className="border-black/10 px-4 py-5 first:pl-0 sm:border-l sm:first:border-l-0">
                <p className="font-drama text-4xl leading-none tracking-tight text-[#1C1B19] sm:text-5xl">
                  {item.value}
                  {item.unit ? <span className="ml-1 align-baseline text-[0.55em]">{item.unit}</span> : null}
                </p>
                <p className="mt-3 text-xs tracking-[0.14em] text-[#5C5954]">{item.label}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-base text-[#1C1B19]">独立负责整个内容制作。</p>
          <ol className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step} className="border-t border-black/10 pt-3">
                <p className="font-drama text-2xl leading-none text-[#8C7352]">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-sm leading-6 text-[#1C1B19]">{step}</p>
              </li>
            ))}
          </ol>

          <ol className="mt-8 grid gap-x-8 gap-y-6 border-t border-black/10 pt-6 sm:grid-cols-3">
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

      <div className="mt-12 border-t border-black/10 pt-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#5C5954]">复用</p>
        <p className="mt-3 text-base text-[#1C1B19]">同一个结构反复用，证明可行性。</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#3F3D39]">
          重复的钩子是「今天要避雷的是」，后面接一组 AI 副业选题。
        </p>
        <figure className="mt-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetUrl("/works/case/02-production-monitor.jpg")}
            alt=""
            className="w-full rounded-[1.15rem] bg-white object-contain ring-1 ring-black/10"
          />
          <figcaption className="mt-3 text-sm leading-7 text-[#3F3D39]">
            剪辑包装。片上标题是「把经验变成AI可执行的系统」和「能力决定了AI能做多快」，不是 NanoBanana 定制表情包成片。
          </figcaption>
        </figure>
        <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <li>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl("/works/case/04-douyin-newyear-wallpaper.jpg")}
                alt="第10集 | AI定制新年壁纸？邪修教程20秒拆解！"
                className="w-full rounded-[1.15rem] bg-white object-contain ring-1 ring-black/10"
              />
              <figcaption className="mt-3 text-sm leading-7 text-[#3F3D39]">
                @彬彬AI说 · 01月07日 · 「第10集 | AI定制新年壁纸？邪修教程20秒拆解！」赞 9433、评论 276、收藏 8800、转发 1474。合集「挑战一年100个AI搞钱项目」。
              </figcaption>
            </figure>
          </li>
          <li>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl("/works/case/03-douyin-ai-batch-images.jpg")}
                alt="我拍的 / AI改的 / 其实全部都是AI批量出图了"
                className="w-full rounded-[1.15rem] bg-white object-contain ring-1 ring-black/10"
              />
              <figcaption className="mt-3 text-sm leading-7 text-[#3F3D39]">
                另一条已发布短片，不是同一套「避雷拆解」。@彬彬AI说 · 2025年12月22日 · 「我拍的 / AI改的 / 其实全部都是AI批量出图了」。赞 5573、评论 324、收藏 5139、转发 659。
              </figcaption>
            </figure>
          </li>
        </ul>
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

export function ResearchOverview({ linked = false }: { linked?: boolean }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-[#FFFFFF] p-5 sm:p-8">
      <p className="font-mono text-[11px] tracking-[0.22em] text-[#5C5954]">选题与账号研究</p>
      <h3 className="mt-3 text-2xl text-[#1C1B19]">竞品达人视频数据全景</h3>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-[#3F3D39]">
        深度追踪头部科技类达人内容表现，从互动数据到内容标签，从人群画像到热评洞察，全方位呈现竞品内容生态的真实面貌。
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {researchMetrics.map((item) => (
          <li key={item.label} className="rounded-xl border border-black/10 bg-[#F7F5F1] px-4 py-3">
            <p className="text-xl text-[#1C1B19]">{item.value}</p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#5C5954]">{item.label}</p>
          </li>
        ))}
      </ul>
      <figure className="mt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetUrl("/works/case/01-competitor-data-overview.png")}
          alt="竞品达人视频数据全景"
          className="w-full rounded-xl bg-white object-contain"
        />
      </figure>
      <ul className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <li>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl("/works/research/01-gong-yu-shanhe.png")} alt="公与山河" className="w-full rounded-xl bg-white object-contain" />
            <figcaption className="mt-3 text-sm leading-7 text-[#3F3D39]">博主 公与山河。页脚 18 条记录。</figcaption>
          </figure>
        </li>
        <li>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl("/works/research/02-saibo-make.png")} alt="赛博马克" className="w-full rounded-xl bg-white object-contain" />
            <figcaption className="mt-3 text-sm leading-7 text-[#3F3D39]">博主 赛博马克。页脚 38 条记录。</figcaption>
          </figure>
        </li>
        <li>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl("/works/research/03-keji-xia-lai-le.png")} alt="科技侠来了" className="w-full rounded-xl bg-white object-contain" />
            <figcaption className="mt-3 text-sm leading-7 text-[#3F3D39]">博主 科技侠来了。视图标签还可见数字游牧人Samuel、秋芝2046、阿粥AI小课堂、AI姜十一、公与山河、赛博马克。</figcaption>
          </figure>
        </li>
      </ul>
      {linked ? (
        <p className="mt-4">
          <Link href="/works/find-the-next-story" className="font-mono text-[11px] tracking-[0.16em] text-[#7A6244]">
            查看案例
          </Link>
        </p>
      ) : null}
    </div>
  );
}
