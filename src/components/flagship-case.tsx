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
  { value: "70 万", label: "播放" },
  { value: "1.4 万", label: "赞" },
  { value: "1.3 万", label: "收藏" },
  { value: "2000+", label: "转发" },
];

export function FlagshipCase({ linked = true }: { linked?: boolean }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111113] p-5 sm:p-8">
      <p className="font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">代表作品</p>
      <h3 className="mt-3 text-2xl leading-snug text-[#F2EFE9] sm:text-3xl">NanoBanana 定制表情包</h3>
      <p className="mt-2 text-sm text-[#BDB9B1]">AI定制表情包教程 · @彬彬AI说 · DS-W001</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {metrics.map((item) => (
          <li key={item.label} className="rounded-xl border border-white/10 bg-[#18181B] px-4 py-3">
            <p className="text-2xl text-[#F2EFE9]">{item.value}</p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#8A8780]">{item.label}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-3xl text-base leading-8 text-[#F2EFE9]">
        在这个热点出现的时候，借助 NanoBanana，把这个工具拆解成普通人也能照着做的流程，让观众愿意跟着操作、收藏。
      </p>
      <p className="mt-4 text-sm leading-7 text-[#BDB9B1]">
        「AI定制表情包？3步拆解，终极教程！」
        <span className="mx-2 text-[#8A8780]">/</span>
        「NanoBanana 定制表情包」
      </p>
      <figure className="mt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetUrl("/works/case/05-douyin-nanobanana-emoji.jpg")}
          alt="NanoBanana 定制表情包"
          className="max-h-[70vh] w-full rounded-xl bg-[#0B0B0C] object-contain"
        />
      </figure>
      {linked ? (
        <p className="mt-4">
          <Link href="/works/ai-custom-emoji" className="font-mono text-[11px] tracking-[0.16em] text-[#C9B896]">
            查看案例
          </Link>
        </p>
      ) : null}

      <div className="mt-10 border-t border-white/10 pt-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">拆解</p>
        <p className="mt-3 text-base text-[#F2EFE9]">独立负责整个内容制作。</p>
        <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step} className="rounded-xl border border-white/10 bg-[#18181B] px-4 py-3 text-sm text-[#F2EFE9]">
              <span className="mr-2 font-mono text-[11px] text-[#C9B896]">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#BDB9B1]">
          开头 15–20 秒用「避雷」拆解一个副业，并讲清楚全程要讲什么；中途留人只有两处；结尾引发互动，打包评论拿走。
        </p>
        <figure className="mt-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetUrl("/works/case/02-production-monitor.jpg")}
            alt=""
            className="max-h-[70vh] w-full rounded-xl bg-[#0B0B0C] object-contain"
          />
          <figcaption className="mt-3 text-sm leading-7 text-[#BDB9B1]">
            剪辑包装。片上标题是「把经验变成AI可执行的系统」和「能力决定了AI能做多快」，不是 NanoBanana 定制表情包成片。
          </figcaption>
        </figure>
      </div>

      <div className="mt-10 border-t border-white/10 pt-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">复用</p>
        <p className="mt-3 text-base text-[#F2EFE9]">同一个结构反复用，证明可行性。</p>
        <p className="mt-3 text-sm leading-7 text-[#BDB9B1]">重复的钩子是「今天要避雷的是」，后面接一组 AI 副业选题。</p>
        <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <li>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl("/works/case/04-douyin-newyear-wallpaper.jpg")}
                alt="第10集 | AI定制新年壁纸？邪修教程20秒拆解！"
                className="max-h-[70vh] w-full rounded-xl bg-[#0B0B0C] object-contain"
              />
              <figcaption className="mt-3 text-sm leading-7 text-[#BDB9B1]">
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
                className="max-h-[70vh] w-full rounded-xl bg-[#0B0B0C] object-contain"
              />
              <figcaption className="mt-3 text-sm leading-7 text-[#BDB9B1]">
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
    <div className="rounded-2xl border border-white/10 bg-[#111113] p-5 sm:p-8">
      <p className="font-mono text-[11px] tracking-[0.22em] text-[#8A8780]">选题与账号研究</p>
      <h3 className="mt-3 text-2xl text-[#F2EFE9]">竞品达人视频数据全景</h3>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-[#BDB9B1]">
        深度追踪头部科技类达人内容表现，从互动数据到内容标签，从人群画像到热评洞察，全方位呈现竞品内容生态的真实面貌。
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {researchMetrics.map((item) => (
          <li key={item.label} className="rounded-xl border border-white/10 bg-[#18181B] px-4 py-3">
            <p className="text-xl text-[#F2EFE9]">{item.value}</p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#8A8780]">{item.label}</p>
          </li>
        ))}
      </ul>
      <figure className="mt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetUrl("/works/case/01-competitor-data-overview.png")}
          alt="竞品达人视频数据全景"
          className="w-full rounded-xl bg-[#0B0B0C] object-contain"
        />
      </figure>
      {linked ? (
        <p className="mt-4">
          <Link href="/works/find-the-next-story" className="font-mono text-[11px] tracking-[0.16em] text-[#C9B896]">
            查看案例
          </Link>
        </p>
      ) : null}
    </div>
  );
}
